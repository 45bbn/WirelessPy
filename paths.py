from pathlib import Path
import os

BASE_DIR = Path(__file__).resolve().parent

_instance_env = os.getenv("WIRELESSPY_INSTANCE_DIR")
INSTANCE_DIR = Path(_instance_env).resolve() if _instance_env else (BASE_DIR / "instance")

CORE_DIR = BASE_DIR / "core"
DATABASE_DIR = BASE_DIR / "database"
PLUGINS_DIR = BASE_DIR / "plugins"
ROUTES_DIR = BASE_DIR / "routes"
SERVICES_DIR = BASE_DIR / "services"
STATIC_DIR = BASE_DIR / "static"
TEMPLATES_DIR = BASE_DIR / "templates"
UTILS_DIR = BASE_DIR / "utils"

DB_PATH = INSTANCE_DIR / "wirelesspy.db"
CONFIG_PATH = BASE_DIR / "server_config.json"
LOGS_PATH = BASE_DIR / "console.log"

INSTANCE_DIR.mkdir(parents=True, exist_ok=True)

print_logs = False
logs = [BASE_DIR, INSTANCE_DIR, CORE_DIR, DATABASE_DIR, PLUGINS_DIR, ROUTES_DIR, SERVICES_DIR, STATIC_DIR, TEMPLATES_DIR, UTILS_DIR, DB_PATH, CONFIG_PATH]

if print_logs:
    for item in logs:
        print(item)