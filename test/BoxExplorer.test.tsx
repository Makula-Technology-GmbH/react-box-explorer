import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { BoxExplorer } from '../src/lib';

const folders = [{ folderId: '1', token: 'token' }];

function mockBox() {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () =>
      new Response(
        JSON.stringify({
          total_count: 2,
          offset: 0,
          limit: 1000,
          entries: [
            { id: '10', type: 'folder', name: 'Manuals' },
            {
              id: '11',
              type: 'file',
              name: 'spec.pdf',
              size: 1536,
              modified_at: '2026-03-04T10:00:00Z',
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } },
      ),
    ),
  );
}

beforeEach(mockBox);
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('<BoxExplorer /> localization', () => {
  it('renders English by default', async () => {
    render(<BoxExplorer folders={folders} />);
    expect(await screen.findByText('spec.pdf')).toBeTruthy();
    expect(screen.getByText('All Files')).toBeTruthy();
    expect(screen.getByText('New Folder')).toBeTruthy();
    expect(screen.getByText('Upload')).toBeTruthy();
    expect(screen.getByText('Name')).toBeTruthy();
    expect(screen.getByText('Modified')).toBeTruthy();
    expect(screen.getByText('1.5 KB')).toBeTruthy();
  });

  it('renders Japanese for locale "ja"', async () => {
    render(<BoxExplorer folders={folders} locale="ja" />);
    expect(await screen.findByText('spec.pdf')).toBeTruthy();
    expect(screen.getByText('すべてのファイル')).toBeTruthy();
    expect(screen.getByText('新しいフォルダー')).toBeTruthy();
    expect(screen.getByText('アップロード')).toBeTruthy();
    expect(screen.getByText('名前')).toBeTruthy();
    expect(screen.getByText('更新日')).toBeTruthy();
    expect(screen.getByText('サイズ')).toBeTruthy();
    expect(screen.getByText('1.5 KB')).toBeTruthy();
    expect(screen.queryByText('Upload')).toBeNull();

    // context menu + delete dialog
    fireEvent.click(screen.getAllByLabelText('操作')[1]);
    expect(screen.getByText('ダウンロード')).toBeTruthy();
    fireEvent.click(screen.getByText('削除'));
    expect(screen.getByText('ファイルを削除')).toBeTruthy();
    expect(
      screen.getByText('「spec.pdf」を削除してもよろしいですか？この操作は元に戻せません。'),
    ).toBeTruthy();
    expect(screen.getByText('キャンセル')).toBeTruthy();
  });

  it('matches regional tags by language subtag and formats numbers per locale', async () => {
    render(<BoxExplorer folders={folders} locale="de-DE" />);
    expect(await screen.findByText('spec.pdf')).toBeTruthy();
    expect(screen.getByText('Neuer Ordner')).toBeTruthy();
    expect(screen.getByText('1,5 KB')).toBeTruthy();
  });

  it('falls back to English for unsupported locales and applies overrides', async () => {
    render(
      <BoxExplorer
        folders={folders}
        locale="fr-FR"
        translations={{ toolbar: { upload: 'Add documents' } }}
      />,
    );
    expect(await screen.findByText('spec.pdf')).toBeTruthy();
    expect(screen.getByText('Add documents')).toBeTruthy();
    expect(screen.getByText('New Folder')).toBeTruthy();
  });

  it('keeps the English upload dialog text unchanged', async () => {
    render(<BoxExplorer folders={folders} />);
    await screen.findByText('spec.pdf');
    fireEvent.click(screen.getByText('Upload'));
    expect(screen.getByText('Upload Files & Folders')).toBeTruthy();
    expect(screen.getByText('Drag and drop files or folders here')).toBeTruthy();
    const browse = screen.getByText('click here to browse');
    expect(browse.parentElement!.textContent).toBe('or click here to browse(files & folders)');
  });

  it('renders the Japanese upload dialog', async () => {
    render(<BoxExplorer folders={folders} locale="ja-JP" />);
    await screen.findByText('spec.pdf');
    fireEvent.click(screen.getByText('アップロード'));
    expect(screen.getByText('ファイルとフォルダーをアップロード')).toBeTruthy();
    expect(
      screen.getByText('ここにファイルまたはフォルダーをドラッグ＆ドロップしてください'),
    ).toBeTruthy();
  });

  it('entityName still wins over the localized root label', async () => {
    render(<BoxExplorer folders={folders} locale="ja" entityName="Machine 42" />);
    expect(await screen.findByText('Machine 42')).toBeTruthy();
  });
});
