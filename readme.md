# WirelessPy v2

<p align="center">
  <strong>A modular, web-based device management platform built with Python.</strong>
  <br>
  Android-focused, designed for multi-platform expansion.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.10%2B-blue.svg" alt="Python 3.10+">
  <img src="https://img.shields.io/badge/FastAPI-Web%20Backend-009688.svg" alt="FastAPI">
  <img src="https://img.shields.io/badge/ADB-Android-green.svg" alt="ADB">
  <img src="https://img.shields.io/badge/SQLite-Database-003B57.svg" alt="SQLite">
  <img src="https://img.shields.io/badge/License-Apache_2.0-blue.svg" alt="Apache 2.0 License">
  <img src="https://img.shields.io/badge/Status-Stable-brightgreen.svg" alt="Stable">
  <a href="installation.md">
    <img src="https://img.shields.io/badge/Installation-Guide-orange.svg" alt="Installation Guide">
  </a>
</p>

## Table of Contents

<details>
<summary><strong> Getting Started</strong></summary>

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Project Status](#project-status)
- [Goals](#goals)
- [Features](#features)

</details>

<details>
<summary><strong> Setup & Usage</strong></summary>

- [Requirements](#requirements)
- [Installation](#installation)
- [Running WirelessPy](#running-wirelesspy)
- [Connecting an Android Device](#connecting-an-android-device)

</details>

<details>
<summary><strong> Technical Reference</strong></summary>

- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Module Architecture](#module-architecture)
- [Database](#database)
- [Logging](#logging)
- [API](#api)
- [Configuration](#configuration)

</details>

<details>
<summary><strong> Community & Meta</strong></summary>

- [Design Principles](#design-principles)
- [Development Roadmap](#development-roadmap)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

</details>



## Overview

**WirelessPy** is an open-source, modular device management platform designed to simplify device connectivity, control, and management through a unified web interface.

**WirelessPy v2.0.0 – Core** introduces a redesigned architecture built around a **FastAPI backend**, **vanilla JavaScript frontend**, and **SQLite database**, providing a lightweight foundation for device management and future extensibility.

The core release focuses on **Android device connectivity and management through ADB**, establishing the foundation for future plugins, quality-of-service management, and automation capabilities.

> v2.0.0 establishes the core foundation of WirelessPy, built for CONNECT, CONTROL, and AUTOMATE.

For the previous CLI implementation, see the [`WirelessPy-v1` branch](https://github.com/45bbn/WirelessPy/tree/WirelessPy-v1).



## Screenshots

<p align="center">
    <img src="screenshot/login.png" alt="WirelessPy login interface" width="100%">
    <img src="screenshot/dashboard.png" alt="WirelessPy main dashboard" width="100%">
    <img src="screenshot/settings.png" alt="WirelessPy settings interface" width="100%">
    <br>
    <em>WirelessPy v2.0.0 — Login, main dashboard, and application settings.</em>
</p>

> **Note:** Screenshots represent the UI included in the WirelessPy v2.0.0 Core release.



## Project Status

| Version | Branch | Status |
| :--- | :--- | :--- |
| **v1.2** | [`WirelessPy-v1`](https://github.com/45bbn/WirelessPy/tree/WirelessPy-v1) | Feature-complete / No longer maintained |
| **v2.0** | [`main`](https://github.com/45bbn/WirelessPy/tree/main) | Released / Core |
| **v2.1** | [`dev`](https://github.com/45bbn/WirelessPy/tree/dev) | 🚧 Active development |

> **Note:** WirelessPy v2.0 establishes the core foundation. Development continues on the `dev` branch, with v2.1 focusing on the plugin system, QoS management, and quality-of-life improvements.



## Goals

- **Simple**: Manage connected devices through a unified web interface.
- **Modular**: Separate platform-specific functionality into independent modules.
- **Extensible**: Support additional device types, plugins, and tools.
- **Maintainable**: Keep routing, business logic, database access, and system operations clearly separated.
- **Cross-platform**: Aim to support Windows, Linux, Android/Termux, and other environments.
- **API-first**: Expose device operations through structured and consistent APIs.
- **Configurable**: Provide flexible server configuration through JSON, CLI, and eventually GUI.


## Features

### Backend

- FastAPI backend
- REST API
- SQLite database
- Service layer
- Modular architecture
- WebSocket logging
- API security improvements

### Authentication & Security

- User database
- Password hashing (Argon2id)
- Session management (SQLite + HTTPOnly cookies)
- Login API endpoint (`/api/auth/login`)
- API route protection (`get_current_user` dependency)
- Logout API endpoint and cookie clearing
- WebSocket connection protection

### Device Management

- List connected devices
- Connect to Android devices through ADB
- Disconnect devices
- Reconnect devices
- Rename device aliases
- Remove devices from the database
- Select active/target device
- Live device status updates (fetch-based)
- Automatic reconnect on startup

### Web Interface

- Web dashboard
- Login page
- Dynamic module loading
- Device management interface
- Global navigation
- Utility sidebar
- Real-time log panel
- Glassmorphism UI design

### Customization & Settings

- Dynamic Color Theme Engine (6 palettes: Blue, Aurora, Sunset, Ember, Graphite, Quantum)
- Real-time theme switching + SVG logo color adaptation
- Schema-driven Dynamic Settings Engine
- Custom interactive UI components (Sliders, Selectors, Toggles)
- Real-time graphics configuration (Blur, FPS, Geometry limits)

## Requirements

- **Python 3.10+**
- **Android SDK Platform Tools (ADB)**, installed and available in your system `PATH`
- A modern web browser
- Git

Download Android Platform Tools: <https://developer.android.com/tools/releases/platform-tools>



## Installation

### 1. Clone the repository

```bash
git clone -b main https://github.com/45bbn/WirelessPy.git
cd WirelessPy
```

### 2. Install dependencies

Using a virtual environment is recommended.

```bash
python -m venv .venv
```

**Windows**

```powershell
.venv\Scripts\activate
python -m pip install -r requirements.txt
```

**Linux / macOS**

```bash
source .venv/bin/activate
python -m pip install -r requirements.txt
```



## Running WirelessPy

Start the server:

```bash
python app.py
```

By default, the web interface is available at:

```text
http://127.0.0.1:5000
```

The server address, port, and other settings can be configured through `server_config.json`.

> **Note:** Configuration options and server behavior may evolve in future releases as WirelessPy continues development.




## Architecture

WirelessPy follows a layered architecture:

```text
┌──────────────────────────────┐
│           Browser            │
│       HTML / CSS / JS        │
└──────────────┬───────────────┘
               │ HTTP / WebSocket
               ▼
┌──────────────────────────────┐
│          FastAPI App         │
│            app.py            │
└──────────────┬───────────────┘
               ▼
┌──────────────────────────────┐
│          Route Layer         │
│     routes/ + module API     │
└──────────────┬───────────────┘
               ▼
┌──────────────────────────────┐
│        Service Layer         │
│ services/ + module services  │
└──────────────┬───────────────┘
               ▼
┌──────────────────────────────┐
│          Core Layer          │
│      ADB / system APIs       │
└──────────────┬───────────────┘
               ▼
┌──────────────────────────────┐
│         System Layer         │
│ ADB / subprocess / operating │
│        system services       │
└──────────────────────────────┘
```

### Request Flow

```text
User Interaction
      ↓
Frontend JavaScript
      ↓
HTTP API Request
      ↓
FastAPI Route
      ↓
Service Layer
      ↓
Core Wrapper
      ↓
ADB / OS / System Tool
      ↓
Result
      ↓
JSON Response
      ↓
Frontend UI Update
```



## Project Structure

<details open>
<summary><strong>Show directory descriptions</strong></summary>

```text
WirelessPy/
├── app.py                         # FastAPI application entry point
├── config.py                      # Configuration loader
├── requirements.txt               # Python dependencies
│
├── core/                          # Low-level system interfaces
│   └── adb.py                     # ADB execution and command wrappers
│
├── database/                      # Database layer
│   └── db.py                      # SQLite connection and CRUD operations
│
├── modules/                       # Platform-specific modules
│   └── android/                   # Android device module
│       ├── api.py                 # Module API routes
│       ├── module.json            # Module manifest and metadata
│       ├── services/              # Module business logic
│       ├── static/                # Module-specific frontend assets
│       └── templates/             # Module-specific HTML templates
│
├── routes/                        # Global HTTP routes
│   ├── api.py                     # Main API endpoints
│   ├── auth.py                    # Authentication endpoints
│   ├── module.py                  # Module loading and routing
│   ├── responses.py               # Standardized API responses
│   └── web.py                     # Web page rendering
│
├── services/                      # Shared application logic
│   ├── auth.py                    # Authentication and session management
│   └── device.py                  # Device management
│
├── static/                        # Global frontend assets
│   ├── assets/                    # Images, icons, and wallpapers
│   │   ├── icons/
│   │   └── wallpaper/
│   │
│   ├── css/                       # Stylesheets
│   │   ├── base/                  # Core styles, themes, and layout
│   │   │   ├── core.css
│   │   │   ├── layout.css
│   │   │   └── theme.css
│   │   │
│   │   ├── components/            # Reusable component styles
│   │   │   ├── console.css
│   │   │   ├── footer.css
│   │   │   ├── modals.css
│   │   │   ├── sidebar.css
│   │   │   ├── topbar.css
│   │   │   ├── wallpaper.css
│   │   │   ├── workspace.css
│   │   │   └── modals/
│   │   │       ├── connect.css
│   │   │       └── settings.css
│   │   │
│   │   └── pages/                 # Page-specific styles
│   │       └── login.css
│   │
│   └── js/                        # Frontend JavaScript
│       ├── api.js                 # Centralized API client
│       ├── console.js             # Console and logging UI
│       ├── core.js                # Shared frontend utilities
│       ├── login.js               # Login page logic
│       ├── main.js                # Dashboard initialization
│       │
│       └── components/            # Frontend components
│           ├── modals.js          # Modal dialogs and device forms
│           ├── modules.js         # Platform/module navigation
│           ├── profile.js         # Profile menu and logout
│           ├── settings.js        # Settings modal controller
│           ├── statusbar.js       # Status bar information
│           ├── utility.js         # Device list and device actions
│           ├── wallpaper.js       # Wallpaper rendering
│           │
│           └── settings/           # Settings subsystem
│               ├── settings.js     # Settings initialization
│               ├── schema.js       # Settings definitions
│               ├── storage.js      # Persistence and validation
│               │
│               └── renderers/      # Settings UI renderers
│                   ├── selector.js # Selector renderer
│                   └── slider.js   # Slider renderer
│
├── templates/                      # Global Jinja2 templates
│   ├── base.html                   # Base page layout
│   ├── index.html                  # Dashboard
│   ├── login.html                  # Login page
│   │
│   └── components/                 # Reusable HTML partials
│       ├── icons.html              # SVG icon definitions
│       ├── modals.html             # Modal markup
│       ├── console.html            # Console interface
│       ├── sidebar.html            # Sidebar navigation
│       ├── topbar.html             # Top navigation bar
│       ├── utility.html            # Device utility interface
│       └── wallpaper.html          # Wallpaper container
│
├── utils/                          # Shared utility functions
│   ├── logger.py                   # Logging and WebSocket output
│   ├── security.py                 # Password hashing (Argon2)
│   ├── session.py                  # Session token generation
│   ├── server_utils.py             # Server information and uptime
│   └── validator.py                # Input validation
│
└── instance/                       # Local runtime data (gitignored)
    └── wirelesspy.db               # SQLite database
```
</details>


## Module Architecture

WirelessPy v2.0.0 uses a modular structure to organize platform-specific functionality independently from the core application.

The existing Android module follows this structure:

```text
modules/
└── android/
    ├── module.json
    ├── api.py
    ├── services/
    ├── templates/
    └── static/
```

The module structure currently supports:

- API routes
- Services
- Templates
- Frontend assets (JavaScript and CSS)

This approach separates platform-specific functionality from shared application components.

> **Note:** The module architecture may evolve as WirelessPy introduces a dedicated plugin system in v2.1.



## Database

WirelessPy uses **SQLite** for local application data, stored in:

```text
instance/wirelesspy.db
```

The database layer handles persistent data such as registered devices. Runtime database files are excluded from version control.

```text
Frontend → API Route → Service → Database Layer → SQLite
```



## Logging

WirelessPy provides real-time logging through WebSockets, allowing users to monitor application and device operations directly from the web interface.

Example log output:

```text
[04:06:30] [ADB]    [INFO]  Found 1 connected device
[04:06:30] [ADB]    [INFO]  192.168.1.50:5555  device
[04:06:40] [ADB]    [INFO]  Sent keyevent 26
```

Current capabilities:

- Live log streaming
- Log level indicators
- Automatic scrolling
- Clearing logs




## API

WirelessPy provides a REST API for device management. The device endpoints are available under `/api/devices`:

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/devices` | List devices |
| `POST` | `/api/devices/connect` | Connect to a device |
| `POST` | `/api/devices/disconnect` | Disconnect a device |
| `POST` | `/api/devices/rename` | Rename a device |
| `POST` | `/api/devices/remove` | Remove a device |

POST requests use JSON request bodies to provide the required parameters.

> **Note:** The API may evolve in future releases as WirelessPy introduces new features and modules.

### API Documentation

FastAPI provides interactive API documentation when the server is running:

- **Swagger UI:** [http://127.0.0.1:5000/docs](http://127.0.0.1:5000/docs)
- **ReDoc:** [http://127.0.0.1:5000/redoc](http://127.0.0.1:5000/redoc)



## Configuration

WirelessPy is intended to support multiple configuration methods. Today, settings are loaded like this:

```text
server_config.json → config.py → Validate settings → Server startup
```

Future versions may provide:

- JSON configuration
- CLI configuration
- Web/GUI configuration



## Design Principles

WirelessPy follows a modular architecture built around separation of concerns. The application is organized into shared core components and platform-specific modules, with each directory responsible for a distinct part of the system.

| Directory | Responsibility |
| --- | --- |
| `core/` | Low-level system interfaces and command wrappers, such as ADB |
| `database/` | SQLite database connections and CRUD operations |
| `modules/` | Platform-specific functionality, module APIs, services, and resources |
| `routes/` | Global HTTP endpoints, authentication, module routing, and response handling |
| `services/` | Shared application logic, including authentication and device management |
| `static/` | Global frontend assets, stylesheets, JavaScript, and reusable components |
| `templates/` | Global Jinja2 templates and reusable HTML components |
| `utils/` | Shared utilities for logging, security, sessions, server information, and validation |
| `instance/` | Local runtime data, including the SQLite database |

### Architecture Principles

- **Separation of Concerns:** Each component has a clearly defined responsibility.
- **Modularity:** Platform-specific functionality is organized independently from shared application components.
- **Reusability:** Shared services, utilities, and frontend components can be used across the application.
- **Maintainability:** Organized directory structures make individual components easier to understand and modify.
- **Extensibility:** The architecture provides a foundation for introducing additional modules and future capabilities.                       



## Development Roadmap

WirelessPy follows an incremental development roadmap, expanding from its core device management foundation toward a modular platform for device control and automation.

### v2.0 — Core Foundation - Released

Establish the foundation of WirelessPy.

- FastAPI backend and REST API
- SQLite database integration
- Authentication and session management
- ADB-based Android device management
- Modular application structure
- Web-based dashboard and settings
- Real-time logging

### v2.1 — Plugin System & QoS

Improve extensibility and application usability.

- Plugin system and management
- Quality of Service (QoS) management
- API rate limiting
- Logging filters, search, and export
- Responsive UI improvements
- UI customization
- Tailscale integration
- User roles and permissions
- General quality-of-life improvements

### v2.2 — Android Control

Expand Android device management beyond basic ADB connectivity.

- Device information
- Device actions and controls
- Display management
- File management
- APK management
- Network management
- Media management
- Shell access
- Battery management

### v2.3–v2.5 — Automation Foundation

Introduce the foundation for workflow automation.

- Automation engine
- Trigger and action system
- Conditional logic and flow control
- Reusable automation components
- API and external tool integration
- Visual workflow editor

### Future Development — v3.x

Potential long-term directions include:

- Additional platform modules (Windows and Linux)
- Router management
- Advanced file management
- Cross-device automation
- Computer vision
- AI-assisted command dispatching
- Smart-home integration
- Advanced sensor and device capabilities

> **Note:** Roadmap items are planned features and are not currently available in the released version. Features and release targets may change during development.

## Development

WirelessPy is developed as a solo project and follows an ongoing development cycle.

The `main` branch contains stable releases, while the `dev` branch is used for ongoing development and upcoming features.

The `dev` branch may contain:

- Experimental features
- Breaking API changes
- Incomplete modules and functionality
- Temporary UI components
- Architectural changes
- Unfinished implementations

If you want to experiment with upcoming WirelessPy features, use the `dev` branch.

For a more stable experience, use the latest release from `main`.


## Contributing

Feedback, ideas, bug reports, and feature suggestions are always welcome.

WirelessPy is an evolving project, and contributions can help improve its functionality, performance, and overall user experience.

Before contributing, keep in mind:

- The `main` branch contains stable releases.
- The `dev` branch contains ongoing development and upcoming features.
- Breaking changes and architectural updates may occur during development.

For bug reports, feature requests, or general suggestions, please open an issue on GitHub.

Contributions, discussions, and constructive feedback are appreciated.



## License

WirelessPy is licensed under the **Apache License 2.0**. See [`LICENSE`](LICENSE) for the full text.

---



<p align="center">
  <strong>Thx for reading me :D</strong>
  <br><br>
  <strong>WirelessPy v2</strong>
  <br>
  <sub>Connect • Control • Automate</sub>
</p>