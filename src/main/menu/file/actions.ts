import { BrowserWindow, type BaseWindow } from 'electron';
import { openFile } from '@/main/ipc';
import { IPC_CHANNELS } from '@/types/ipc';

export const sendSelectedFile = async (browserWindow?: BaseWindow) => {
  const targetWindow = BrowserWindow.getFocusedWindow();
  const selectedPath = await openFile(browserWindow);

  if (selectedPath && targetWindow) {
    targetWindow.webContents.send(IPC_CHANNELS.fileSelected, selectedPath);
  }
};
