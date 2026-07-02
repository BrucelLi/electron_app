// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts
import { contextBridge, ipcRenderer } from 'electron';
import { IPC_CHANNELS, type ElectronAPI, type OpenFileResult } from '@/types/ipc';

const electronAPI: ElectronAPI = {
  openFile: () => ipcRenderer.invoke(IPC_CHANNELS.dialogOpenFile) as Promise<OpenFileResult>,
  onFileSelected: (callback: (filePath: string) => void) => {
    const listener = (_event: Electron.IpcRendererEvent, filePath: string) => callback(filePath);

    ipcRenderer.on(IPC_CHANNELS.fileSelected, listener);

    return () => {
      ipcRenderer.off(IPC_CHANNELS.fileSelected, listener);
    };
  },
};

contextBridge.exposeInMainWorld('electronAPI', electronAPI);
