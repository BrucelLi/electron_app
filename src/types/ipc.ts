export const IPC_CHANNELS = {
  dialogOpenFile: 'dialog:openFile',
  fileSelected: 'file:selected',
} as const;

export type OpenFileResult = string | null;

export type FileSelectedHandler = (filePath: string) => void;

export interface ElectronAPI {
  openFile: () => Promise<OpenFileResult>;
  onFileSelected: (callback: FileSelectedHandler) => () => void;
}
