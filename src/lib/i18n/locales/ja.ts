import type { Translations } from '../types';

/** Japanese (日本語) */
export const ja: Translations = {
  common: {
    cancel: 'キャンセル',
    confirm: '確認',
    pleaseWait: 'お待ちください...',
  },
  breadcrumbs: {
    root: 'すべてのファイル',
  },
  toolbar: {
    newFolder: '新しいフォルダー',
    upload: 'アップロード',
    uploading: 'アップロード中...',
    refresh: '更新',
    listView: 'リスト表示',
    gridView: 'グリッド表示',
  },
  newFolder: {
    title: '新しいフォルダー',
    placeholder: 'フォルダー名',
    create: '作成',
    creating: '作成中...',
  },
  fileList: {
    loading: '読み込み中...',
    empty: 'このフォルダーは空です',
    selectedCount: {
      one: '{count} 件選択中',
      other: '{count} 件選択中',
    },
    deleteSelected: '削除',
    clearSelection: 'クリア',
    clearSelectionTitle: '選択を解除',
    selectAll: 'すべて選択',
    deselectAll: 'すべての選択を解除',
    actions: '操作',
    selectItem: '{name} を選択',
    columns: {
      name: '名前',
      modified: '更新日',
      size: 'サイズ',
    },
  },
  contextMenu: {
    preview: 'プレビュー',
    download: 'ダウンロード',
    rename: '名前を変更',
    delete: '削除',
  },
  deleteDialog: {
    fileTitle: 'ファイルを削除',
    folderTitle: 'フォルダーを削除',
    fileMessage: '「{name}」を削除してもよろしいですか？この操作は元に戻せません。',
    folderMessage:
      '「{name}」を削除してもよろしいですか？このフォルダー内のすべてのコンテンツも削除されます。',
    confirm: '削除',
    batchTitle: '複数の項目を削除',
    batchMessage: {
      one: '{count} 件の項目を削除してもよろしいですか？この操作は元に戻せません。',
      other: '{count} 件の項目を削除してもよろしいですか？この操作は元に戻せません。',
    },
    batchConfirm: 'すべて削除',
  },
  renameDialog: {
    fileTitle: 'ファイル名を変更',
    folderTitle: 'フォルダー名を変更',
    placeholder: '新しい名前を入力してください',
    submit: '名前を変更',
    submitting: '名前を変更中...',
  },
  uploadDialog: {
    title: 'ファイルとフォルダーをアップロード',
    close: '閉じる',
    scanning: 'ファイルをスキャンしています...',
    filesFound: {
      one: '{count} 件のファイルが見つかりました',
      other: '{count} 件のファイルが見つかりました',
    },
    dropHere: 'ここにファイルまたはフォルダーをドラッグ＆ドロップしてください',
    browsePrefix: 'または',
    browseLink: 'クリックして参照',
    foldersPrefix: '（ファイルと',
    foldersLink: 'フォルダー',
    foldersSuffix: '）',
    selected: '選択済み（{count}）',
    removeFile: '{name} を選択から外す',
    uploadingProgress: 'アップロード中（{completed}/{total}）',
    finishedProgress: 'アップロード完了（{completed}/{total}）',
    failedCount: '— {count} 件失敗',
    retry: '再試行',
    retryWithError: '再試行 — {error}',
    clear: 'クリア',
    cancel: 'キャンセル',
    upload: 'アップロード',
    done: '完了',
  },
  uploadErrors: {
    failed: 'アップロードに失敗しました',
    cancelled: 'アップロードがキャンセルされました',
    httpError: 'Box アップロードエラー {status}: {details}',
  },
  preview: {
    download: 'ダウンロード',
    close: '閉じる',
    loading: 'プレビューを読み込んでいます...',
    error:
      'プレビューを読み込めませんでした。アクセストークンにプレビュー権限があることを確認してください。',
  },
  format: {
    empty: '--',
    bytes: '{size} B',
    kilobytes: '{size} KB',
    megabytes: '{size} MB',
    gigabytes: '{size} GB',
  },
};
