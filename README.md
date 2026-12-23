# Astro To-Do List

A simple desktop to-do list app built with **Electron**. Add tasks, delete them, and they stay saved even after you close the app.

## Features

- Add a task with the **+** button or by pressing **Enter**
- Delete a task with the trash icon
- Tasks are saved automatically (using `localStorage`) and come back when you reopen the app
- Dark theme with smooth hover animations
- System tray icon
- Responsive layout that adapts to small windows

## Built with

- [Electron](https://www.electronjs.org/)
- HTML, CSS and JavaScript
- [Font Awesome](https://fontawesome.com/) (icons)
- Node.js

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) installed on your computer

### Installation

```bash
git clone https://github.com/DevAstro13/to-do-electron.git
cd to-do-electron
npm install
npm start
```

## Project structure

```
├── main.js                  # Main process: starts the app and creates the window
├── package.json             # Project info and scripts
└── src
    ├── views
    │   └── index.html       # The screen the user sees
    └── public
        ├── css
        │   └── style.css    # Styles
        ├── js
        │   └── app.js       # To-do list logic
        └── img              # App icons
```

## How it works

- `main.js` is the **main process**. It opens the window and loads `index.html`.
- `app.js` runs **inside the window**. It keeps the tasks in an array, redraws the list on the screen and saves it in `localStorage`.

## What I learned

I built this project on my own by reading the official Electron documentation. I practiced:

- Creating windows and a tray icon with Electron
- Handling events and the DOM with JavaScript
- Saving and loading data with `localStorage` and JSON

## License

MIT

## Author

Made by [DevAstro13](https://github.com/DevAstro13)