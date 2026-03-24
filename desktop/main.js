const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

let win = null;

function createWindow() {
  const mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    frame: false,
    titleBarStyle: "hidden",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  win = mainWindow;

  mainWindow.loadURL("http://localhost:3000");

  mainWindow.on("maximize", () => {
    mainWindow.webContents.send("window:maximized");
  });

  mainWindow.on("unmaximize", () => {
    mainWindow.webContents.send("window:unmaximized");
  });

  mainWindow.on("closed", () => {
    if (win === mainWindow) {
      win = null;
    }
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

ipcMain.on("window:minimize", () => {
  win?.minimize();
});

ipcMain.on("window:maximize", () => {
  if (!win) return;

  if (win.isMaximized()) {
    win.unmaximize();
  } else {
    win.maximize();
  }
});

ipcMain.on("window:close", () => {
  win?.close();
});

ipcMain.handle("window:isMaximized", () => {
  return win?.isMaximized() ?? false;
});