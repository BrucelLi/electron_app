import { BrowserWindow, type MenuItemConstructorOptions } from 'electron';
import { sendSelectedFile } from '@/main/menu/file/actions';

export const createFileMenu = (isMac: boolean): MenuItemConstructorOptions => ({
  label: '文件',
  submenu: [
    {
      label: '打开文件...',
      accelerator: 'CmdOrCtrl+O',
      click: async (_menuItem, browserWindow) => {
        await sendSelectedFile(browserWindow ?? BrowserWindow.getFocusedWindow() ?? undefined);
      },
    },
    { type: 'separator' },
    isMac ? { role: 'close' } : { role: 'quit' },
  ],
});
