# The Portal

The Portal is a web-based launcher inspired by operating system home screens like macOS. It allows users to organize and access their favorite websites in a visual, app-like interface.

## Features

* Add websites as apps using name, URL, and icon
* Display apps as tiles on the home screen
* Open apps in a new tab with a single click
* Fixed dock at the bottom for quick access
* App drawer (menu) overlay
* Clean and modern UI with a customizable layout

## How it Works

The application is built using React.
User-added apps are stored in the app state and rendered dynamically using components.

* `App.jsx` manages all state (apps, overlays, UI control)
* `AddApp.jsx` handles user input for adding apps
* `AppTile.jsx` displays each app
* Overlay system is used for popups (Add App, App Drawer)

## Usage

1. Click **Add App**
2. Enter:

   * App name
   * Website URL
   * Icon (optional)
3. The app appears on the home screen
4. Click the app to open it in a new tab

## Tech Stack

* React (functional components + hooks)
* CSS for styling
* Vite for development

## Future Improvements

* Drag and drop apps
* Folder support
* Dock pinning system
* Dark/light mode toggle
* Local storage persistence
* AppStore: Where Websites will be already added, which the user can simply add to their Portal
* Widget Support
* Bookmarks Library: A visual Library to organise Bookmarks
* A Chrome Extension, that lets Users add Websites on the Go.
* 

## Author

Akash
