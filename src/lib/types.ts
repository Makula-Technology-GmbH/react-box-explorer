import type { BoxClient } from './api/boxClient';
import type { DeepPartial, Translations } from './i18n/types';

/** A root folder entry with its own Box access token */
export interface FolderConfig {
  folderId: string;
  token: string;
  label?: string;
  canUpload?: boolean;
  canCreateFolder?: boolean;
  canPreview?: boolean;
  canDownload?: boolean;
  canRename?: boolean;
  canDelete?: boolean;
}

/** Resolved permissions for an item based on its parent folder config */
export interface ItemPermissions {
  canUpload: boolean;
  canCreateFolder: boolean;
  canPreview: boolean;
  canDownload: boolean;
  canRename: boolean;
  canDelete: boolean;
}

/** An item in the current folder view */
export interface BoxNode {
  id: string;
  name: string;
  type: 'file' | 'folder' | 'web_link';
  size?: number;
  modifiedAt?: string;
  modifiedBy?: string;
  extension?: string;
}

/** A breadcrumb entry for folder navigation */
export interface BreadcrumbEntry {
  id: string;
  name: string;
}

/** Navigation state for the explorer */
export interface NavigationState {
  /** Which root folder config we're inside */
  rootConfig: FolderConfig;
  /** Current folder ID being viewed */
  currentFolderId: string;
  /** Breadcrumb trail from root to current */
  breadcrumbs: BreadcrumbEntry[];
}

/** Props for the main exported component */
export interface BoxExplorerProps {
  folders: FolderConfig[];
  /**
   * Base URL for all Box API calls.
   * Defaults to `https://api.box.com/2.0`.
   */
  baseUrl?: string;
  /**
   * Base URL for file uploads. Defaults to `https://upload.box.com/api/2.0`
   * when `baseUrl` is left at its default, otherwise defaults to `baseUrl`.
   */
  uploadBaseUrl?: string;
  /** Display name for the root breadcrumb (defaults to the localized "All Files") */
  entityName?: string;
  /** If true, the file preview modal fills the entire viewport */
  fullScreenPreview?: boolean;
  /** If false, hides the grid view toggle (default: true) */
  allowGridView?: boolean;
  /** If true, use Box's native uploader instead of built-in file/folder upload */
  useBoxUploader?: boolean;
  height?: number | string;
  onError?: (error: Error) => void;
  onFilePreview?: (fileId: string, token: string) => void;
  onActionComplete?: (action: 'rename' | 'delete' | 'upload', item: BoxNode) => void;
  readOnly?: boolean;
  /**
   * UI language as a BCP 47 tag ("ja", "ja-JP", "de-DE", …). Matched by its
   * language subtag against the built-in dictionaries (en, de, es, it, nl, ja);
   * unsupported languages fall back to English. Also used for date and number
   * formatting. When omitted, strings are English and dates/numbers use the
   * runtime's default locale (pre-2.4 behaviour).
   */
  locale?: string;
  /** Override any built-in string (deep-merged over the dictionary for `locale`). */
  translations?: DeepPartial<Translations>;
  className?: string;
  style?: React.CSSProperties;
}

/** Box API response types */
export interface BoxItem {
  id: string;
  type: 'file' | 'folder' | 'web_link';
  name: string;
  size?: number;
  modified_at?: string;
  modified_by?: { name: string; login: string };
  extension?: string;
}

export interface BoxFolderItemsResponse {
  total_count: number;
  entries: BoxItem[];
  offset: number;
  limit: number;
}

export interface BoxFolder {
  id: string;
  type: 'folder';
  name: string;
  path_collection?: {
    total_count: number;
    entries: Array<{ id: string; name: string }>;
  };
}

/** Internal context shape */
export interface BoxExplorerContextValue {
  /** All root folder configs */
  folders: FolderConfig[];
  /** Resolved base URL for Box API calls */
  baseUrl: string;
  /** Resolved base URL for uploads */
  uploadBaseUrl: string;
  /** Box API client bound to the resolved base URLs */
  client: BoxClient;
  /** Current navigation state (null = showing root selector) */
  navigation: NavigationState | null;
  /** Items in the current folder view */
  items: BoxNode[];
  /** Loading state */
  isLoading: boolean;
  /** Error */
  error: Error | null;
  /** Navigate into a folder */
  openFolder: (folderId: string, folderName: string) => void;
  /** Navigate to a breadcrumb */
  navigateTo: (breadcrumbIndex: number) => void;
  /** Go back to root folder list */
  goHome: () => void;
  /** Enter a root folder */
  enterRoot: (config: FolderConfig) => void;
  /** Get current access token */
  getToken: () => string | null;
  /** Get access token for a specific item */
  getTokenForItem: (itemId: string) => string | null;
  /** Get permissions for a specific item based on its parent folder config */
  getPermissionsForItem: (itemId: string) => ItemPermissions;
  /** Whether upload is allowed in the current view */
  canUpload: boolean;
  /** Whether creating folders is allowed in the current view */
  canCreateFolder: boolean;
  /** Whether grid view is allowed */
  allowGridView: boolean;
  /** Current view mode */
  viewMode: 'list' | 'grid';
  /** Set the view mode */
  setViewMode: (mode: 'list' | 'grid') => void;
  /** Use Box's native uploader */
  useBoxUploader: boolean;
  /** Rename an item */
  renameItem: (item: BoxNode, newName: string) => Promise<void>;
  /** Delete an item */
  deleteItem: (item: BoxNode) => Promise<void>;
  /** Upload files to current folder. Continues past individual failures and reports them via onFileError. */
  uploadFiles: (
    files: File[],
    onProgress?: (fileIndex: number, progress: number) => void,
    onFileError?: (fileIndex: number, error: Error) => void,
  ) => Promise<void>;
  /** Upload folders to current folder. Continues past individual failures and reports them via onFileError. */
  uploadFolders: (
    files: File[],
    onProgress?: (fileIndex: number, progress: number) => void,
    onFileError?: (fileIndex: number, error: Error) => void,
  ) => Promise<void>;
  /** Create a new folder in current folder */
  createFolder: (name: string) => Promise<void>;
  /** Preview a file */
  previewFile: (file: BoxNode) => void;
  /** Currently previewing file */
  previewingFile: BoxNode | null;
  /** Close preview */
  closePreview: () => void;
  /** Display name for the root breadcrumb */
  entityName: string;
  /** If true, the file preview modal fills the entire viewport */
  fullScreenPreview: boolean;
  /** Read only mode */
  readOnly: boolean;
  /** Refresh current folder */
  refresh: () => void;
}
