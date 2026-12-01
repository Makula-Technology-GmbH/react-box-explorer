import { createContext, useContext, useMemo, useState } from 'react';
import type { BoxExplorerContextValue, BoxExplorerProps, BoxNode } from './types';
import { useExplorer } from './hooks/useExplorer';
import { useI18n } from './i18n/I18nContext';

const BoxExplorerContext = createContext<BoxExplorerContextValue | null>(null);

export function useBoxExplorer() {
  const ctx = useContext(BoxExplorerContext);
  if (!ctx) {
    throw new Error('useBoxExplorer must be used within BoxExplorerProvider');
  }
  return ctx;
}

interface ProviderProps extends Pick<
  BoxExplorerProps,
  'folders' | 'baseUrl' | 'uploadBaseUrl' | 'onError' | 'onActionComplete' | 'readOnly' | 'entityName' | 'fullScreenPreview' | 'allowGridView' | 'useBoxUploader'
> {
  children: React.ReactNode;
}

export function BoxExplorerProvider({
  folders,
  baseUrl,
  uploadBaseUrl,
  onError,
  onActionComplete,
  entityName: entityNameProp,
  fullScreenPreview = false,
  allowGridView = true,
  useBoxUploader = false,
  readOnly = false,
  children,
}: ProviderProps) {
  const { t } = useI18n();
  const entityName = entityNameProp ?? t.breadcrumbs.root;
  const explorer = useExplorer(folders, onError, { baseUrl, uploadBaseUrl });
  const [previewingFile, setPreviewingFile] = useState<BoxNode | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  const renameItem = async (item: BoxNode, newName: string) => {
    await explorer.renameItem(item, newName);
    onActionComplete?.('rename', { ...item, name: newName });
  };

  const deleteItem = async (item: BoxNode) => {
    await explorer.deleteItem(item);
    onActionComplete?.('delete', item);
  };

  const uploadFiles = async (
    files: File[],
    onProgress?: (fileIndex: number, progress: number) => void,
    onFileError?: (fileIndex: number, error: Error) => void,
  ) => {
    const failedIndexes = new Set<number>();
    await explorer.uploadFiles(files, onProgress, (idx, err) => {
      failedIndexes.add(idx);
      onFileError?.(idx, err);
    });
    files.forEach((file, idx) => {
      if (failedIndexes.has(idx)) return;
      onActionComplete?.('upload', { id: '', name: file.name, type: 'file' });
    });
  };

  const uploadFolders = async (
    files: File[],
    onProgress?: (fileIndex: number, progress: number) => void,
    onFileError?: (fileIndex: number, error: Error) => void,
  ) => {
    const failedIndexes = new Set<number>();
    await explorer.uploadFolders(files, onProgress, (idx, err) => {
      failedIndexes.add(idx);
      onFileError?.(idx, err);
    });
    const folderNames = new Set<string>();
    files.forEach((file, idx) => {
      if (failedIndexes.has(idx)) return;
      const webkitPath = (file as any).webkitRelativePath || '';
      const folderName = webkitPath.split('/')[0];
      if (folderName) folderNames.add(folderName);
    });
    for (const folderName of folderNames) {
      onActionComplete?.('upload', { id: '', name: folderName, type: 'folder' });
    }
  };

  const createFolder = async (name: string) => {
    await explorer.createFolder(name);
  };

  const value = useMemo<BoxExplorerContextValue>(
    () => ({
      folders,
      baseUrl: explorer.boxClient.baseUrl,
      uploadBaseUrl: explorer.boxClient.uploadBaseUrl,
      client: explorer.boxClient,
      navigation: explorer.navigation,
      items: explorer.items,
      isLoading: explorer.isLoading,
      error: explorer.error,
      openFolder: explorer.openFolder,
      navigateTo: explorer.navigateTo,
      goHome: explorer.goHome,
      enterRoot: explorer.enterRoot,
      getToken: explorer.getToken,
      getTokenForItem: explorer.getTokenForItem,
      getPermissionsForItem: explorer.getPermissionsForItem,
      canUpload: explorer.navigation
        ? explorer.getPermissionsForItem(explorer.navigation.currentFolderId).canUpload
        : folders.some((f) => f.canUpload !== false),
      canCreateFolder: explorer.navigation
        ? explorer.getPermissionsForItem(explorer.navigation.currentFolderId).canCreateFolder
        : folders.some((f) => f.canCreateFolder !== false),
      renameItem,
      deleteItem,
      uploadFiles,
      uploadFolders,
      createFolder,
      previewFile: (file: BoxNode) => setPreviewingFile(file),
      previewingFile,
      closePreview: () => setPreviewingFile(null),
      entityName,
      fullScreenPreview,
      allowGridView,
      useBoxUploader,
      viewMode,
      setViewMode,
      readOnly,
      refresh: explorer.refresh,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      folders,
      explorer.boxClient,
      explorer.navigation,
      explorer.items,
      explorer.isLoading,
      explorer.error,
      previewingFile,
      entityName,
      fullScreenPreview,
      allowGridView,
      useBoxUploader,
      viewMode,
      readOnly,
    ],
  );

  return (
    <BoxExplorerContext.Provider value={value}>
      {children}
    </BoxExplorerContext.Provider>
  );
}
