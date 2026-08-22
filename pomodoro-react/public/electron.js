// electron.js
const { app, BrowserWindow } = require('electron');
const {ipcMain} = require('electron');
const path = require('path');

function createWindow() {
    let mainWindow = new BrowserWindow({
        width: 400,
        height: 400,
        frame: false,
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false, //disables Node.js in the renderer
        },
        icon: path.join(__dirname, '../src/assets/icon.ico'),
    });

    const startURL = `file://${path.join(__dirname, '../build/index.html')}`;

    mainWindow.loadURL(startURL);

    mainWindow.on('closed', () => (mainWindow = null));

    // listen for close app event
    ipcMain.on('close-app', () => {
        app.quit();
    })
}

app.on('ready', createWindow);

