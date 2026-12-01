# react-box-explorer

A zero-dependency React component for browsing, managing, and previewing files stored in [Box](https://www.box.com/). Supports multiple folder sources with independent access tokens and per-folder permissions.

## Features

- Browse and navigate Box folders with breadcrumb navigation
- File preview using Box Content Preview SDK
- Upload files (multi-select, up to 10 at once)
- Create folders
- Rename files and folders
- Delete files and folders
- Download files
- Per-folder access tokens
- Per-folder permissions (`canUpload`, `canCreateFolder`, `canPreview`, `canDownload`, `canDelete`)
- Customizable root label via `entityName`
- Read-only mode
- Localized UI: built-in English, German, Spanish, Italian, Dutch and Japanese, plus per-string overrides
- Zero runtime dependencies (only peer deps: `react`, `react-dom`)

## Installation

```bash
npm install react-box-explorer
# or
yarn add react-box-explorer
```

## Quick Start

```tsx
import { BoxExplorer } from 'react-box-explorer';
import 'react-box-explorer/style.css';

function App() {
  return (
    <BoxExplorer
      folders={[
        {
          folderId: '123456',
          token: 'YOUR_BOX_ACCESS_TOKEN',
          label: 'Project Files',
          canUpload: true,
          canCreateFolder: true,
          canPreview: true,
          canDownload: true,
          canDelete: false,
        },
      ]}
      entityName="My Documents"
      height={600}
      onError={(err) => console.error(err)}
    />
  );
}
```

## Props

### `BoxExplorerProps`

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `folders` | `FolderConfig[]` | *required* | Array of Box folder configurations |
| `baseUrl` | `string` | `"https://api.box.com/2.0"` | Base URL for all Box API calls (point it at a proxy if you don't call Box directly) |
| `uploadBaseUrl` | `string` | `"https://upload.box.com/api/2.0"` | Base URL for uploads. Falls back to `baseUrl` when `baseUrl` is customized |
| `entityName` | `string` | localized `"All Files"` | Display name for the root breadcrumb |
| `height` | `number \| string` | `500` | Height of the explorer container |
| `readOnly` | `boolean` | `false` | Disable all write operations (upload, rename, delete, create folder) |
| `onError` | `(error: Error) => void` | — | Called when a Box API error occurs |
| `onActionComplete` | `(action, item) => void` | — | Called after a successful rename, delete, or upload |
| `locale` | `string` | — (English) | UI language as a BCP 47 tag (`"ja"`, `"ja-JP"`, `"de-DE"`, …). Matched by language subtag; unsupported languages fall back to English. Also used for date/number formatting. See [Localization](#localization) |
| `translations` | `DeepPartial<Translations>` | — | Override individual strings (deep-merged over the dictionary for `locale`) |
| `className` | `string` | — | Additional CSS class for the container |
| `style` | `React.CSSProperties` | — | Inline styles for the container |

### `FolderConfig`

Each entry in the `folders` array represents a Box folder with its own token and permissions.

| Field | Type | Default | Description |
|-------|------|---------|-------------|
| `folderId` | `string` | *required* | Box folder ID |
| `token` | `string` | *required* | Box access token for this folder |
| `label` | `string` | — | Optional display label |
| `canUpload` | `boolean` | `true` | Allow uploading files into this folder and its subfolders |
| `canCreateFolder` | `boolean` | `true` | Allow creating folders inside this folder and its subfolders |
| `canPreview` | `boolean` | `true` | Allow previewing files in this folder and its subfolders |
| `canDownload` | `boolean` | `true` | Allow downloading files from this folder and its subfolders |
| `canRename` | `boolean` | `true` | Allow renaming items in this folder and its subfolders |
| `canDelete` | `boolean` | `true` | Allow deleting items in this folder and its subfolders |

## Permissions

Permissions are set per root folder and inherited by all items within that folder tree.

**At the root (merged) view:**
- Upload targets the first folder config where `canUpload` is `true`
- Create Folder targets the first folder config where `canCreateFolder` is `true`
- Toolbar buttons are hidden if no folder has the corresponding permission

**Inside a folder:**
- All items inherit the permissions of their root folder config
- The context menu adapts per item — only permitted actions are shown
- Single-click preview only works when `canPreview` is `true`

## Multiple Folders

You can display contents from multiple Box folders merged into a single view. Each folder uses its own access token:

```tsx
<BoxExplorer
  folders={[
    {
      folderId: '111',
      token: 'TOKEN_A',
      label: 'Engineering',
      canDelete: false,
    },
    {
      folderId: '222',
      token: 'TOKEN_B',
      label: 'Marketing',
      canUpload: false,
      canCreateFolder: false,
    },
  ]}
  entityName="All Teams"
/>
```

## Localization

All UI text (toolbar, breadcrumbs, column headers, empty/loading states, context
menu, rename/delete/new-folder/upload dialogs, upload errors, preview states,
tooltips and aria-labels, file size labels) comes from a typed `Translations`
object. English is the default, so nothing changes unless you pass `locale`.

Built-in languages: `en`, `de`, `es`, `it`, `nl`, `ja`.

```tsx
<BoxExplorer
  folders={folders}
  locale="ja-JP" // "ja" works too; unknown languages fall back to English
/>
```

When `locale` is set, dates and file sizes are formatted with `Intl` for that
locale (e.g. `1,5 KB` and `4. März 2026` for `de-DE`). Without it, they use the
runtime's default locale, as in earlier versions.

### Overriding strings

Pass `translations` to replace any string. It is deep-merged on top of the
dictionary picked by `locale`, so you only provide what you want to change:

```tsx
<BoxExplorer
  folders={folders}
  locale="de"
  translations={{
    toolbar: { upload: 'Dokumente hochladen' },
    fileList: { empty: 'Noch keine Dokumente' },
  }}
/>
```

Strings can contain `{placeholders}` (e.g. `{name}`, `{count}`), which must be
kept. Count-dependent strings have `one` / `other` forms, picked with
`Intl.PluralRules` for the language:

```ts
fileList: {
  selectedCount: { one: '{count} item selected', other: '{count} items selected' },
}
```

To add an unsupported language, pass a complete dictionary as `translations`
(based on `defaultTranslations`) and set `locale` so dates and numbers are
formatted for it:

```ts
import { defaultTranslations, type Translations } from 'react-box-explorer';

const fr: Translations = { ...defaultTranslations, /* … */ };
<BoxExplorer folders={folders} locale="fr-FR" translations={fr} />;
```

Exports related to localization:

```ts
import {
  defaultTranslations, // English
  builtInTranslations, // { en, de, es, it, nl, ja }
  enTranslations, deTranslations, esTranslations,
  itTranslations, nlTranslations, jaTranslations,
  SUPPORTED_LANGUAGES,
  resolveLanguage,     // 'ja-JP' -> 'ja', 'fr' -> 'en'
  getTranslations,     // (locale, overrides?) => Translations
} from 'react-box-explorer';
import type { Translations, DeepPartial, PluralForms, SupportedLanguage } from 'react-box-explorer';
```

Not translated: the Box Content Preview viewer itself (it loads Box's `en-US`
SDK bundle), error messages returned by the Box API (shown as-is in the error
banner and passed to `onError`), and file/folder names.

## Custom base URL

By default every request goes straight to Box (`https://api.box.com/2.0`, and
`https://upload.box.com/api/2.0` for uploads). Pass `baseUrl` to route requests
through your own backend/proxy instead:

```tsx
<BoxExplorer
  folders={[{ folderId: '123', token: 'PROXY_TOKEN' }]}
  baseUrl="https://api.example.com/box/2.0"
/>
```

Notes:

- Paths are appended verbatim to `baseUrl` (`/folders/:id/items`, `/files/:id`,
  `/files/:id/content`, …), so the proxy must mirror Box's API shape.
- When `baseUrl` is customized, uploads go to the same host unless you also
  pass `uploadBaseUrl`. Set both explicitly to split them:

  ```tsx
  <BoxExplorer
    folders={folders}
    baseUrl="https://api.example.com/box/2.0"
    uploadBaseUrl="https://upload.example.com/box/2.0"
  />
  ```
- `baseUrl` is also forwarded to the Box Content Preview SDK as its `apiHost`
  (with the trailing `/2.0` stripped). The SDK bundle itself is still loaded
  from `cdn01.boxcdn.net`, and thumbnail/representation content URLs are used as
  returned by the API.
- The defaults are exported if you need them:

  ```ts
  import {
    DEFAULT_BOX_BASE_URL,
    DEFAULT_BOX_UPLOAD_BASE_URL,
  } from 'react-box-explorer';
  ```

## Exported Types

```ts
import type {
  BoxExplorerProps,
  FolderConfig,
  BoxNode,
  ItemPermissions,
  Translations,
  DeepPartial,
} from 'react-box-explorer';
```

## Development

```bash
# Install dependencies
yarn install

# Start demo dev server on localhost:3000
yarn dev

# Build the library
yarn build

# Type check
yarn typecheck

# Run tests (vitest + Testing Library)
yarn test
```

## License

MIT — [GitHub](https://github.com/Makula-Technology-GmbH/react-box-explorer)
