import type { Translations } from '../types';

/** Dutch (Nederlands) */
export const nl: Translations = {
  common: {
    cancel: 'Annuleren',
    confirm: 'Bevestigen',
    pleaseWait: 'Even geduld...',
  },
  breadcrumbs: {
    root: 'Alle bestanden',
  },
  toolbar: {
    newFolder: 'Nieuwe map',
    upload: 'Uploaden',
    uploading: 'Bezig met uploaden...',
    refresh: 'Vernieuwen',
    listView: 'Lijstweergave',
    gridView: 'Rasterweergave',
  },
  newFolder: {
    title: 'Nieuwe map',
    placeholder: 'Mapnaam',
    create: 'Aanmaken',
    creating: 'Bezig met aanmaken...',
  },
  fileList: {
    loading: 'Laden...',
    empty: 'Deze map is leeg',
    selectedCount: {
      one: '{count} item geselecteerd',
      other: '{count} items geselecteerd',
    },
    deleteSelected: 'Verwijderen',
    clearSelection: 'Wissen',
    clearSelectionTitle: 'Selectie wissen',
    selectAll: 'Alles selecteren',
    deselectAll: 'Alles deselecteren',
    actions: 'Acties',
    selectItem: '{name} selecteren',
    columns: {
      name: 'Naam',
      modified: 'Gewijzigd',
      size: 'Grootte',
    },
  },
  contextMenu: {
    preview: 'Voorbeeld',
    download: 'Downloaden',
    rename: 'Naam wijzigen',
    delete: 'Verwijderen',
  },
  deleteDialog: {
    fileTitle: 'Bestand verwijderen',
    folderTitle: 'Map verwijderen',
    fileMessage:
      'Weet u zeker dat u "{name}" wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt.',
    folderMessage:
      'Weet u zeker dat u "{name}" wilt verwijderen? Alle inhoud van deze map wordt ook verwijderd.',
    confirm: 'Verwijderen',
    batchTitle: 'Meerdere items verwijderen',
    batchMessage: {
      one: 'Weet u zeker dat u {count} item wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt.',
      other:
        'Weet u zeker dat u {count} items wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt.',
    },
    batchConfirm: 'Alles verwijderen',
  },
  renameDialog: {
    fileTitle: 'Naam van bestand wijzigen',
    folderTitle: 'Naam van map wijzigen',
    placeholder: 'Voer een nieuwe naam in',
    submit: 'Naam wijzigen',
    submitting: 'Naam wordt gewijzigd...',
  },
  uploadDialog: {
    title: 'Bestanden en mappen uploaden',
    close: 'Sluiten',
    scanning: 'Bestanden scannen...',
    filesFound: {
      one: '{count} bestand gevonden',
      other: '{count} bestanden gevonden',
    },
    dropHere: 'Sleep bestanden of mappen hierheen',
    browsePrefix: 'of ',
    browseLink: 'klik hier om te bladeren',
    foldersPrefix: '(bestanden en ',
    foldersLink: 'mappen',
    foldersSuffix: ')',
    selected: 'Geselecteerd ({count})',
    removeFile: '{name} verwijderen',
    uploadingProgress: 'Bezig met uploaden ({completed}/{total})',
    finishedProgress: 'Uploaden voltooid ({completed}/{total})',
    failedCount: '— {count} mislukt',
    retry: 'Opnieuw proberen',
    retryWithError: 'Opnieuw proberen — {error}',
    clear: 'Wissen',
    cancel: 'Annuleren',
    upload: 'Uploaden',
    done: 'Gereed',
  },
  uploadErrors: {
    failed: 'Uploaden mislukt',
    cancelled: 'Uploaden geannuleerd',
    httpError: 'Box-uploadfout {status}: {details}',
  },
  preview: {
    download: 'Downloaden',
    close: 'Sluiten',
    loading: 'Voorbeeld laden...',
    error:
      'Kan het voorbeeld niet laden. Controleer of het toegangstoken rechten heeft om voorbeelden te bekijken.',
  },
  format: {
    empty: '--',
    bytes: '{size} B',
    kilobytes: '{size} KB',
    megabytes: '{size} MB',
    gigabytes: '{size} GB',
  },
};
