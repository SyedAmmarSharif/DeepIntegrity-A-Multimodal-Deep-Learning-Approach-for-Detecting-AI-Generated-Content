import cv2
import numpy as np
import tensorflow as tf
from mtcnn import MTCNN

# ── Constants ─────────────────────────────────────────────────────────
IMG_SIZE         = (224, 224)
FRAMES_PER_VIDEO = 15
FAKE_THRESHOLD   = 0.55
VIDEO_FAKE_RATIO = 0.55
MIN_FACE_RATIO   = 0.3

# ── Load Model ────────────────────────────────────────────────────────
MODEL_PATH = "models/video_model.keras"

try:
    model    = tf.keras.models.load_model(MODEL_PATH)
    detector = MTCNN()
    print(f"✅ Video model loaded from {MODEL_PATH}")
except Exception as e:
    model    = None
    detector = None
    print(f"⚠️  Could not load video model: {e}")


def get_video_duration(video_path: str) -> float:
    cap = cv2.VideoCapture(video_path)
    if not cap.isOpened():
        return 0
    fps        = cap.get(cv2.CAP_PROP_FPS) or 25.0
    framecount = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    cap.release()
    if fps <= 0 or framecount <= 0:
        return 0
    return framecount / fps


def extract_faces_from_video(video_path: str, n_frames: int = FRAMES_PER_VIDEO):
    faces            = []
    frame_timestamps = []
    face_found_flags = []

    cap   = cv2.VideoCapture(video_path)
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    fps   = cap.get(cv2.CAP_PROP_FPS) or 25.0

    if total == 0:
        cap.release()
        return faces, frame_timestamps, face_found_flags

    indices = np.linspace(0, total - 1, n_frames, dtype=int)

    for idx in indices:
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(idx))
        ret, frame = cap.read()
        if not ret:
            continue

        rgb      = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        detected = detector.detect_faces(rgb) if detector else []

        if detected:
            best       = max(detected, key=lambda x: x['confidence'])
            x, y, w, h = best['box']
            margin     = int(max(w, h) * 0.2)
            x1 = max(0, x - margin)
            y1 = max(0, y - margin)
            x2 = min(rgb.shape[1], x + w + margin)
            y2 = min(rgb.shape[0], y + h + margin)
            face = rgb[y1:y2, x1:x2]
            if face.size > 0:
                face = cv2.resize(face, IMG_SIZE).astype(np.float32) / 255.0
                faces.append(face)
                frame_timestamps.append(round(idx / fps, 2))
                face_found_flags.append(True)
                continue

        full = cv2.resize(rgb, IMG_SIZE).astype(np.float32) / 255.0
        faces.append(full)
        frame_timestamps.append(round(idx / fps, 2))
        face_found_flags.append(False)

    cap.release()
    return faces, frame_timestamps, face_found_flags


def check_cgi(face_found_flags: list):
    if not face_found_flags:
        return "No frames could be extracted from this video."
    face_ratio = sum(face_found_flags) / len(face_found_flags)
    if face_ratio < MIN_FACE_RATIO:
        return (
            f"Only {face_ratio*100:.0f}% of frames contained a detectable human face. "
            f"This system is designed for real human face videos. "
            f"CGI, animated, or non-face videos may produce unreliable results."
        )
    return None


def predict_video(video_path: str):
    if model is None:
        raise RuntimeError(
            "Video model is not loaded. Ensure models/video_model.keras exists."
        )

    faces, frame_times, face_found_flags = extract_faces_from_video(video_path)

    if not faces:
        return "REAL", 0.0, [], "No frames could be extracted from this video."

    warning = check_cgi(face_found_flags)

    X         = np.array(faces, dtype=np.float32)
    raw_preds = model.predict(X, verbose=0).flatten()

    fake_probs     = raw_preds.tolist()
    is_fake        = [p >= FAKE_THRESHOLD for p in fake_probs]
    fake_ratio     = sum(is_fake) / len(is_fake)
    mean_fake_prob = float(np.mean(raw_preds))

    if fake_ratio >= VIDEO_FAKE_RATIO:
        verdict    = "FAKE"
        confidence = round(mean_fake_prob * 100, 2)
    else:
        verdict    = "REAL"
        confidence = round((1 - mean_fake_prob) * 100, 2)

    timestamps = _build_timestamp_segments(is_fake, fake_probs, frame_times)

    return verdict, confidence, timestamps, warning


def _build_timestamp_segments(is_fake, fake_probs, frame_times):
    segments = []
    i        = 0
    n        = len(is_fake)

    while i < n:
        if is_fake[i]:
            seg_start = frame_times[i]
            seg_probs = [fake_probs[i]]
            j         = i + 1
            while j < n and is_fake[j]:
                seg_probs.append(fake_probs[j])
                j += 1
            segments.append({
                "start"      : seg_start,
                "end"        : frame_times[j - 1],
                "confidence" : round(float(np.mean(seg_probs)) * 100, 2)
            })
            i = j
        else:
            i += 1

    return segments
