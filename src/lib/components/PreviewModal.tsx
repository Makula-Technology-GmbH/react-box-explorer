import { Portal } from './Portal';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { BoxNode } from '../types';
import { DEFAULT_BASE_URL } from '../api/boxClient';
import { FileIcon } from './FileIcon';
import { useI18n } from '../i18n/I18nContext';
import styles from '../styles/explorer.module.css';

interface PreviewModalProps {
  file: BoxNode;
  accessToken: string;
  /** Base URL for Box API calls (defaults to Box's public API) */
  baseUrl?: string;
  canDownload?: boolean;
  fullScreen?: boolean;
  onClose: () => void;
}

export function PreviewModal({
  file,
  accessToken,
  baseUrl = DEFAULT_BASE_URL,
  canDownload = true,
  fullScreen = false,
  onClose,
}: PreviewModalProps) {
  const { t } = useI18n();
  const handleDownload = () => {
    // Box API download endpoint — triggers a redirect to a download URL
    const url = `${baseUrl}/files/${file.id}/content`;
    const link = document.createElement('a');
    link.href = url;
    link.style.display = 'none';
    document.body.appendChild(link);

    // Use fetch to get the download URL with auth, then open it
    fetch(url, {
      headers: { Authorization: `Bearer ${accessToken}` },
      redirect: 'follow',
    })
      .then((res) => {
        if (res.ok) {
          return res.blob();
        }
        throw new Error('Download failed');
      })
      .then((blob) => {
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = file.name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(blobUrl);
      })
      .catch((err) => console.error('Download error:', err));
  };

  return (
    <Portal>
    <div className={styles.previewOverlay} onClick={onClose}>
      <div
        className={styles.previewModal}
        onClick={(e) => e.stopPropagation()}
        style={fullScreen ? { width: '100vw', height: '100vh', maxWidth: '100vw', borderRadius: 0 } : undefined}
      >
        <div className={styles.previewHeader}>
          <div className={styles.previewHeaderInfo}>
            <FileIcon item={file} size={24} />
            <span className={styles.previewFileName}>{file.name}</span>
          </div>
          <div className={styles.previewHeaderActions}>
            {canDownload && (
              <button
                className={styles.previewDownloadBtn}
                onClick={handleDownload}
                title={t.preview.download}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M8 1v9.5M8 10.5L4.5 7M8 10.5L11.5 7" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M2 12v2h12v-2" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {t.preview.download}
              </button>
            )}
            <button className={styles.previewCloseBtn} onClick={onClose} title={t.preview.close} aria-label={t.preview.close}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M12.3 4.3L8.6 8l3.7 3.7-1 1L7.6 9l-3.7 3.7-1-1L6.6 8 2.9 4.3l1-1L7.6 7l3.7-3.7z" />
              </svg>
            </button>
          </div>
        </div>
        <div className={styles.previewContainer}>
          <BoxPreviewEmbed fileId={file.id} accessToken={accessToken} baseUrl={baseUrl} />
        </div>
      </div>
    </div>
    </Portal>
  );
}

/** Loads Box Content Preview via the CDN SDK and renders into a container */
function BoxPreviewEmbed({
  fileId,
  accessToken,
  baseUrl,
}: {
  fileId: string;
  accessToken: string;
  baseUrl: string;
}) {
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const previewInstance = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;

    async function init() {
      try {
        await loadBoxPreviewSDK();
        if (cancelled || !containerRef.current) return;

        const BoxPreview = (window as any).Box?.Preview;
        if (!BoxPreview) {
          setStatus('error');
          return;
        }

        if (previewInstance.current) {
          try { previewInstance.current.hide(); } catch {}
        }

        const preview = new BoxPreview();
        preview.show(fileId, accessToken, {
          // Box Preview wants the host without the `/2.0` API version suffix
          apiHost: baseUrl.replace(/\/2\.0$/, ''),
          container: containerRef.current,
          showDownload: true,
          showPrint: true,
          header: 'none',
        });
        previewInstance.current = preview;

        preview.addListener('load', () => {
          if (!cancelled) setStatus('ready');
        });
        preview.addListener('error', () => {
          if (!cancelled) setStatus('error');
        });

        setTimeout(() => {
          if (!cancelled && status === 'loading') setStatus('ready');
        }, 2000);
      } catch {
        if (!cancelled) setStatus('error');
      }
    }

    init();
    return () => {
      cancelled = true;
      if (previewInstance.current) {
        try { previewInstance.current.hide(); } catch {}
        previewInstance.current = null;
      }
    };
  }, [fileId, accessToken, baseUrl]);

  // Overlay styles: keep the Box container laid out at full size at all times so
  // Box can measure it correctly. The spinner/error sit on top instead of
  // toggling the container's `display` (which would render Box into a 0×0 box).
  const overlayStyle: CSSProperties = {
    position: 'absolute',
    inset: 0,
    background: '#fff',
    zIndex: 1,
  };

  return (
    <>
      {/* Container is ALWAYS rendered/visible so Box measures real dimensions */}
      <div ref={containerRef} className={styles.previewContent} />
      {status === 'loading' && (
        <div className={styles.loadingState} style={overlayStyle}>
          <div className={styles.loadingSpinner} />
          <span>{t.preview.loading}</span>
        </div>
      )}
      {status === 'error' && (
        <div className={styles.loadingState} style={overlayStyle}>
          <svg width="32" height="32" viewBox="0 0 16 16" fill="#d32f2f">
            <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm-.5 3h1v5h-1V4zm0 6h1v1h-1v-1z" />
          </svg>
          <span style={{ color: '#d32f2f' }}>
            {t.preview.error}
          </span>
        </div>
      )}
    </>
  );
}

/* ---- SDK loader (singleton) ---- */

// Use the standalone box-content-preview library (exposes Box.Preview)
// NOT the UI Elements bundle (platform/elements/) which uses a different API
const SDK_VERSION = '3.25.0';
const CSS_URL = `https://cdn01.boxcdn.net/platform/preview/${SDK_VERSION}/en-US/preview.css`;
const JS_URL = `https://cdn01.boxcdn.net/platform/preview/${SDK_VERSION}/en-US/preview.js`;

let sdkPromise: Promise<void> | null = null;

function loadBoxPreviewSDK(): Promise<void> {
  if ((window as any).Box?.Preview) return Promise.resolve();
  if (sdkPromise) return sdkPromise;

  sdkPromise = new Promise<void>((resolve, reject) => {
    if (!document.querySelector(`link[href="${CSS_URL}"]`)) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = CSS_URL;
      document.head.appendChild(link);
    }

    const script = document.createElement('script');
    script.src = JS_URL;
    script.onload = () => resolve();
    script.onerror = () => {
      sdkPromise = null;
      reject(new Error('Failed to load Box Preview SDK'));
    };
    document.body.appendChild(script);
  });

  return sdkPromise;
}
