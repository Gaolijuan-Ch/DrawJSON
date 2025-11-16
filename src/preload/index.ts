import { contextBridge } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'
//添加自定义方法
const api = {}
//判断是否启用了上下文隔离（context isolation）  Electron 的安全机制，默认开启，隔离渲染进程与 Node.js 环境
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
