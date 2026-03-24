const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  minimize: () => ipcRenderer.send("window:minimize"),
  maximize: () => ipcRenderer.send("window:maximize"),
  close: () => ipcRenderer.send("window:close"),
  isMaximized: () => ipcRenderer.invoke("window:isMaximized"),

  onMaximized: (callback) => {
    const listener = () => callback();

    ipcRenderer.on("window:maximized", listener);

    return () => {
      ipcRenderer.removeListener("window:maximized", listener);
    };
  },

  onUnmaximized: (callback) => {
    const listener = () => callback();

    ipcRenderer.on("window:unmaximized", listener);

    return () => {
      ipcRenderer.removeListener("window:unmaximized", listener);
    };
  },
});