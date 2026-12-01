/**
 * A string that varies with a count. `one` is used when the locale's plural
 * rules select "one" for the count (e.g. exactly 1 in English), `other`
 * otherwise. Both forms may use the `{count}` placeholder.
 */
export interface PluralForms {
  one: string;
  other: string;
}

/**
 * Every user-facing string rendered by `<BoxExplorer />`.
 *
 * Strings may contain `{placeholder}` tokens that are replaced at render time
 * (e.g. `{name}`, `{count}`). Keep the placeholders when overriding a string.
 */
export interface Translations {
  common: {
    /** Generic cancel button */
    cancel: string;
    /** Default label of the confirm button in confirmation dialogs */
    confirm: string;
    /** Label shown on a dialog's confirm button while the action runs */
    pleaseWait: string;
  };
  breadcrumbs: {
    /** Root breadcrumb label when `entityName` is not provided */
    root: string;
  };
  toolbar: {
    newFolder: string;
    upload: string;
    uploading: string;
    refresh: string;
    /** Tooltip of the list view toggle */
    listView: string;
    /** Tooltip of the grid view toggle */
    gridView: string;
  };
  newFolder: {
    title: string;
    placeholder: string;
    create: string;
    creating: string;
  };
  fileList: {
    loading: string;
    empty: string;
    /** Selection bar text. Placeholder: `{count}` */
    selectedCount: PluralForms;
    deleteSelected: string;
    clearSelection: string;
    /** Tooltip of the clear selection button */
    clearSelectionTitle: string;
    selectAll: string;
    deselectAll: string;
    /** Tooltip / accessible label of the "⋮" actions button */
    actions: string;
    /** Accessible label of an item's selection checkbox. Placeholder: `{name}` */
    selectItem: string;
    columns: {
      name: string;
      modified: string;
      size: string;
    };
  };
  contextMenu: {
    preview: string;
    download: string;
    rename: string;
    delete: string;
  };
  deleteDialog: {
    fileTitle: string;
    folderTitle: string;
    /** Placeholder: `{name}` */
    fileMessage: string;
    /** Placeholder: `{name}` */
    folderMessage: string;
    confirm: string;
    batchTitle: string;
    /** Placeholder: `{count}` */
    batchMessage: PluralForms;
    batchConfirm: string;
  };
  renameDialog: {
    fileTitle: string;
    folderTitle: string;
    placeholder: string;
    submit: string;
    submitting: string;
  };
  uploadDialog: {
    title: string;
    close: string;
    scanning: string;
    /** Placeholder: `{count}` (already locale-formatted) */
    filesFound: PluralForms;
    dropHere: string;
    /** Text before the "browse" link, including any trailing space */
    browsePrefix: string;
    browseLink: string;
    /** Text before the "folders" link, including any trailing space */
    foldersPrefix: string;
    foldersLink: string;
    /** Text after the "folders" link */
    foldersSuffix: string;
    /** Placeholder: `{count}` */
    selected: string;
    /** Accessible label of the "×" button that removes a selected file. Placeholder: `{name}` */
    removeFile: string;
    /** Placeholders: `{completed}`, `{total}` */
    uploadingProgress: string;
    /** Placeholders: `{completed}`, `{total}` */
    finishedProgress: string;
    /** Placeholder: `{count}` */
    failedCount: string;
    retry: string;
    /** Placeholder: `{error}` */
    retryWithError: string;
    clear: string;
    cancel: string;
    upload: string;
    done: string;
  };
  uploadErrors: {
    /** Network error during upload */
    failed: string;
    /** Upload aborted */
    cancelled: string;
    /** Non-2xx upload response. Placeholders: `{status}`, `{details}` */
    httpError: string;
  };
  preview: {
    download: string;
    close: string;
    loading: string;
    error: string;
  };
  format: {
    /** Shown when a date or size is unknown / not applicable */
    empty: string;
    /** Placeholder: `{size}` (locale-formatted number) */
    bytes: string;
    kilobytes: string;
    megabytes: string;
    gigabytes: string;
  };
}

/** Recursively makes every property optional — used for `translations` overrides. */
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};
