import { useState, useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import type { BoxNode } from '../types';
import { useBoxExplorer } from '../BoxExplorerProvider';
import { FileListItem } from './FileListItem';
import { GridItem } from './GridItem';
import { ConfirmModal } from './ConfirmModal';
import { RenameModal } from './RenameModal';
import { Portal } from './Portal';
import { useI18n } from '../i18n/I18nContext';
import styles from '../styles/explorer.module.css';

export function FileList() {
  const {
    items,
    isLoading,
    deleteItem,
    renameItem,
    previewFile,
    readOnly,
    getTokenForItem,
    getPermissionsForItem,
    viewMode,
    client,
  } = useBoxExplorer();
  const { t, format, plural } = useI18n();

  const [contextMenu, setContextMenu] = useState<{
    x: number;
    y: number;
    item: BoxNode;
  } | null>(null);
  const [deletingItem, setDeletingItem] = useState<BoxNode | null>(null);
  const [deletingItems, setDeletingItems] = useState<BoxNode[]>([]);
  const [renamingItem, setRenamingItem] = useState<BoxNode | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const menuRef = useRef<HTMLDivElement>(null);

  const handleShowMenu = useCallback(
    (e: React.MouseEvent, item: BoxNode) => {
      e.preventDefault();
      e.stopPropagation();
      setContextMenu({ x: e.clientX, y: e.clientY, item });
    },
    [],
  );

  // Reposition menu: always open to the left, and clamp vertically
  useLayoutEffect(() => {
    if (!contextMenu || !menuRef.current) return;
    const menu = menuRef.current;
    const rect = menu.getBoundingClientRect();
    const x = contextMenu.x - rect.width;
    let y = contextMenu.y;
    if (y + rect.height > window.innerHeight) {
      y = Math.max(0, window.innerHeight - rect.height - 8);
    }
    menu.style.left = `${Math.max(0, x)}px`;
    menu.style.top = `${y}px`;
  }, [contextMenu]);

  useEffect(() => {
    if (!contextMenu) return;
    const handleClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setContextMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [contextMenu]);

  const handlePreview = () => {
    if (!contextMenu) return;
    previewFile(contextMenu.item);
    setContextMenu(null);
  };

  const handleRenameClick = () => {
    if (!contextMenu) return;
    setRenamingItem(contextMenu.item);
    setContextMenu(null);
  };

  const handleRenameSubmit = async (newName: string) => {
    if (!renamingItem) return;
    setActionLoading(true);
    try {
      await renameItem(renamingItem, newName);
      setRenamingItem(null);
    } catch {
      // handled in provider
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteClick = () => {
    if (!contextMenu) return;
    setDeletingItem(contextMenu.item);
    setContextMenu(null);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingItem) return;
    setActionLoading(true);
    try {
      await deleteItem(deletingItem);
      setDeletingItem(null);
    } catch {
      // handled in provider
    } finally {
      setActionLoading(false);
    }
  };

  const handleBatchDelete = () => {
    const itemsToDelete = items.filter((item) => selectedIds.has(item.id));
    if (itemsToDelete.length > 0) {
      setDeletingItems(itemsToDelete);
    }
  };

  const handleBatchDeleteConfirm = async () => {
    setActionLoading(true);
    try {
      for (const item of deletingItems) {
        await deleteItem(item);
      }
      setDeletingItems([]);
      setSelectedIds(new Set());
    } catch {
      // handled in provider
    } finally {
      setActionLoading(false);
    }
  };

  const handleSelectItem = (itemId: string, selected: boolean) => {
    const newSelected = new Set(selectedIds);
    if (selected) {
      newSelected.add(itemId);
    } else {
      newSelected.delete(itemId);
    }
    setSelectedIds(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedIds.size === items.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(items.map((item) => item.id)));
    }
  };

  const handleDownload = () => {
    if (!contextMenu) return;
    const item = contextMenu.item;
    if (item.type !== 'file') return;
    const token = getTokenForItem(item.id);
    if (!token) return;
    setContextMenu(null);

    client
      .downloadFile(token, item.id)
      .then((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = item.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      })
      .catch((err) => console.error('Download error:', err));
  };

  const hasSelection = selectedIds.size > 0;
  const allSelected = selectedIds.size === items.length && items.length > 0;
  const canDeleteSelected = !readOnly && selectedIds.size > 0 && Array.from(selectedIds).every(
    (id) => getPermissionsForItem(id).canDelete
  );

  const handleHeaderCheckboxRef = useCallback(
    (input: HTMLInputElement | null) => {
      if (input) {
        input.indeterminate = !allSelected && hasSelection;
      }
    },
    [allSelected, hasSelection],
  );

  if (isLoading && items.length === 0) {
    return (
      <div className={styles.loadingState}>
        <div className={styles.loadingSpinner} />
        <span>{t.fileList.loading}</span>
      </div>
    );
  }

  if (!isLoading && items.length === 0) {
    return (
      <div className={styles.emptyState}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" opacity="0.3">
          <path d="M6 8h14l4 4H42v28H6z" stroke="currentColor" strokeWidth="2" />
        </svg>
        <p>{t.fileList.empty}</p>
      </div>
    );
  }

  return (
    <div className={styles.fileList}>
      {hasSelection && (
        <div className={styles.selectionBar}>
          <span className={styles.selectionCount}>
            {plural(t.fileList.selectedCount, selectedIds.size)}
          </span>
          {canDeleteSelected && (
            <button
              className={`${styles.selectionBtn} ${styles.selectionBtnDanger}`}
              onClick={handleBatchDelete}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                <path d="M5.5 0.5v1h-4v2h13v-2h-4v-1h-5zM2.5 5l1 10h9l1-10h-11zm3.5 1.5h1v7h-1v-7zm3 0h1v7h-1v-7z" />
              </svg>
              {t.fileList.deleteSelected}
            </button>
          )}
          <button
            className={styles.selectionBtn}
            onClick={() => setSelectedIds(new Set())}
            title={t.fileList.clearSelectionTitle}
          >
            {t.fileList.clearSelection}
          </button>
        </div>
      )}
      {viewMode === 'list' ? (
        <>
          <div className={styles.fileListHeader}>
            <input
              ref={handleHeaderCheckboxRef}
              type="checkbox"
              className={styles.headerCheckbox}
              checked={allSelected}
              onChange={handleSelectAll}
              title={allSelected ? t.fileList.deselectAll : t.fileList.selectAll}
              aria-label={allSelected ? t.fileList.deselectAll : t.fileList.selectAll}
            />
            <span className={styles.headerName}>{t.fileList.columns.name}</span>
            <span className={styles.headerDate}>{t.fileList.columns.modified}</span>
            <span className={styles.headerSize}>{t.fileList.columns.size}</span>
            <span className={styles.headerActions} />
          </div>
          {items.map((item) => (
            <FileListItem
              key={item.id}
              item={item}
              onShowMenu={handleShowMenu}
              isSelected={selectedIds.has(item.id)}
              onSelect={handleSelectItem}
            />
          ))}
        </>
      ) : (
        <>
          <div className={styles.gridViewHeader}>
            <input
              ref={handleHeaderCheckboxRef}
              type="checkbox"
              className={styles.headerCheckbox}
              checked={allSelected}
              onChange={handleSelectAll}
              title={allSelected ? t.fileList.deselectAll : t.fileList.selectAll}
              aria-label={allSelected ? t.fileList.deselectAll : t.fileList.selectAll}
              id="grid-select-all"
            />
            <label htmlFor="grid-select-all" className={styles.gridViewHeaderLabel}>
              {allSelected ? t.fileList.deselectAll : t.fileList.selectAll}
            </label>
          </div>
          <div className={styles.gridView}>
            {items.map((item) => (
              <GridItem
                key={item.id}
                item={item}
                onShowMenu={handleShowMenu}
                isSelected={selectedIds.has(item.id)}
                onSelect={handleSelectItem}
              />
            ))}
          </div>
        </>
      )}

      {/* Context menu */}
      {contextMenu && (() => {
        const perms = getPermissionsForItem(contextMenu.item.id);
        const isFile = contextMenu.item.type === 'file';
        const showPreview = isFile && perms.canPreview;
        const showDownload = isFile && perms.canDownload;
        const showDelete = !readOnly && perms.canDelete;
        const showRename = !readOnly && perms.canRename;
        const showFileDivider = (showPreview || showDownload) && (showRename || showDelete);
        const showDeleteDivider = showRename && showDelete;

        return (
          <Portal>
          <div
            ref={menuRef}
            className={styles.contextMenu}
            style={{ top: contextMenu.y, left: contextMenu.x }}
          >
            {showPreview && (
              <button className={styles.contextMenuItem} onClick={handlePreview}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 3C3 3 0.5 8 0.5 8s2.5 5 7.5 5 7.5-5 7.5-5S13 3 8 3zm0 8.5a3.5 3.5 0 110-7 3.5 3.5 0 010 7zm0-5.5a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                {t.contextMenu.preview}
              </button>
            )}
            {showDownload && (
              <button className={styles.contextMenuItem} onClick={handleDownload}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 1v8.5M8 9.5L4.5 6M8 9.5L11.5 6" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M2 12v2h12v-2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>
                {t.contextMenu.download}
              </button>
            )}
            {showFileDivider && <div className={styles.contextMenuDivider} />}
            {showRename && (
              <button className={styles.contextMenuItem} onClick={handleRenameClick}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M12.15 1.85a2 2 0 00-2.83 0L2 9.17V13h3.83l7.32-7.32a2 2 0 000-2.83zM5.17 12H3v-2.17l6.32-6.32 2.17 2.17L5.17 12z" />
                </svg>
                {t.contextMenu.rename}
              </button>
            )}
            {showDeleteDivider && <div className={styles.contextMenuDivider} />}
            {showDelete && (
              <button
                className={`${styles.contextMenuItem} ${styles.contextMenuDanger}`}
                onClick={handleDeleteClick}
              >
                <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M5.5 0.5v1h-4v2h13v-2h-4v-1h-5zM2.5 5l1 10h9l1-10h-11zm3.5 1.5h1v7h-1v-7zm3 0h1v7h-1v-7z" />
                </svg>
                {t.contextMenu.delete}
              </button>
            )}
          </div>
          </Portal>
        );
      })()}

      {/* Delete confirmation modal */}
      {deletingItem && (
        <ConfirmModal
          title={deletingItem.type === 'folder' ? t.deleteDialog.folderTitle : t.deleteDialog.fileTitle}
          message={format(
            deletingItem.type === 'folder' ? t.deleteDialog.folderMessage : t.deleteDialog.fileMessage,
            { name: deletingItem.name },
          )}
          confirmLabel={t.deleteDialog.confirm}
          danger
          loading={actionLoading}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeletingItem(null)}
        />
      )}

      {/* Batch delete confirmation modal */}
      {deletingItems.length > 0 && (
        <ConfirmModal
          title={t.deleteDialog.batchTitle}
          message={plural(t.deleteDialog.batchMessage, deletingItems.length)}
          confirmLabel={t.deleteDialog.batchConfirm}
          danger
          loading={actionLoading}
          onConfirm={handleBatchDeleteConfirm}
          onCancel={() => setDeletingItems([])}
        />
      )}

      {/* Rename modal */}
      {renamingItem && (
        <RenameModal
          currentName={renamingItem.name}
          itemType={renamingItem.type}
          loading={actionLoading}
          onSubmit={handleRenameSubmit}
          onCancel={() => setRenamingItem(null)}
        />
      )}
    </div>
  );
}
