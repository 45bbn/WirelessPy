import asyncio
from contextlib import asynccontextmanager

import uvicorn
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from config import HOST, PORT, DEBUG, AUTO_RECONNECT
from core.adb import init_adb, kill_adb

from database.db import init_db
from plugins.android.api import router as android_api
from routes.api import router as api_router, router_system, router_logs
from routes.web import router as web_router
from routes.auth import router as auth_router
from services.device import init_devices
from utils import logger
from paths import BASE_DIR, PLUGINS_DIR
from core.plugin import discover_plugins, load_plugin

import logging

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
app.include_router(android_api)
app.include_router(logger.router)

loaded_plugins = []

for plugin in discover_plugins():
    try:
        plugin_id, plugin_router, api_prefix = load_plugin(plugin)
        loaded_plugins.append(plugin_id)
        app.include_router(plugin_router, prefix=api_prefix)

    except Exception as error:
        log.error("Failed to load plugin %s: %s", plugin["id"], error)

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
