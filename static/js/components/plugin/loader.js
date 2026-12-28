// let currentModule = null;
// let currentStyleEl = null;
// let loadController = null;
// let loadId = 0;


// // VALIDATION
// function validatePluginId(pluginId) {
//     if (!/^[a-zA-Z0-9_-]+$/.test(pluginId)) {
//         throw new Error(`Invalid plugin ID: ${pluginId}`);
//     }
// }




// function getWorkspace() {
//     const workspace = document.getElementById("workspace");

//     if (!workspace) {
//         throw new Error("Workspace element not found");
//     }

//     return workspace
// }

// // HTML LOADER
// async function loadHTML(pluginId, workspace, signal) {
//     const response = await fetch(`/api/plugins/${pluginId}/ui`, {signal});

//     if (!response.ok) {
//         throw new Error(`Failed to load plugin HTML: ${response.status}`);
//     }

//     const html = await response.text();

//     workspace.innerHTML = html;
// }

// // CSS LOADER
// function loadCSS(pluginId) {
//     return new Promise((resolve, reject) => {
//         const style = document.createElement("link");

//         style.rel = "stylesheet";
//         style.href = `/plugins/${pluginId}/static/css/${pluginId}.css`;

//         style.onload = () => resolve(style);

//         style.onerror = () => {
//             style.remove();
//             reject(new Error(`Failed to load plugin CSS: ${pluginId}`));
//         };

//         document.head.appendChild(style);
//     });
// }

// // JS LOADER
// async function loadJS(pluginId) {
//     return await import(`/plugins/${pluginId}/static/js/${pluginId}.js`);
// }

// // PLUGIN CLEANUP
// async function unloadPlugin(workspace) {
//     if (currentModule) {
//         if (typeof currentModule.destroy === "function") {
//             await currentModule.destroy();
//         }

//         currentModule = null;
//     }

//     if (currentStyleEl) {
//         currentStyleEl.remove();
//         currentStyleEl = null;
//     }

//     workspace.replaceChildren();
// }



// // MAIN LOADER
// export async function loadPlugin(pluginId) {
//     const workspace = getWorkspace();
//     validatePluginId(pluginId);

//     const id = ++loadId;

//     // Cancel previous loading operation
//     loadController?.abort();

//     const controller = new AbortController();
//     loadController = controller;

//     workspace.hidden = true;

//     try {
//         // Cleanup previous plugin
//         await unloadPlugin(workspace);

//         if (id !== loadId) return;

//         // Load HTML
//         await loadHTML(pluginId, workspace, controller.signal);

//         if (id !== loadId) return;

//         // Load CSS
//         const style = await loadCSS(pluginId);

//         if (id !== loadId) {
//             style.remove();
//             return;
//         }

//         currentStyleEl = style;

//         // Load JavaScript
//         const plugin = await loadJS(pluginId);

//         if (id !== loadId) return;

//         // Initialize plugin
//         currentModule = plugin;

//         if (typeof plugin.init === "function") {
//             // const context = await setupPluginUI(pluginId, manifest);
//             // await plugin.init(context);

//             await plugin.init();
//         }

//         if (id !== loadId) {
//             await unloadPlugin(workspace);
//             return;
//         }

//         console.info(`Plugin loaded: ${pluginId}`);

//     } catch (error) {
//         if (error.name === "AbortError") return;

//         console.error(`Failed to load plugin: ${pluginId}`, error);

//         if (id === loadId) {
//             await unloadPlugin(workspace);
//         }

//         throw error;

//     } finally {
//         if (id === loadId) {
//             workspace.hidden = false;
//         }
//         // setupPluginUI(pluginId, controller)
//     }
// }

// async function setupNav(nav, signal) {
//     const Output = document.getElementById("navigation-selector");

//     if (!nav || !Output) return;

//     Output.innerHTML = nav.innerHTML;

