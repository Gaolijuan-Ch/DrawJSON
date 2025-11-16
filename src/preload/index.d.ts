import { ElectronAPI } from '@electron-toolkit/preload'
//类型声明和 API 暴露的关键配置
declare global {
  interface Window {
    electron: ElectronAPI
    api: unknown
  }
}
