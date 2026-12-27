import json
import logging
import importlib.util
from packaging.version import Version, InvalidVersion
from pathlib import Path
from paths import PLUGINS_DIR

logger = logging.getLogger(__name__)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    datefmt="%H:%M:%S",
)

def discover_plugins():
    logger.info("Plugin discovery started")
    registered_ids = set()
    discovered = []

    if not PLUGINS_DIR.is_dir():
        logger.warning("Plugin directory not found: %s", PLUGINS_DIR)
        return discovered

    for plugin_path in PLUGINS_DIR.iterdir():
        if not plugin_path.is_dir():
            continue

        manifest_path = plugin_path / "plugin.json"

        if not manifest_path.is_file():
            logger.warning("Skipping %s: plugin.json not found", plugin_path.name)
            continue

        try:
            # Read manifest
            with manifest_path.open("r", encoding="utf-8") as file:
                manifest = json.load(file)

            validate_plugins(manifest)
            plugin_id = manifest["id"]

            # prevent duplicated IDs
            if plugin_id in registered_ids:
                raise ValueError(f"Duplicate plugin ID: {plugin_id}")
            registered_ids.add(plugin_id)

            discovered.append(
                {
                    "id": plugin_id,
                    "name": manifest["name"],
                    "version": manifest["version"],
                    "path": plugin_path.resolve(),
                    "manifest": manifest,
                }
            )

            logger.info("Discovered plugin: %s (%s)", manifest["name"], plugin_id)

        except (json.JSONDecodeError, OSError, ValueError) as error:
            logger.error("Failed to discover plugin %s: %s", plugin_path.name, error)

    return discovered


def validate_type(item, expected_type, msg):
    if not isinstance(item, expected_type):
        raise ValueError(msg)


def validate_plugins(manifest):
    version = Version("2.1.0")
    manifest_ver = "1.0"
    required_fields = [
        "manifest_version",
        "id",
        "name",
        "version",
        "metadata",
        "compatibility",
        "status",
        "runtime",
        "integration",
        "permissions",
        "dependencies",
    ]

    for field in required_fields:
        if field not in manifest:
            raise ValueError(f"Missing required field: {field}")

    validate_type(manifest, dict, "Manifest must be an object")
    validate_type(manifest["metadata"], dict, "metadata must be an object")
    validate_type(manifest["permissions"], dict, "permissions must be an object")
    validate_type(manifest["permissions"]["frontend"], list, "permissions.frontend must be a list")
    validate_type(manifest["permissions"]["api"], list, "permissions.api must be a list")
    validate_type(manifest["compatibility"], dict, "compatibility must be an object")
    validate_type(manifest["compatibility"].get("app"), dict, "compatibility.app must be an object")
    validate_type(manifest["runtime"], dict, "runtime must be an object")
    validate_type(manifest["status"], dict, "status must be an object")
    validate_type(manifest["integration"], dict, "integration must be an object")
    validate_type(manifest["dependencies"], dict, "dependencies must be an object")

    plugin_manifest_ver = manifest["manifest_version"]
    min_version = manifest["compatibility"]["app"]["min_version"]
    max_version = manifest["compatibility"]["app"]["max_version"]
    runtime = manifest["runtime"]["type"]
    supported_runtime = ["python"]

    # check manifest version
    if plugin_manifest_ver != manifest_ver:
        raise ValueError(f"Unsupported manifest version: {plugin_manifest_ver}, Expected version {manifest_ver}")

    # application compatibility
    try:
        min_ver = Version(min_version) if min_version is not None else None
        max_ver = Version(max_version) if max_version is not None else None
    except InvalidVersion:
        raise ValueError("Invalid application compatibility version")

    if min_ver is not None and max_ver is not None:
        if min_ver > max_ver:
            raise ValueError("Minimum version exceeds maximum version")
    
    if min_version is not None:
        if version < Version(min_version):
            raise ValueError(f"Requires WirelessPy {min_version} or higher. Current version: {version}")

    if max_version is not None:
        if version > Version(max_version):
            raise ValueError(f"Supports WirelessPy up to {max_version}. Current version: {version}")

    # Validate runtime
    if runtime not in supported_runtime:
        raise ValueError(f"Unsupported plugin runtime: {runtime}")

    return True


