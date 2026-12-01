import type { Translations } from '../types';

/** Italian (Italiano) */
export const it: Translations = {
  common: {
    cancel: 'Annulla',
    confirm: 'Conferma',
    pleaseWait: 'Attendere...',
  },
  breadcrumbs: {
    root: 'Tutti i file',
  },
  toolbar: {
    newFolder: 'Nuova cartella',
    upload: 'Carica',
    uploading: 'Caricamento in corso...',
    refresh: 'Aggiorna',
    listView: 'Visualizzazione elenco',
    gridView: 'Visualizzazione griglia',
  },
  newFolder: {
    title: 'Nuova cartella',
    placeholder: 'Nome cartella',
    create: 'Crea',
    creating: 'Creazione in corso...',
  },
  fileList: {
    loading: 'Caricamento...',
    empty: 'Questa cartella è vuota',
    selectedCount: {
      one: '{count} elemento selezionato',
      other: '{count} elementi selezionati',
    },
    deleteSelected: 'Elimina',
    clearSelection: 'Cancella',
    clearSelectionTitle: 'Cancella selezione',
    selectAll: 'Seleziona tutto',
    deselectAll: 'Deseleziona tutto',
    actions: 'Azioni',
    selectItem: 'Seleziona {name}',
    columns: {
      name: 'Nome',
      modified: 'Modificato',
      size: 'Dimensione',
    },
  },
  contextMenu: {
    preview: 'Anteprima',
    download: 'Scarica',
    rename: 'Rinomina',
    delete: 'Elimina',
  },
  deleteDialog: {
    fileTitle: 'Elimina file',
    folderTitle: 'Elimina cartella',
    fileMessage: 'Eliminare «{name}»? Questa operazione non può essere annullata.',
    folderMessage:
      'Eliminare «{name}»? Verrà eliminato anche tutto il contenuto di questa cartella.',
    confirm: 'Elimina',
    batchTitle: 'Elimina più elementi',
    batchMessage: {
      one: 'Eliminare {count} elemento? Questa operazione non può essere annullata.',
      other: 'Eliminare {count} elementi? Questa operazione non può essere annullata.',
    },
    batchConfirm: 'Elimina tutto',
  },
  renameDialog: {
    fileTitle: 'Rinomina file',
    folderTitle: 'Rinomina cartella',
    placeholder: 'Inserire il nuovo nome',
    submit: 'Rinomina',
    submitting: 'Ridenominazione in corso...',
  },
  uploadDialog: {
    title: 'Carica file e cartelle',
    close: 'Chiudi',
    scanning: 'Analisi dei file in corso...',
    filesFound: {
      one: '{count} file trovato',
      other: '{count} file trovati',
    },
    dropHere: 'Trascinare qui file o cartelle',
    browsePrefix: 'oppure ',
    browseLink: 'fare clic qui per sfogliare',
    foldersPrefix: '(file e ',
    foldersLink: 'cartelle',
    foldersSuffix: ')',
    selected: 'Selezionati ({count})',
    removeFile: 'Rimuovi {name}',
    uploadingProgress: 'Caricamento in corso ({completed}/{total})',
    finishedProgress: 'Caricamento completato ({completed}/{total})',
    failedCount: '— {count} non riusciti',
    retry: 'Riprova',
    retryWithError: 'Riprova — {error}',
    clear: 'Cancella',
    cancel: 'Annulla',
    upload: 'Carica',
    done: 'Fine',
  },
  uploadErrors: {
    failed: 'Caricamento non riuscito',
    cancelled: 'Caricamento annullato',
    httpError: 'Errore di caricamento Box {status}: {details}',
  },
  preview: {
    download: 'Scarica',
    close: 'Chiudi',
    loading: 'Caricamento anteprima...',
    error:
      "Impossibile caricare l'anteprima. Verificare che il token di accesso disponga delle autorizzazioni di anteprima.",
  },
  format: {
    empty: '--',
    bytes: '{size} B',
    kilobytes: '{size} KB',
    megabytes: '{size} MB',
    gigabytes: '{size} GB',
  },
};
