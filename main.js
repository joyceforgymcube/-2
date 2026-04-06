const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: '練一下健身房管理系統',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    },
    show: false
  })

  win.loadFile('練一下健身房管理系統.html')

  win.once('ready-to-show', () => {
    win.show()
  })

  // 移除選單列
  win.setMenuBarVisibility(false)
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
