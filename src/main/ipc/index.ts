import { registerFileIpcHandlers } from '@/main/ipc/file';

export { openFile } from '@/main/ipc/file';

export const registerIpcHandlers = () => {
  registerFileIpcHandlers();
};