//     document.querySelectorAll(".nav-btn").forEach(button => {
//         button.addEventListener("click", () => {
//             const id = button.dataset.container;

//             document.querySelectorAll(".content").forEach(container => {
//                 container.style.display = "none";
//             });

//             document.querySelectorAll(".nav-btn").forEach(el => {
//                 el.classList.remove("active");
//             });

//             button.classList.add("active");

//             document.getElementById(id).style.display = "block";
//         }, { signal });
//     });
// }

// export async function getPluginUIConfig(pluginId, signal) {
//     const response = await fetch(
//         `/api/plugins/${pluginId}/ui/config`,
//         { signal }
//     );

//     if (!response.ok) {
//         throw new Error(
//             `Failed to load UI config: ${response.status}`
//         );
//     }

//     return await response.json();
// }

// async function setupPluginUI(pluginId, controller) {
//     const config = await getPluginUIConfig(pluginId, controller.signal);

//     if (config.workspace?.enabled) {
//         console.log("Create workspace")
//     }

//     if (config.navigation?.enabled) {
//         console.log("Create navigation")
//     }
// }
































async function getPluginList() {
    const response = await fetch("/api/plugins/");

    if (!response.ok) {
        throw new Error(`Failed to load plugin list: ${response.status}`);
    }
    const data = await response.json();
    
    return data;
}

async function getPluginManifest(pluginId) {
    const response = await fetch(`/api/plugins/${pluginId}/manifest`);

    if (!response.ok) {
        throw new Error(`Failed to load UI config: ${response.status}`);
    }
    const data = await response.json();

    return data;
}






// SYSTEM
let activePlugin = null;

function setActivePlugin(plugin) {
    activePlugin = plugin
    console.log("Active plugin:", activePlugin)
    return activePlugin ?? null;
}

export function attachHandle() {
    const container = document.querySelector(".plugin");

    if (!container) {
        throw new Error("Plugin container not found");
    }

    container.addEventListener("click", (event) => {
        const button = event.target.closest(".plugin-btn");

        if (!button || !container.contains(button)) return;

        container.querySelectorAll(".plugin-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        setActivePlugin(button.dataset.plugin);
    });
}

export async function initPlugin() {
    try {
        const plugins = await getPluginList();

        for (const plugin of plugins) {
            try {
                await initPluginUI(plugin);
            } catch (error) {
                console.error(
                    `Failed to initialize plugin "${plugin.id}":`,
                    error
                );
            }
        }

        attachHandle();
        document.querySelector(".plugin-btn")?.click();
    } catch (error) {
        console.error("Failed to initialize plugins:", error);
    }
}


async function initPluginUI(plugin) {
    const manifest = await getPluginManifest(plugin.id);
    const config = manifest.integration.frontend.ui

    for (const [component, builder] of Object.entries(pluginBuilders)) {
        if (config[component]?.enabled) {
            await builder(plugin, config[component]);
        }
    }
}


const pluginBuilders = {
    workspace: renderWorkspace,
    navigation: renderNavigation
};

async function renderNavigation(plugin, config) {
    // console.log("Building navigation", plugin.id);
    // console.log("with config", config.items)

    const container = document.getElementById("navigation-selector")
    if (!container) {throw new Error("navigation container not found")}

    for (const item of config.items) {
    console.log(item.id, item.label);
    const navigation = document.createElement("button")

    navigation.classList.add("nav-btn")
    navigation.dataset.plugin = item.id
    navigation.textContent = item.label

    container.appendChild(navigation)
    }
}

function renderWorkspace(plugin, config) {
    // console.log("Building Workspace", plugin.id);
    // console.log("with config", config.items)

    const container = document.querySelector(".plugin");
    if (!container) {throw new Error("Plugin container not found")}

    const pluginTab = document.createElement("button");

    pluginTab.classList.add("plugin-btn");
    pluginTab.dataset.plugin = plugin.id;
    pluginTab.textContent = plugin.name;

    container.appendChild(pluginTab);
}