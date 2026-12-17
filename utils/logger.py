from fastapi import APIRouter, WebSocket, Depends
from datetime import datetime
from routes.auth import get_current_user_ws
from paths import LOGS_PATH

router = APIRouter(prefix="/api", tags=["logs"])
clients = set()

LOGS_FILE = str(LOGS_PATH)

def save_log(text: str):
    with open(LOGS_FILE, "a", encoding="utf-8") as f:
        f.write(text.rstrip() + "\n")

    return {"success": True}


def get_log():
    try:
        with open(LOGS_FILE, "r", encoding="utf-8") as f:
            lines = f.readlines()

        return {
            "success": True,
            "log": "".join(lines)
        }

    except FileNotFoundError:
        return {
            "success": False,
            "log": ""
        }


def clear_log():
    with open(LOGS_FILE, "w", encoding="utf-8") as f:
        pass

    return {"success": True}


async def broadcast_log(log):
    for websocket in clients.copy():
        try:
            await websocket.send_text(log)
        except Exception:
            clients.discard(websocket)


async def add_log(module, level, message):
    time = datetime.now().strftime("%H:%M:%S")
    log = f"[{time}] [{module}] [{level}] {message}"

    save_log(log)

    await broadcast_log(log)
    return log


@router.websocket("/ws/logs")
async def websocket_logs(websocket: WebSocket, current_user: dict = Depends(get_current_user_ws)):
    await websocket.accept()
    clients.add(websocket)

    try:
        # await add_log("SYSTEM", "INFO", "Connected to logs websocket")
        while True:
            await websocket.receive_text()

    except Exception:
        clients.discard(websocket)


async def js_console(level:str, text: str):
    try:
        await add_log("JS", level, text)
        return f"JavaScript {level}: {text}"
    except Exception as e:
        await add_log("SYSTEM", "ERROR", f"js_console: {e}")
        return f"SYSTEM ERROR js_console: {e}"