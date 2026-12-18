import {bind, refresh, show_wireframe} from "./core.js";
import {initPluginTabs} from "./components/plugin.js"
import {loadLog, clearlog, connectLogSocket} from "./console.js";
import {closeDeviceMenu, renderDeviceList} from "./components/utility.js"
import {initUser, initProfileMenu, logout} from "./components/profile.js"
import {initServerUptime, initDate, initConnectedDevices} from "./components/statusbar.js"
import {submitConnectDevice, toggleAddDeviceModal, initConnectionType, 
    toggleAddSettingsModal, initSettingsSubmenu, initAbout
} from "./components/modals.js"

bind("#load-logs", "click", loadLog);
bind("#clear-logs", "click", async () => {
    await clearlog();
    loadLog()
});

bind(".refresh", "click", refresh)
bind("#logoutBtn", "click", logout())

bind(".settings", "click", toggleAddSettingsModal);
bind("#close-settings-modal", "click", toggleAddSettingsModal)


bind(".add-device", "click", toggleAddDeviceModal)
bind("#close-connect-device-modal", "click", toggleAddDeviceModal)
bind("#connect-cancel", "click", toggleAddDeviceModal)
bind("#connect-submit", "click", submitConnectDevice)

// autorun function
window.addEventListener("DOMContentLoaded", () => {
    initUser();
    initProfileMenu();
    initServerUptime();
    initDate();
    initConnectedDevices();
    initPluginTabs();
    loadLog();
    connectLogSocket();
    initConnectionType();
    renderDeviceList();
    initSettingsSubmenu();
    initAbout();
    document.addEventListener('click', closeDeviceMenu);
});

// function loadPlugin(pluginId) {
//     const frame = document.getElementById("plugin-frame");

//     frame.src = `/api/plugins/${pluginId}/ui`;
//     console.log(pluginId)
// }