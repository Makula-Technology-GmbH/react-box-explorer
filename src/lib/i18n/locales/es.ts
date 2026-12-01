import type { Translations } from '../types';

/** Spanish (Español) */
export const es: Translations = {
  common: {
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    pleaseWait: 'Espere, por favor...',
  },
  breadcrumbs: {
    root: 'Todos los archivos',
  },
  toolbar: {
    newFolder: 'Nueva carpeta',
    upload: 'Subir',
    uploading: 'Subiendo...',
    refresh: 'Actualizar',
    listView: 'Vista de lista',
    gridView: 'Vista de cuadrícula',
  },
  newFolder: {
    title: 'Nueva carpeta',
    placeholder: 'Nombre de la carpeta',
    create: 'Crear',
    creating: 'Creando...',
  },
  fileList: {
    loading: 'Cargando...',
    empty: 'Esta carpeta está vacía',
    selectedCount: {
      one: '{count} elemento seleccionado',
      other: '{count} elementos seleccionados',
    },
    deleteSelected: 'Eliminar',
    clearSelection: 'Borrar',
    clearSelectionTitle: 'Borrar selección',
    selectAll: 'Seleccionar todo',
    deselectAll: 'Deseleccionar todo',
    actions: 'Acciones',
    selectItem: 'Seleccionar {name}',
    columns: {
      name: 'Nombre',
      modified: 'Modificado',
      size: 'Tamaño',
    },
  },
  contextMenu: {
    preview: 'Vista previa',
    download: 'Descargar',
    rename: 'Cambiar nombre',
    delete: 'Eliminar',
  },
  deleteDialog: {
    fileTitle: 'Eliminar archivo',
    folderTitle: 'Eliminar carpeta',
    fileMessage:
      '¿Está seguro de que desea eliminar «{name}»? Esta acción no se puede deshacer.',
    folderMessage:
      '¿Está seguro de que desea eliminar «{name}»? También se eliminará todo el contenido de esta carpeta.',
    confirm: 'Eliminar',
    batchTitle: 'Eliminar varios elementos',
    batchMessage: {
      one: '¿Está seguro de que desea eliminar {count} elemento? Esta acción no se puede deshacer.',
      other: '¿Está seguro de que desea eliminar {count} elementos? Esta acción no se puede deshacer.',
    },
    batchConfirm: 'Eliminar todo',
  },
  renameDialog: {
    fileTitle: 'Cambiar nombre del archivo',
    folderTitle: 'Cambiar nombre de la carpeta',
    placeholder: 'Introduzca el nuevo nombre',
    submit: 'Cambiar nombre',
    submitting: 'Cambiando nombre...',
  },
  uploadDialog: {
    title: 'Subir archivos y carpetas',
    close: 'Cerrar',
    scanning: 'Analizando archivos...',
    filesFound: {
      one: '{count} archivo encontrado',
      other: '{count} archivos encontrados',
    },
    dropHere: 'Arrastre y suelte archivos o carpetas aquí',
    browsePrefix: 'o ',
    browseLink: 'haga clic aquí para examinar',
    foldersPrefix: '(archivos y ',
    foldersLink: 'carpetas',
    foldersSuffix: ')',
    selected: 'Seleccionados ({count})',
    removeFile: 'Quitar {name}',
    uploadingProgress: 'Subiendo ({completed}/{total})',
    finishedProgress: 'Subida finalizada ({completed}/{total})',
    failedCount: '— {count} con errores',
    retry: 'Reintentar',
    retryWithError: 'Reintentar — {error}',
    clear: 'Borrar',
    cancel: 'Cancelar',
    upload: 'Subir',
    done: 'Listo',
  },
  uploadErrors: {
    failed: 'Error al subir el archivo',
    cancelled: 'Subida cancelada',
    httpError: 'Error de subida de Box {status}: {details}',
  },
  preview: {
    download: 'Descargar',
    close: 'Cerrar',
    loading: 'Cargando vista previa...',
    error:
      'No se pudo cargar la vista previa. Compruebe que el token de acceso tenga permisos de vista previa.',
  },
  format: {
    empty: '--',
    bytes: '{size} B',
    kilobytes: '{size} KB',
    megabytes: '{size} MB',
    gigabytes: '{size} GB',
  },
};
