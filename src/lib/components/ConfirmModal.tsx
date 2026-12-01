import { Portal } from './Portal';
import { useI18n } from '../i18n/I18nContext';
import styles from '../styles/explorer.module.css';

interface ConfirmModalProps {
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmModal({
  title,
  message,
  confirmLabel,
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}: ConfirmModalProps) {
  const { t } = useI18n();
  return (
    <Portal>
    <div className={styles.modalOverlay} onClick={onCancel}>
      <div className={styles.modalBox} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalTitle}>{title}</div>
        <div className={styles.modalMessage}>{message}</div>
        <div className={styles.modalActions}>
          <button
            className={styles.modalCancelBtn}
            onClick={onCancel}
            disabled={loading}
          >
            {t.common.cancel}
          </button>
          <button
            className={danger ? styles.modalDangerBtn : styles.modalConfirmBtn}
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? t.common.pleaseWait : confirmLabel ?? t.common.confirm}
          </button>
        </div>
      </div>
    </div>
    </Portal>
  );
}
