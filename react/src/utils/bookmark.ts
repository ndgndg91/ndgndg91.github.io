import toast from 'react-hot-toast';

interface LegacySidebarWindow extends Window {
  sidebar?: {
    addPanel?: (title: string, content: string, category?: string) => void;
  };
}

interface LegacyExternal {
  AddFavorite?: (url: string, title: string) => void;
}

/**
 * Triggers browser bookmark addition or displays shortcut guidance.
 */
export function triggerAddBookmark(): void {
  const win = window as LegacySidebarWindow;
  if (win.sidebar?.addPanel) {
    win.sidebar.addPanel(document.title, window.location.href, '');
    return;
  }

  const ext = window.external as LegacyExternal | undefined;
  if (ext && typeof ext.AddFavorite === 'function') {
    ext.AddFavorite(window.location.href, document.title);
    return;
  }

  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
  toast(`Press ${isMac ? 'Cmd' : 'Ctrl'}+D to bookmark this page.`);
}
