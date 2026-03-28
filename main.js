const { app, BrowserWindow } = require('electron')

function createWindow () {
  const win = new BrowserWindow({
    width: 400,
    height: 400,
    transparent: true, // 背景透明
    frame: false,      // 无边框
    alwaysOnTop: false, 
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  })

  // 这里会去读取您的时钟网页
  win.loadFile('clock.html')
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})