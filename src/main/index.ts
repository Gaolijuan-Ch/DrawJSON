import { app, shell, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path' //路径处理模块
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
//创建窗口
function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'), //指定预加载路径
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })
  //窗口打开链接的处理方式
  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url) //在默认浏览器中打开链接
    return { action: 'deny' } //  阻止z在应用内打开链接
  })

  // 基于electron-vite的热重载配置
  // 开发环境加载远程URL，生产环境加载本地HTML文件
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

//当Electron初始化完成并准备好创建浏览器窗口时调用
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId('com.electron')

  //开发者工具
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  //IPC测试
  ipcMain.on('ping', () => console.log('pong'))
  // 创建主窗口
  createWindow()
  //应用激活事件（macOS特有）
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})
//关闭时触发
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

//也可以将代码拆分到单独的文件中，然后在这里导入
