from fastapi import FastAPI, File, UploadFile, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
import shutil, os, uuid, tempfile

from database import (save_result, get_all_results, get_result_by_id,
                      clear_all_results, get_storage_mode)
from utils.video_predictor import predict_video, get_video_duration
from auth import (register_user, login_user, create_token,
                  get_current_user, get_optional_user)

app = FastAPI(
    title       = "DeepIntegrity API",
    description = "Multimodal AI-Generated Content Detection System",
    version     = "2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins  = ["*"],
    allow_methods  = ["*"],
    allow_headers  = ["*"],
)

ALLOWED_VIDEO_TYPES = {
    "video/mp4", "video/quicktime",
    "video/x-msvideo", "video/webm", "video/mpeg"
}
MAX_VIDEO_SIZE_MB = 200
MAX_DURATION_SEC  = 60


# ── Request schemas ───────────────────────────────────────────────────
class RegisterRequest(BaseModel):
    name     : str
    email    : str
    password : str

class LoginRequest(BaseModel):
    email    : str
    password : str


# ── Health ────────────────────────────────────────────────────────────
@app.get("/")
def root():
    return {"message": "DeepIntegrity API v2.0", "storage": get_storage_mode()}

@app.get("/health")
def health():
    return {"status": "ok", "storage": get_storage_mode()}


# ── Auth endpoints ────────────────────────────────────────────────────
@app.post("/auth/register")
def register(body: RegisterRequest):
    if not body.name.strip():
        raise HTTPException(status_code=400, detail="Name is required.")
    if not body.email.strip():
        raise HTTPException(status_code=400, detail="Email is required.")

    user  = register_user(body.name, body.email, body.password)
    token = create_token(user["_id"], user["email"], user["name"])

    return {
        "message" : "Account created successfully.",
        "token"   : token,
        "user"    : {"id": user["_id"], "name": user["name"], "email": user["email"]}
    }


@app.post("/auth/login")
def login(body: LoginRequest):
    user  = login_user(body.email, body.password)
    token = create_token(user["_id"], user["email"], user["name"])

    return {
        "message" : "Signed in successfully.",
        "token"   : token,
        "user"    : {"id": user["_id"], "name": user["name"], "email": user["email"]}
    }


@app.get("/auth/me")
def me(current_user: dict = Depends(get_current_user)):
    """Verify token and return current user info."""
    return current_user


# ── Video analysis ────────────────────────────────────────────────────
@app.post("/analyze/video")
async def analyze_video(
    file: UploadFile = File(...),
    current_user: dict = Depends(get_optional_user)   # guests allowed
):
    if file.content_type not in ALLOWED_VIDEO_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Allowed: MP4, MOV, AVI, WEBM."
        )

    temp_path = os.path.join(tempfile.gettempdir(), f"{uuid.uuid4()}_{file.filename}")
    with open(temp_path, "wb") as f:
        shutil.copyfileobj(file.file, f)

    try:
        size_mb = os.path.getsize(temp_path) / (1024 * 1024)
        if size_mb > MAX_VIDEO_SIZE_MB:
            raise HTTPException(status_code=413,
                detail=f"File too large ({size_mb:.1f} MB). Max: {MAX_VIDEO_SIZE_MB} MB.")

        duration = get_video_duration(temp_path)
        if duration == 0:
            raise HTTPException(status_code=400,
                detail="Could not read video. Please upload a valid video file.")
        if duration > MAX_DURATION_SEC:
            raise HTTPException(status_code=400,
                detail=f"Video too long ({duration:.0f}s). Max: 60 seconds.")

        verdict, confidence, timestamps, warning = predict_video(temp_path)

        user_id = current_user["id"] if current_user else None

        result_id = save_result(
            content_type = "video",
            filename     = file.filename,
            verdict      = verdict,
            confidence   = confidence,
            timestamps   = timestamps,
            user_id      = user_id
        )

        response = {
            "status"       : "success",
            "storage_mode" : get_storage_mode(),
            "filename"     : file.filename,
            "verdict"      : verdict,
            "confidence"   : f"{confidence:.2f}%",
            "timestamps"   : timestamps,
            "result_id"    : result_id,
            "content_type" : "video",
        }
        if warning:
            response["warning"] = warning
        return response

    except HTTPException:
        raise
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")
    finally:
        if os.path.exists(temp_path):
            os.remove(temp_path)


# ── Results ───────────────────────────────────────────────────────────
@app.get("/results")
def get_results(current_user: dict = Depends(get_optional_user)):
    user_id = current_user["id"] if current_user else None
    results = get_all_results(user_id=user_id)
    return {"total": len(results), "storage_mode": get_storage_mode(), "results": results}


@app.get("/results/{result_id}")
def get_result(result_id: str):
    result = get_result_by_id(result_id)
    if not result:
        raise HTTPException(status_code=404, detail="Result not found.")
    return result


@app.delete("/results")
def clear_results(current_user: dict = Depends(get_current_user)):
    # Only authenticated users can clear history
    clear_all_results(user_id=current_user["id"])
    return {"message": "History cleared.", "storage_mode": get_storage_mode()}
