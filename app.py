import asyncio
import logging
from contextlib import asynccontextmanager

import uvicorn
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from config import AUTO_RECONNECT, DEBUG, HOST, PORT
from core.plugin import discover_plugins, load_plugin
from database.db import init_db
from paths import BASE_DIR, PLUGINS_DIR
from routes.api import router as api_router
from routes.api import router_logs, router_system
from routes.auth import router as auth_router
from routes.web import router as web_router
from services.device import init_devices
from utils import logger

log = logging.getLogger(__name__)
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    datefmt="%H:%M:%S",
)

AlreadyReconnect = False


@asynccontextmanager
async def lifespan(app: FastAPI):
    global AlreadyReconnect
    task = None

    try:
        if AUTO_RECONNECT and not AlreadyReconnect:
            print("Reconnecting saved devices")
            AlreadyReconnect = True
            task = asyncio.create_task(init_devices())

        yield

    finally:
        if task is not None:
            task.cancel()

            try:
                await task
            except asyncio.CancelledError:
                pass


app = FastAPI(lifespan=lifespan)

# Register routers
app.include_router(auth_router)
app.include_router(web_router)
app.include_router(api_router)
app.include_router(router_system)
app.include_router(router_logs)
app.include_router(logger.router)

loaded_plugins = []


def load_plugins():
    for plugin in discover_plugins():
        try:
            loaded = load_plugin(plugin)

            app.include_router(
                loaded["router"],
                prefix="/api/plugins/android",
                tags=["Android Device Manager"],
            )

            if loaded["static_path"]:
                app.mount(
                    f"/plugins/{loaded['id']}/static",
                    StaticFiles(directory=loaded["static_path"]),
                    name=f"plugin_{loaded['id']}_static"
                )
                
            loaded_plugins.append(loaded["id"])
            log.info("Registered plugin: %s", loaded["id"])

        except Exception:
            log.exception("Failed to load plugin %s", plugin["id"])

load_plugins()
# Static folder
app.mount("/static", StaticFiles(directory=BASE_DIR / "static"), name="static")
app.mount("/plugins", StaticFiles(directory=PLUGINS_DIR), name="plugins")


if __name__ == "__main__":
    init_db()
    # init_adb()

    print(f"Running on http://{HOST}:{PORT}")
    try:
        uvicorn.run("app:app", host=HOST, port=PORT, reload=DEBUG)
    finally:
        # kill_adb()
        print("Server stopped")
