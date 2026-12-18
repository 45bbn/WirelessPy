from fastapi import APIRouter, Request
from fastapi.templating import Jinja2Templates
from pydantic import BaseModel
from pathlib import Path
from .services import screen, input

class keyeventRequestApi(BaseModel):
    ip: str
    keyevent: str
    id: int

PLUGIN_DIR = Path(__file__).resolve().parent
templates = Jinja2Templates(
    directory=PLUGIN_DIR / "templates"
)

router = APIRouter()


@router.get("/ui")
async def dashboard(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="dashboard.html",
        context={}
    )

    
@router.get("/changeRes/{serial}/{res}")
async def changeRes(serial, res):
    await screen.change_resolution(serial, res)
    return {"success": True}

@router.post("/keyevent")
async def send_keyevent(data: keyeventRequestApi):
    result = await input.keyevent(data.ip, data.keyevent, data.id)
    return {"message": result}
