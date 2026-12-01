import type { Translations } from '../types';

/** German (Deutsch) */
export const de: Translations = {
  common: {
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    pleaseWait: 'Bitte warten...',
  },
  breadcrumbs: {
    root: 'Alle Dateien',
  },
  toolbar: {
    newFolder: 'Neuer Ordner',
    upload: 'Hochladen',
    uploading: 'Wird hochgeladen...',
    refresh: 'Aktualisieren',
    listView: 'Listenansicht',
    gridView: 'Rasteransicht',
  },
  newFolder: {
    title: 'Neuer Ordner',
    placeholder: 'Ordnername',
    create: 'Erstellen',
    creating: 'Wird erstellt...',
  },
  fileList: {
    loading: 'Wird geladen...',
    empty: 'Dieser Ordner ist leer',
    selectedCount: {
      one: '{count} Element ausgewählt',
      other: '{count} Elemente ausgewählt',
    },
    deleteSelected: 'Löschen',
    clearSelection: 'Aufheben',
    clearSelectionTitle: 'Auswahl aufheben',
    selectAll: 'Alle auswählen',
    deselectAll: 'Alle abwählen',
    actions: 'Aktionen',
    selectItem: '{name} auswählen',
    columns: {
      name: 'Name',
      modified: 'Geändert',
      size: 'Größe',
    },
  },
  contextMenu: {
    preview: 'Vorschau',
    download: 'Herunterladen',
    rename: 'Umbenennen',
    delete: 'Löschen',
  },
  deleteDialog: {
    fileTitle: 'Datei löschen',
    folderTitle: 'Ordner löschen',
    fileMessage:
      'Möchten Sie „{name}“ wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.',
    folderMessage:
      'Möchten Sie „{name}“ wirklich löschen? Alle Inhalte dieses Ordners werden ebenfalls gelöscht.',
    confirm: 'Löschen',
    batchTitle: 'Mehrere Elemente löschen',
    batchMessage: {
      one: 'Möchten Sie {count} Element wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.',
      other:
        'Möchten Sie {count} Elemente wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.',
    },
    batchConfirm: 'Alle löschen',
  },
  renameDialog: {
    fileTitle: 'Datei umbenennen',
    folderTitle: 'Ordner umbenennen',
    placeholder: 'Neuen Namen eingeben',
    submit: 'Umbenennen',
    submitting: 'Wird umbenannt...',
  },
  uploadDialog: {
    title: 'Dateien & Ordner hochladen',
    close: 'Schließen',
    scanning: 'Dateien werden gescannt...',
    filesFound: {
      one: '{count} Datei gefunden',
      other: '{count} Dateien gefunden',
    },
    dropHere: 'Dateien oder Ordner hierher ziehen und ablegen',
    browsePrefix: 'oder ',
    browseLink: 'hier klicken, um zu durchsuchen',
    foldersPrefix: '(Dateien & ',
    foldersLink: 'Ordner',
    foldersSuffix: ')',
    selected: 'Ausgewählt ({count})',
    removeFile: '{name} entfernen',
    uploadingProgress: 'Wird hochgeladen ({completed}/{total})',
    finishedProgress: 'Hochladen abgeschlossen ({completed}/{total})',
    failedCount: '— {count} fehlgeschlagen',
    retry: 'Erneut versuchen',
    retryWithError: 'Erneut versuchen — {error}',
    clear: 'Leeren',
    cancel: 'Abbrechen',
    upload: 'Hochladen',
    done: 'Fertig',
  },
  uploadErrors: {
    failed: 'Hochladen fehlgeschlagen',
    cancelled: 'Hochladen abgebrochen',
    httpError: 'Box-Upload-Fehler {status}: {details}',
  },
  preview: {
    download: 'Herunterladen',
    close: 'Schließen',
    loading: 'Vorschau wird geladen...',
    error:
      'Die Vorschau konnte nicht geladen werden. Bitte prüfen Sie, ob das Zugriffstoken über Vorschauberechtigungen verfügt.',
  },
  format: {
    empty: '--',
    bytes: '{size} B',
    kilobytes: '{size} KB',
    megabytes: '{size} MB',
    gigabytes: '{size} GB',
  },
};
