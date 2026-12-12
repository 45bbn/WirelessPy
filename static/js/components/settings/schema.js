// ---------- Settings Schema ----------
// id must be unique
// default must be a valid value for its type
// tab must match the ID of a tab container in HTML

export const SETTINGS_SCHEMA = [];

function initGeneral() {
    SETTINGS_SCHEMA.push(
        // ---------- Application ----------
        {
            id: "theme",
            tab: "general",
            section: "Application",
            type: "selector",
            label: "WirelessPy Theme",
            info: "Change WirelessPy web theme",
            options: [
                { value: "blue", label: "Blue" },
                { value: "aurora", label: "Aurora" },
                { value: "sunset", label: "Sunset" },
                { value: "ember", label: "Ember" },
                { value: "graphite", label: "Graphite" },
                { value: "quantum", label: "Quantum" },
            ],
            default: "blue",
        },
        {
            id: "confirm_exit",
            tab: "general",
            section: "Application",
            type: "selector",
            label: "Confirm Exit",
            info: "Show a confirmation dialog before closing WirelessPy. COMING SOON",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: true,
        },
    )
}

function initConnection() {
    SETTINGS_SCHEMA.push(
        {
            id: "remember_devices",
            tab: "connection",
            section: "Connection Management",
            type: "selector",
            label: "Remember Devices",
            info: "Save previously connected devices for easier access later. COMING SOON",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: true,
        },
        {
            id: "auto_reconnect",
            tab: "connection",
            section: "Connection Management",
            type: "selector",
            label: "Auto Reconnect",
            info: "Automatically reconnect when a device connection is unexpectedly lost. COMING SOON",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: false,
        },
        {
            id: "auto_connect_saved",
            tab: "connection",
            section: "Connection Management",
            type: "selector",
            label: "Auto Connect Saved Devices",
            info: "Automatically connect to previously saved devices when WirelessPy starts. COMING SOON",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: false,
        },
        {
            id: "connection_timeout",
            tab: "connection",
            section: "Connection Stability",
            type: "slider",
            label: "Connection Timeout",
            info: "Maximum time to wait for a device connection before timing out. COMING SOON",
            min: 5,
            max: 60,
            step: 5,
            default: 15,
            unit: "s",
            style: "arrows",
        },
        {
            id: "retry_attempts",
            tab: "connection",
            section: "Connection Stability",
            type: "selector",
            label: "Retry Attempts",
            info: "Number of additional attempts made when a connection fails. COMING SOON",
            options: [
                { value: 0, label: "NONE" },
                { value: 1, label: "1" },
                { value: 3, label: "3" },
                { value: 5, label: "5" },
            ],
            default: 3,
        },
        {
            id: "retry_delay",
            tab: "connection",
            section: "Connection Stability",
            type: "slider",
            label: "Retry Delay",
            info: "Time to wait between connection retry attempts. COMING SOON",
            min: 1,
            max: 10,
            step: 1,
            default: 2,
            unit: "s",
            style: "arrows",
        },
        {
            id: "auto_refresh_devices",
            tab: "connection",
            section: "Device Monitoring",
            type: "selector",
            label: "Auto Refresh Devices",
            info: "Automatically refresh device connection statuses. COMING SOON",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: true,
        },
        {
            id: "refresh_interval",
            tab: "connection",
            section: "Device Monitoring",
            type: "slider",
            label: "Refresh Interval",
            info: "Adjust how frequently WirelessPy refreshes device statuses. COMING SOON",
            min: 1,
            max: 30,
            step: 1,
            default: 5,
            unit: "s",
            style: "arrows",
        },
    );
}

function initGraphics() {
    SETTINGS_SCHEMA.push(
        {
            id: "reduce_motion",
            tab: "graphics",
            section: "Visual Effects",
            type: "selector",
            label: "Reduce Motion",
            info: "Reduce animations and motion effects throughout the app. COMING SOON",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: false,
        },
        {
            id: "blur_intensity",
            tab: "graphics",
            section: "Visual Effects",
            type: "slider",
            label: "Blur Intensity",
            info: "Adjust the intensity of the background blur.",
            min: 0,
            max: 20,
            step: 1,
            default: 8,
            unit: "px",
            style: "arrows",
        },
        {
            id: "wallpaper_mode",
            tab: "graphics",
            section: "Dynamic Wallpaper",
            type: "selector",
            label: "Wallpaper Mode",
            info: "Toggle the wallpaper mode.",
            options: [
                { value: "off", label: "OFF" },
                { value: "saver", label: "SAVER" },
                { value: "full", label: "FULL"}
            ],
            default: "saver",
        },
        {
        id: "wallpaper_fps",
        tab: "graphics",
        section: "Dynamic Wallpaper",
        type: "slider",
        label: "Saver FPS",
        info: "Limit the frame rate of the saver wallpaper mode to reduce CPU and GPU usage.",
        min: 0,
        max: 60,
        step: 1,
        default: 24,
        unit: "FPS"
        },
        {
        id: "render_quality",
        tab: "graphics",
        section: "Dynamic Wallpaper",
        type: "selector",
        label: "Rendering Quality",
        info: "Adjust the wallpaper rendering resolution to balance visual quality and performance",
        options: [
            { value: 0.4, label: "LOWEST" },
            { value: 0.75, label: "LOW" },
            { value: 1.0, label: "MEDIUM" },
            { value: 1.25, label: "HIGH" },
            { value: 1.5, label: "VERY HIGH" },
            { value: 2.0, label: "ULTRA" },
        ],
        default: 1.0,
        },
        {
            id: "cursor_spotlight",
            tab: "graphics",
            section: "Dynamic Wallpaper",
            type: "selector",
            label: "Cursor Spotlight",
            info: "Toggle the Spotlight on Cursor Effect.",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: true,
        },
        {
            id: "max_geometry",
            tab: "graphics",
            section: "Dynamic Wallpaper",
            type: "slider",
            label: "Max Geometry Objects",
            info: "Limit how many shapes the wallpaper draws.",
            min: 0,
            max: 100,
            step: 5,
            default: 20,
            unit: "",
        },
    )
};

function initBehavior() {
    SETTINGS_SCHEMA.push(
        {
            id: "auto_scroll_logs",
            tab: "behavior",
            section: "Accessibility",
            type: "selector",
            label: "Auto Scroll Logs",
            info: "Automaticaly scroll down when there new logs. COMING SOON",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: true,
        },
        {
            id: "tooltip",
            tab: "behavior",
            section: "Accessibility",
            type: "selector",
            label: "Show Tooltip",
            info: "Showing tooltip on hover. COMING SOON",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: true,
        },
        {
            id: "tooltip",
            tab: "behavior",
            section: "Accessibility",
            type: "selector",
            label: "Tooltip Delay",
            info: "Adjust the delay when showing tooltip. COMING SOON",
            options: [
                { value: false, label: "OFF" },
                { value: true, label: "ON" },
            ],
            default: true,
        },
    )
};


initGeneral();
initConnection();
initGraphics();
initBehavior();