// MAIN PROCESS: the "manager" of the app.
// This file starts the app and creates its windows.
// (The HTML/CSS/JS inside the window is the "storefront"; this file runs the "store".)

// console.log("teste")

// Import the tools we need from Electron:
// - app: controls the life of the app (start, quit)
// - BrowserWindow: creates windows
// - Menu: controls the top menu bar (File, Edit, View...)
// - Tray: puts an icon in the system tray (near the clock)
const { app, BrowserWindow, Menu, Tray } = require('electron')

// Remove the default menu from all windows
Menu.setApplicationMenu(null)


// Main window
const createWindow = () => {
  // Create a new window and set its size
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    minWidth: 400,  // the window can't be made smaller than this
    minHeight: 300
  })

  // Load the HTML file that will be shown inside the window
  win.loadFile('./src/views/index.html')

  // Add the app icon to the system tray
  // NOTE: "tray" has no const/let, so it becomes a global variable
  tray = new Tray('./src/public/img/AstroChocado.png')
}



// Test window
// A second window, used only for tests.
// It is not opened right now (see the commented line inside whenReady below).
const aboutWindow = () => {
  const about = new BrowserWindow({
    width: 200,
    height: 400,
    icon: './src/public/img/AstroPensativo2.png', // image used as the window icon
    autoHideMenuBar: true,  // hides the menu bar
    resizable: false        // the user can't resize this window
  })

  about.loadFile('./src/views/teste.html')
}


// Wait until Electron is fully ready, then open the main window.
// This runs when you type "npm start".
app.whenReady().then(() => {
  createWindow()
  //aboutWindow()  // (disabled) uncomment to also open the test window
})