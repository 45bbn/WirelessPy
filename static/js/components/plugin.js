import {loadPlugin} from "/static/js/api.js"

// SYSTEM
let activePlugin = null;

function setActivePlugin(plugin) {
    loadPlugin(plugin)
    activePlugin = plugin
    console.log("Active plugin:", activePlugin)
    return activePlugin ?? null;
}

export function initPluginTabs() {
    const buttons = document.querySelectorAll(".plugin-btn");

    buttons.forEach((button, index) => {
        if (index === 0) {
            button.classList.add("active");

            setActivePlugin(button.dataset.plugin);
        }

        button.addEventListener("click", () => {
            buttons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            setActivePlugin(button.dataset.plugin);
        });
    });
}

const PLUGINS = ["Android", "Windows", "Linux"];

function renderPluginTab(plugin) {
    const container = document.querySelector(".plugin");
    if (!container) {throw new Error("Plugin container not found")}

    const pluginTab = document.createElement("button");

    pluginTab.classList.add("plugin-btn");
    pluginTab.dataset.plugin = plugin.toLowerCase();
    pluginTab.textContent = plugin;

    container.appendChild(pluginTab);
}

for (const plugin of PLUGINS) {
    try {
        renderPluginTab(plugin);
    } catch (error) {
        console.error(`Failed to render plugin: ${plugin}`, error);
    }
}