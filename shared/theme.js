// Run in the document head so a saved preference applies before the board is painted.
(() => {
  const key = 'puzzles-theme';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  const themeColor = document.querySelector('meta[name="theme-color"]');

  function valid(value) {
    return value === 'light' || value === 'dark' ? value : null;
  }

  function readLocal(name) {
    try { return valid(localStorage.getItem(name)); } catch { return null; }
  }

  function readShared() {
    // Cookies follow the hostname across the two local servers' different ports.
    try {
      const prefix = key + '=';
      const cookie = document.cookie.split('; ').find(entry => entry.startsWith(prefix));
      const theme = valid(cookie?.slice(prefix.length));
      if (theme) return theme;
    } catch { /* Storage can be restricted by the browser. */ }
    return readLocal(key);
  }

  function remember(value) {
    try { document.cookie = key + '=' + value + '; Path=/; Max-Age=31536000; SameSite=Lax'; } catch {}
    try { localStorage.setItem(key, value); } catch {}
  }

  let choice = readShared();
  if (!choice) {
    choice = readLocal(root.dataset.legacyThemeKey);
    if (choice) remember(choice);
  }

  function render() {
    const dark = choice === 'dark' || (!choice && system.matches);
    root.dataset.theme = dark ? 'dark' : 'light';
    themeColor.content = dark ? '#211e1a' : '#f6f2e9';
    const button = document.getElementById('theme');
    if (button) {
      button.setAttribute('aria-pressed', String(dark));
      button.querySelector('use').setAttribute('href', dark ? '#i-sun' : '#i-moon');
    }
  }

  function refresh() {
    choice = readShared() ?? choice;
    render();
  }

  render();
  document.addEventListener('DOMContentLoaded', () => {
    refresh();
    document.getElementById('theme').addEventListener('click', () => {
      choice = root.dataset.theme === 'dark' ? 'light' : 'dark';
      remember(choice);
      render();
    });
  });
  system.addEventListener('change', refresh);
  window.addEventListener('storage', event => { if (event.key === key || event.key === null) refresh(); });
  window.cookieStore?.addEventListener('change', refresh);
  window.addEventListener('pageshow', refresh);
  window.addEventListener('focus', refresh);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
})();