def validate_path(path, expected="file"):
    if expected == "file" and path.is_file():
        logger.info("File found: %s", path)

    elif expected == "directory" and path.is_dir():
        logger.info("Directory found: %s", path)

    else:
        raise FileNotFoundError(f"Plugin {expected} not found: {path}")

    return path


def import_plugin(plugin_id, entrypoint_path):
    spec = importlib.util.spec_from_file_location(
        f"plugins.{plugin_id}.api",
        entrypoint_path
    )

    if spec is None or spec.loader is None:
        raise ImportError(f"Cannot load plugin: {plugin_id}")

    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)

    return module


def load_plugin(plugin):
    plugin_id = plugin["id"]
    plugin_path = Path(plugin["path"])
    manifest = plugin["manifest"]
    runtime = manifest["runtime"]
    integration = manifest["integration"]

    entrypoint = runtime["entrypoint"]
    static_dir = integration["frontend"]["static_dir"]
    templates_dir = integration["frontend"]["templates_dir"]
    api_prefix = integration["backend"]["api_prefix"]
    router_name = runtime["router"]

    entrypoint_path = validate_path(plugin_path / entrypoint, "file")
    static_path = validate_path(plugin_path / static_dir, "directory")
    templates_path = validate_path(plugin_path / templates_dir, "directory")

    module = import_plugin(plugin_id, entrypoint_path)
    plugin_router = getattr(module, router_name, None)

    if plugin_router is None:
        raise ImportError(f"Router '{router_name}' not found")

    logger.info("Plugin router loaded: %s", plugin_router)

    return {
        "id": plugin_id,
        "name": manifest["name"],
        "version": manifest["version"],
        "description": manifest["metadata"]["description"],
        "permissions": manifest["permissions"]["frontend"],
        "router": plugin_router,
        "api_prefix": api_prefix,
        "static_path": static_path,
        "templates_path": templates_path
    }

loaded_plugins = []

def load_plugins():
    loaded_plugins.clear()

    for plugin in discover_plugins():
        try:
            loaded = load_plugin(plugin)
            loaded_plugins.append(loaded)

            logger.info("Loaded plugin: %s", loaded["id"])

        except Exception:
            logger.exception("Failed to load plugin %s", plugin["id"])

    return loaded_plugins


def get_plugin_manifest(plugin_id):
    if not plugin_id or not plugin_id.replace("-", "").replace("_", "").isalnum():
        raise ValueError(f"Invalid plugin ID: {plugin_id}")

    plugin_path = PLUGINS_DIR / plugin_id
    manifest_path = plugin_path / "plugin.json"

    if not manifest_path.is_file():
        raise FileNotFoundError(f"Plugin manifest not found: {plugin_id}")

    try:
        with manifest_path.open("r", encoding="utf-8") as file:
            manifest = json.load(file)

        # Validate manifest
        validate_plugins(manifest)

        if manifest["id"] != plugin_id:
            raise ValueError(
                f"Plugin ID mismatch: expected {plugin_id}, "
                f"got {manifest['id']}"
            )

        logger.info("Manifest loaded: %s", plugin_id)

        return manifest

    except (json.JSONDecodeError, OSError, ValueError):
        logger.exception("Failed to read manifest for plugin: %s", plugin_id)
        raise


def get_plugin_list() -> list[dict]:
    plugin_list = []

    for plugin in loaded_plugins:
        plugin_info = {
            "id": plugin["id"],
            "name": plugin["name"],
            "version": plugin.get("version", "Unknown"),
            "description": plugin.get("description", ""),
            # "enabled": plugin.get("enabled", True)
        }

        plugin_list.append(plugin_info)

    return plugin_list