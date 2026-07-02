import { Menu, type MenuItemConstructorOptions } from 'electron';
import { createFileMenu } from '@/main/menu/file';

export const configureApplicationMenu = () => {
  const isMac = process.platform === 'darwin';
  const template: MenuItemConstructorOptions[] = [
    ...(isMac ? [{ role: 'appMenu' } as MenuItemConstructorOptions] : []),
    createFileMenu(isMac),
    { role: 'editMenu' },
    { role: 'viewMenu' },
    { role: 'windowMenu' },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
};
