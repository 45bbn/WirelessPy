// SYSTEM API

let currentModule = null;
let currentStyleEl = null;
let loadController = null;
let loadId = 0;

export async function loadPlugin(pluginId) {
    const workspace = document.getElementById("workspace");

    if (!workspace) {
        throw new Error("Workspace element not found");
    }

    // Validate plugin ID
    if (!/^[a-zA-Z0-9_-]+$/.test(pluginId)) {
        throw new Error(`Invalid plugin ID: ${pluginId}`);
    }

    const id = ++loadId;
    const cacheBust = `?v=${Date.now()}`;

    workspace.hidden = true;

    // Cancel previous loading operation
    loadController?.abort();
    loadController = new AbortController();

    try {
        // Destroy previous plugin
        if (currentModule?.destroy) {
            await currentModule.destroy();
        }

        currentModule = null;

        // Remove previous plugin CSS
        if (currentStyleEl) {
            currentStyleEl.remove();
            currentStyleEl = null;
        }

        // Clear previous plugin UI
        workspace.replaceChildren();

        // HTML LOADER
        const response = await fetch(
            `/api/plugins/${pluginId}/ui${cacheBust}`,
            { signal: loadController.signal }
        );

        if (!response.ok) {
            throw new Error(
                `Failed to load plugin HTML: ${response.status}`
            );
        }

        const html = await response.text();

        if (id !== loadId) return;

        workspace.innerHTML = html;

        // CSS LOADER
        const style = document.createElement("link");
        style.rel = "stylesheet";
        style.href = `/plugins/${pluginId}/static/css/${pluginId}.css${cacheBust}`;

        document.head.appendChild(style);
        currentStyleEl = style;

        // JS LOADER
        const plugin = await import(
            `/plugins/${pluginId}/static/js/${pluginId}.js${cacheBust}`
        );

        if (id !== loadId) return;

        // Initialize plugin
        if (typeof plugin.init === "function") {
            await plugin.init();
        }

        currentModule = plugin;

        console.info(`Plugin loaded: ${pluginId}`);

    } catch (error) {
        if (error.name === "AbortError") return;

        console.error(`Failed to load plugin: ${pluginId}`, error);

        // Cleanup failed plugin
        currentModule = null;
        currentStyleEl?.remove();
        currentStyleEl = null;
        workspace.replaceChildren();

        throw error;

    } finally {
        if (id === loadId) {
            workspace.hidden = false;
        }
    }
}


export async function getServerUptimeApi() {
    const response = await fetch("/api/system/uptime", {
        method: "GET"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to get server uptime");
    }

    return data
}


// VALIDATOR
function requireDeviceFields(name, ip, port) {
    if (!name) throw new Error("Device name is required");
    if (!ip) throw new Error("IP address is required");
    if (!port) throw new Error("Port is required");
}


// DEVICE API
export async function connectDeviceApi(name, ip, port, is_reconnect, device_id) {
    requireDeviceFields(name, ip, port)
    if (is_reconnect && (device_id == null)) {
        throw new Error("device_id is required for reconnect");
    }

    const response = await fetch("/api/devices/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, ip, port, is_reconnect, device_id }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to connect device");
    }

    return data
}

export async function disconnectDeviceApi(id, name, ip, port) {
    requireDeviceFields(name, ip, port)
    if (id == null || id === "") throw new Error("Device id is required");

    const response = await fetch("/api/devices/disconnect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: String(id), name, ip, port: String(port) }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to disconnect device");
    }

    return data;
}

export async function devices() {
    const response = await fetch(`/api/devices/`, {
        method: "GET"
    });

    const data = await response.json();
    console.log(data);
}

export async function loadDevicesList() {
    const response = await fetch("/api/devices/");
    const devices = await response.json();

    const result = devices.map(device => {
        const [ip, port] = device.ip.split(":");
        return {
            id: device.id,
            name: device.name,
            ip,
            port,
            status: device.status
        };
    });

    return result;
}

export async function getLogsApi() {
    const response = await fetch("/api/logs/");
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to get logs");
    }

    return data;
}

export async function renameDeviceApi(id, name) {
    if (id == null || id === "") throw new Error("Device id is required");
    if (!name || !name.trim()) throw new Error("Device new name is required");

    const response = await fetch("/api/devices/rename", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: String(id), name }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to rename device");
    }

    return data;
}

export async function removeDeviceApi(id, name, ip, port) {
    requireDeviceFields(name, ip, port)
    if (id == null || id === "") throw new Error("Device id is required");


    const response = await fetch("/api/devices/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: String(id), name, ip, port: String(port) }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to remove device");
    }

    return data;
}


// AUTH API
export async function loginUserAPI(username, password) {
    const response = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to login");
    }

    return data
}

export async function registerUserAPI(username, password) {
    const response = await fetch("/api/auth/register", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to login");
    }

    return data
}

export async function getUsernameApi() {
    const response = await fetch("/api/auth/me", {
        method: "GET"
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || "Failed to get username");
    }

    return data.user
}

















let printJS = false;
let multiLine = false;

// save all originals BEFORE overriding
const orig = {
    log: console.log,
    info: console.info,
    warn: console.warn,
    error: console.error,
};

function formatArg(arg) {
    if (arg instanceof Error) return arg.stack || arg.message;
    if (typeof arg === "object" && arg !== null) {
        try {
            return multiLine
                ? JSON.stringify(arg, null, 2)
                : JSON.stringify(arg);
        } catch {
            return String(arg);
        }
    }
    return String(arg);
}

// only sends to the server (no local print)
async function postText(level, text) {
    const response = await fetch("/api/logs/console", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, text }),
    });

    let data = null;
    try {
        data = await response.json();
    } catch { }

    if (!response.ok) {
        throw new Error(data?.detail || `Failed to send console text (HTTP ${response.status})`);
    }
    return data;
}

// print locally + send to the server
export async function sendConsoleApi(level, ...args) {
    const labels = { log: "INFO" };   // log -> INFO, others keep their own name
    const tag = labels[level] || level.toUpperCase();
    const text = args.map(formatArg).join(" "); // log formating

    orig[level](...args);
    return postText(tag, text);
}

if (printJS) {
    for (const level of Object.keys(orig)) {
        console[level] = (...args) => {
            sendConsoleApi(level, ...args).catch(() => { });
        };
    }

    // errors not caught by try/catch
    // (the browser already prints these itself, so only send to the server)
    window.addEventListener("error", (e) => {
        postText("ERROR", `[UNCAUGHT] ${formatArg(e.error || e.message)}`).catch(() => { });
    });

    window.addEventListener("unhandledrejection", (e) => {
        postText("ERROR", `[UNHANDLED REJECTION] ${formatArg(e.reason)}`).catch(() => { });
    });
}