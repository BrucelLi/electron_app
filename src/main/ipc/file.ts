import { dialog, ipcMain, type BaseWindow } from 'electron';
import { IPC_CHANNELS, type OpenFileResult } from '@/types/ipc';

export const openFile = async (browserWindow?: BaseWindow): Promise<OpenFileResult> => {
  const { canceled, filePaths } = browserWindow
    ? await dialog.showOpenDialog(browserWindow, {
        properties: ['openFile'],
      })
    : await dialog.showOpenDialog({
        properties: ['openFile'],
      });

  if (canceled) {
    return null;
  }

  return filePaths[0] ?? null;
};

export const registerFileIpcHandlers = () => {
  ipcMain.removeHandler(IPC_CHANNELS.dialogOpenFile);
  ipcMain.handle(IPC_CHANNELS.dialogOpenFile, () => openFile());
};
