# WirelessPy v2 — Installation Guide

This guide explains how to install, configure, and run WirelessPy v2.1.0

## Table of Contents

- [Prerequisites](#prerequisites)
- [1. Install Python](#1-install-python)
- [2. Install Git](#2-install-git)
- [3. Install Android Platform Tools](#3-install-android-platform-tools)
- [4. Clone the Repository](#4-clone-the-repository)
- [5. Create a Virtual Environment](#5-create-a-virtual-environment)
- [6. Install Dependencies](#6-install-dependencies)
- [7. Connect an Android Device](#7-connect-an-android-device)
- [8. Configure WirelessPy](#8-configure-wirelesspy)
- [9. Launch WirelessPy](#9-launch-wirelesspy)
- [10. Termux Installation (Android)](#10-termux-installation-android)
- [Troubleshooting](#troubleshooting)
- [Uninstallation](#uninstallation)



## Prerequisites

Before installing WirelessPy, make sure your system has the following:

| Requirement | Version / Description |
|---|---|
| Python | 3.10 or newer |
| Git | Required for cloning the repository |
| ADB | Android Platform Tools |
| Web Browser | A modern browser |
| Operating System | Windows, Linux, or macOS |

An Android device is required to use the Android device management functionality.

## 1. Install Python

Download Python from the official website:

https://www.python.org/downloads/

Install Python 3.10 or newer.

**Windows**

During installation, enable the **Add Python to PATH** option.

Verify the installation:

```bash
python --version
```

If the command is unavailable, try:

```bash
py --version
```

**Linux / macOS**

Verify Python:

```bash
python3 --version
```

Make sure the installed version is 3.10 or newer.

## 2. Install Git

Download Git from:

https://git-scm.com/downloads

Verify the installation:

```bash
git --version
```

## 3. Install Android Platform Tools

WirelessPy uses Android Debug Bridge (ADB) to communicate with Android devices.

Download the official Android SDK Platform Tools:

https://developer.android.com/tools/releases/platform-tools

Extract the downloaded package and make sure the directory containing `adb` is accessible through your system PATH.

Verify the installation:

```bash
adb version
```

If the command is unavailable, configure your PATH or run ADB using its full executable path.

## 4. Clone the Repository

Clone the WirelessPy repository:

```bash
git clone -b main https://github.com/45bbn/WirelessPy.git
```

Navigate to the project directory:

```bash
cd WirelessPy
```

The `main` branch contains stable releases. If you want to experiment with upcoming features, you can use the `dev` branch instead:

```bash
git checkout dev
```

## 5. Create a Virtual Environment

Using a virtual environment keeps WirelessPy's Python dependencies isolated from other Python projects.

**Windows (Command Prompt)**

Create the virtual environment:

```cmd
python -m venv .venv
```

Activate it:

```cmd
.venv\Scripts\activate.bat
```

After activation, your terminal should indicate that the virtual environment is active.

**Linux / macOS**

Create the environment:

```bash
python3 -m venv .venv
```

Activate it:

```bash
source .venv/bin/activate
```

After activation, your terminal should indicate that the virtual environment is active.

## 6. Install Dependencies

Upgrade pip:

```bash
python -m pip install --upgrade pip
```

Install the project dependencies:

```bash
pip install -r requirements.txt
```

Wait for the installation to complete before proceeding.

## 7. Connect an Android Device

WirelessPy currently uses ADB to communicate with Android devices.

There are two ways to establish a connection.

### Option A: USB Connection

1. Open Android Settings.
2. Enable Developer Options.
3. Enable USB Debugging.
4. Connect your Android device to your computer using a USB cable.
5. Approve the USB debugging authorization prompt on your device.

Check whether ADB detects the device:

```bash
adb devices
```

If the connection is successful, your device should appear in the device list.

### Option B: Wireless Debugging

Wireless Debugging allows your Android device to communicate with your computer over a network.

1. Enable Developer Options on your Android device.
2. Enable Wireless Debugging.
3. Make sure your computer and Android device are connected to the same network.
4. Open Wireless Debugging settings.
5. Select Pair device with pairing code.
6. Use the displayed IP address, pairing port, and pairing code to pair the device.

Pair using ADB:

```bash
adb pair <IP_ADDRESS>:<PAIRING_PORT>
```

After entering the pairing code, connect using the connection address displayed in Wireless Debugging:

```bash
adb connect <IP_ADDRESS>:<CONNECTION_PORT>
```

Verify the connection:

```bash
adb devices
```

**Note:** The pairing port and connection port are different. Use the corresponding values displayed by Android.

## 8. Configure WirelessPy

### Automatically Generated Configuration

When `server_config.json` does not exist, WirelessPy automatically creates it using the following default configuration:

```json
{
    "config_version": 1,
    "server": {
        "ip_mode": "manual",
        "manual_ip": "127.0.0.1",
        "port": 8000,
        "auto_reconnect": true
    },
    "development": {
        "debug": false
    },
    "security": {
        "allow_registration": true,
        "session_expire_days": 7,
        "max_login_attempts": 5,
        "lockout_minutes": 10,
        "cookie_secure": false,
        "cookie_samesite": "lax"
    },
    "ui": {
        "default_theme": "blue"
    }
}
```

### Network Access Configuration

By default, WirelessPy uses `127.0.0.1`, which is a loopback address. This allows access only from the same device running the server.

If you want to access WirelessPy from another device or browser over your local network, you must change the server IP configuration.

There are two available modes:

| Mode | Description |
|---|---|
| `manual` | Uses the IP address specified in `manual_ip`. |
| `auto` | Automatically detects the local network IP address. |

**Example: Manual IP Configuration**

```json
"server": {
    "ip_mode": "manual",
    "manual_ip": "192.168.1.100",
    "port": 8000,
    "auto_reconnect": true
}
```

Replace `192.168.1.100` with the actual local IP address of the device running WirelessPy.

**Example: Automatic IP Configuration**

```json
"server": {
    "ip_mode": "auto",
    "manual_ip": "127.0.0.1",
    "port": 8000,
    "auto_reconnect": true
}
```

When using `auto` mode, WirelessPy automatically detects the local network IP address.

After changing the configuration, restart WirelessPy for the changes to take effect.

You can then access the dashboard from another device using:

```text
http://<SERVER-IP>:<SERVER-PORT>
```

**Network Requirements:**
- Both devices must be connected to the same local network.
- Make sure your firewall allows incoming connections on the configured port.
- Do not use `127.0.0.1` when accessing WirelessPy from another device.
- Network access may require additional configuration depending on your operating system and network environment.

> **Warning — Network Exposure and Security**
>
> Changing the server configuration from `127.0.0.1` to a network-accessible IP makes WirelessPy reachable by other devices on your local network.
>
> Depending on your network and firewall configuration, this may allow other devices to access the application and attempt to interact with connected Android devices through its available functionality.
>
> - Only enable network access on trusted networks.
> - Do not expose WirelessPy directly to the public internet.
> - Keep your login credentials private and use strong passwords.
> - Avoid connecting to untrusted public Wi-Fi networks while network access is enabled.
> - Remember that changing the server IP does not automatically provide HTTPS encryption.
>
> Use the default loopback configuration if you only need access from the same device.

### Configuration Status

Currently, the `server` and `development` sections are used by WirelessPy v2.0.0. The remaining sections are included in the default configuration structure but are reserved for future functionality.

| Section | Status | Purpose |
|---|---|---|
| `server` | Implemented | Server IP, port, and automatic device reconnection |
| `development` | Partially implemented | Debug mode and automatic server reloading |
| `security` | Planned | Authentication, session, and security configuration |
| `ui` | Planned | Interface customization and appearance settings |

The `security` and `ui` configuration options are planned for upcoming development, starting with v2.1 alongside the QoS update.

> **Note:** Defining a configuration option does not necessarily mean its functionality is implemented. Only the options listed as implemented currently affect application behavior.

## 9. Launch WirelessPy

Make sure your virtual environment is active and all dependencies are installed.

Start the application:

```bash
python app.py
```

After the server starts, open your browser and navigate to:

```text
http://127.0.0.1:8000
```

You should now be able to access the WirelessPy web interface.

### Account Registration

If you do not have a WirelessPy account yet, you must register a new account before logging in.

- Click the Register Account from the login interface.
- Create your account using the required information.
- Once registration is complete, return to the login interface and signin with your new credentials.

> **Note:** You only need to register once. Your account information is stored in the local WirelessPy database.

### API Documentation

WirelessPy uses FastAPI, which provides interactive API documentation.

Once the server is running, access:

| Documentation | URL |
|---|---|
| Swagger UI | http://127.0.0.1:8000/docs |
| ReDoc | http://127.0.0.1:8000/redoc |

## 10. Termux (Android)

WirelessPy can also be installed on Android using [Termux](https://termux.dev/), which provides a Linux-like terminal environment.

### 1. Install Termux

Download Termux from one of its official distribution sources:

- [F-Droid](https://f-droid.org/packages/com.termux/)
- [GitHub Releases](https://github.com/termux/termux-app/releases)

Avoid mixing Termux installations from different sources because their signatures may differ.

### 2. Update Packages

Open Termux and update the package repositories:

```bash
pkg update && pkg upgrade -y
```

### 3. Install Dependencies

Install Python, Git, and Android Platform Tools:

```bash
pkg install python git android-tools -y
```

Verify the installations:

```bash
python --version
git --version
adb version
```

### 4. Clone the Repository

```bash
git clone https://github.com/45bbn/WirelessPy.git
cd WirelessPy
```

### 5. Create a Virtual Environment

```bash
python -m venv .venv
source .venv/bin/activate
```

### 6. Install Dependencies

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### 7. Configure WirelessPy

Review `server_config.json` and configure the server settings if necessary.

For local access, use:

```text
127.0.0.1
```

### 8. Launch WirelessPy

```bash
python app.py
```

Open a browser and navigate to:

```text
http://127.0.0.1:8000
```

**Display Orientation Notice**

The WirelessPy dashboard is currently designed primarily for landscape displays and desktop monitors. When viewed on a standard phone in portrait orientation, some UI elements may appear misaligned or the layout may not display correctly.

For a better experience on mobile devices, **rotate your phone to landscape mode** when using WirelessPy.

### Termux Notes

- Keep Termux running while WirelessPy is active.
- Android battery optimization may interrupt background processes.
- Network access from other devices requires an appropriate server host configuration and firewall/network setup.
- Some Android-specific ADB operations may require additional permissions or configuration.
- Not every feature available on desktop operating systems is necessarily supported in Termux.

## Troubleshooting

### Python Command Not Found

Make sure Python is installed and added to your system's `PATH` environment variable.

Verify the installation:

```bash
python --version
```

On some systems, use:

```bash
python3 --version
```

If Python is already installed and added to `PATH` but still cannot be detected:

1. Close and reopen your terminal.
2. Try running the version command again.
3. If the issue persists, restart your PC to apply the updated environment variables.

### ADB Command Not Found

Make sure Android Platform Tools are installed and the directory containing the ADB executable is added to your system's `PATH` environment variable.

Verify the installation:

```bash
adb version
```

If ADB is already installed and added to `PATH` but still cannot be detected:

1. Close and reopen your terminal.
2. Try running `adb version` again.
3. If the issue persists, restart your PC to apply the updated environment variables.

### Android Device Not Detected

Try the following:

1. Check your USB cable or network connection.
2. Make sure USB Debugging or Wireless Debugging is enabled.
3. Approve the debugging authorization prompt on your Android device.
4. Restart the ADB server:

```bash
adb kill-server
adb start-server
adb devices
```

5. If the device is still not detected, check your connection settings and verify that the correct device is listed by `adb devices`.

### Dependencies fail to install

Make sure you are using Python 3.10 or newer and that your virtual environment is active.

Upgrade pip and retry:

```bash
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Module loading failed / WirelessPy cannot find files

Running the server from another directory (for example, the ADB platform-tools folder) can cause module or file loading errors.

Make sure your terminal is inside the WirelessPy project directory before running `python app.py`.

```bash
cd WirelessPy
python app.py
```

### WirelessPy cannot start

Check the terminal output for error messages. Verify that dependencies are installed and that the configured server address and port are available.


## Uninstallation

To remove WirelessPy, first deactivate the virtual environment:

```bash
deactivate
```

Then remove the project directory.

If you only want to remove the Python virtual environment, delete the `.venv` directory instead.

**Warning:** Removing the project directory may also delete local application data, including the SQLite database and configuration files. Back up anything you want to keep before deleting it.



## Additional Resources

- **GitHub Repository:** https://github.com/45bbn/WirelessPy
- **Python:** https://www.python.org/
- **Git:** https://git-scm.com/
- **Android Platform Tools:** https://developer.android.com/tools/releases/platform-tools

---

<p align="center">
    <strong>WirelessPy v2</strong>
    <br>
    <sub>Connect • Control • Automate</sub>
</p>