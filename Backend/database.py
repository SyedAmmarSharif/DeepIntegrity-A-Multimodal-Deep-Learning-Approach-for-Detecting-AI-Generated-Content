"""
database.py — DeepIntegrity
-----------------------------
Dual-mode storage:
  • PRIMARY  : MongoDB Atlas (cloud)
  • FALLBACK : local JSON file  (deepintegrity_local.json)

If Atlas is unreachable (university firewall, no internet, timeout),
the system automatically falls back to local JSON storage so
analysis still works and history is preserved during the session.
"""

from pymongo import MongoClient
from pymongo.errors import ConnectionFailure, ServerSelectionTimeoutError
from datetime import datetime
from bson import ObjectId
import os, json, uuid
from dotenv import load_dotenv

load_dotenv()

MONGO_URI  = os.getenv("MONGODB_URI", "")
DB_NAME    = os.getenv("DB_NAME", "deepintegrity")

# Local fallback file — sits next to this script
LOCAL_FILE = os.path.join(os.path.dirname(__file__), "deepintegrity_local.json")

# ── Try connecting to Atlas ────────────────────────────────────────────
_USE_LOCAL = False
client             = None
db                 = None
results_collection = None

if MONGO_URI:
    try:
        client = MongoClient(
            MONGO_URI,
            serverSelectionTimeoutMS = 5000,   # fail fast — 5 s not 30 s
            connectTimeoutMS         = 5000,
            socketTimeoutMS          = 10000,
            tls                      = True,
            tlsAllowInvalidCertificates = False,
            retryWrites              = True,
        )
        # Actually ping so we know it works right now
        client.admin.command("ping")
        db                 = client[DB_NAME]
        results_collection = db["results"]
        print("✅  MongoDB Atlas connected")
    except (ConnectionFailure, ServerSelectionTimeoutError, Exception) as e:
        print(f"⚠️  MongoDB Atlas unreachable ({e.__class__.__name__}). "
              f"Using local JSON fallback.")
        _USE_LOCAL = True
        client = db = results_collection = None
else:
    print("⚠️  No MONGODB_URI set. Using local JSON fallback.")
    _USE_LOCAL = True


# ── Local JSON helpers ─────────────────────────────────────────────────
def _load_local() -> list:
    if not os.path.exists(LOCAL_FILE):
        return []
    try:
        with open(LOCAL_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []


def _save_local(records: list):
    with open(LOCAL_FILE, "w", encoding="utf-8") as f:
        json.dump(records, f, ensure_ascii=False, indent=2, default=str)


# ── Public API ─────────────────────────────────────────────────────────
def save_result(content_type: str, filename: str, verdict: str,
                confidence: float, timestamps: list = None,
                user_id: str = None) -> str:

    doc = {
        "content_type" : content_type,
        "filename"     : filename,
        "verdict"      : verdict,
        "confidence"   : round(confidence, 2),
        "timestamps"   : timestamps or [],
        "created_at"   : datetime.utcnow().isoformat(),
        "user_id"      : user_id,
    }

    if not _USE_LOCAL:
        try:
            doc_mongo              = dict(doc)
            doc_mongo["created_at"] = datetime.utcnow()  # store as Date in Atlas
            result  = results_collection.insert_one(doc_mongo)
            return str(result.inserted_id)
        except Exception as e:
            print(f"⚠️  Atlas write failed ({e}), falling back to local.")

    # Local fallback
    doc["_id"] = str(uuid.uuid4())
    records    = _load_local()
    records.insert(0, doc)
    _save_local(records)
    return doc["_id"]


def get_all_results(user_id: str = None) -> list:
    if not _USE_LOCAL:
        try:
            query  = {"user_id": user_id} if user_id else {}
            docs   = results_collection.find(query).sort("created_at", -1).limit(50)
            output = []
            for doc in docs:
                doc["_id"]        = str(doc["_id"])
                doc["created_at"] = (
                    doc["created_at"].isoformat()
                    if hasattr(doc["created_at"], "isoformat")
                    else str(doc["created_at"])
                )
                output.append(doc)
            return output
        except Exception as e:
            print(f"⚠️  Atlas read failed ({e}), reading local.")

    # Local fallback
    records = _load_local()
    for r in records:
        r.setdefault("_id", str(uuid.uuid4()))
    if user_id:
        records = [r for r in records if r.get("user_id") == user_id]
    return records[:50]


def get_result_by_id(result_id: str):
    if not _USE_LOCAL:
        try:
            doc = results_collection.find_one({"_id": ObjectId(result_id)})
            if doc:
                doc["_id"]        = str(doc["_id"])
                doc["created_at"] = (
                    doc["created_at"].isoformat()
                    if hasattr(doc["created_at"], "isoformat")
                    else str(doc["created_at"])
                )
                return doc
        except Exception:
            pass

    # Local fallback
    for r in _load_local():
        if r.get("_id") == result_id:
            return r
    return None


def clear_all_results(user_id: str = None):
    query = {"user_id": user_id} if user_id else {}
    if not _USE_LOCAL:
        try:
            results_collection.delete_many(query)
            return
        except Exception as e:
            print(f"⚠️  Atlas delete failed ({e}), clearing local.")

    if user_id:
        records = [r for r in _load_local() if r.get("user_id") != user_id]
        _save_local(records)
    else:
        _save_local([])


def get_storage_mode() -> str:
    return "local" if _USE_LOCAL else "atlas"
