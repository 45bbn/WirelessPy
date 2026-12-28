from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel

from services.device import connect, disconnect, remove, rename, get_db_devices
from routes.auth import get_current_user
from utils import logger
from utils.server_utils import get_server_uptime
from core.plugin import get_plugin_list, get_plugin_manifest

router_plugins = APIRouter(prefix="/api/plugins", tags=["plugins"])
router_devices = APIRouter(prefix="/api/devices", tags=["devices"])
router_system = APIRouter(prefix="/api/system", tags=["system"])
router_logs = APIRouter(prefix="/api/logs", tags=["logs"])


class ConnectRequest(BaseModel):
    name: str
    ip: str
    port: str = "5555"
    is_reconnect: bool = False
    device_id: int | None = None


class DeviceActionRequest(BaseModel):
    id: str
    name: str
    ip: str
    port: str = "5555"


class RenameRequest(BaseModel):
    id: str
    name: str


class consoleRequest(BaseModel):
    level: str
    text: str


@router_plugins.get("/")
async def plugin_list():
    loaded_plugins = get_plugin_list()

    if not loaded_plugins:
        raise HTTPException(
            status_code=404, 
            detail="No loaded plugin"
            )

    return loaded_plugins


@router_plugins.get("/{plugin_id}/manifest")
async def plugin_manifest(plugin_id: str):
    try:
        return get_plugin_manifest(plugin_id)

    except FileNotFoundError:
        raise HTTPException(
            status_code=404,
            detail=f"Plugin not found: {plugin_id}"
        )

    except ValueError as e:
        raise HTTPException(
            status_code=400,
            detail=str(e)
        )

    except Exception:
        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )


@router_devices.post("/connect")
async def connect_device(data: ConnectRequest, current_user = Depends(get_current_user)):
    result = await connect(data.name, data.ip, data.port, data.is_reconnect, data.device_id)
    return {"message": result}


@router_devices.post("/disconnect")
async def disconnect_device(data: DeviceActionRequest, current_user = Depends(get_current_user)):
    result = await disconnect(data.id, data.name, data.ip, data.port)
    return {"message": result}


@router_devices.post("/remove")
async def delete_device(data: DeviceActionRequest, current_user = Depends(get_current_user)):
    result = await remove(data.id, data.name, data.ip, data.port)
    return {"message": result}


@router_devices.post("/rename")
async def rename_device(data: RenameRequest, current_user = Depends(get_current_user)):
    result = await rename(data.id, data.name)
    return {"message": result}


@router_devices.get("/")
async def list_devices(current_user = Depends(get_current_user)):
    result = await get_db_devices()
    return result


@router_logs.get("/")
async def get_log_route(current_user = Depends(get_current_user)):
    return logger.get_log()


@router_logs.post("/clear")
async def clear_log_route(current_user = Depends(get_current_user)):
    return logger.clear_log()


@router_logs.post("/console")
async def javascript_console(data: consoleRequest, current_user = Depends(get_current_user)):
    return await logger.js_console(data.level, data.text)


@router_system.get("/uptime")
async def server_uptime(current_user = Depends(get_current_user)):
    return get_server_uptime()