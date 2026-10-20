(() => {
    const storageKey = 'dhouse-theme';
    const root = document.documentElement;
    let savedTheme = 'light';

    try {
        savedTheme = localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light';
    } catch (error) {
        savedTheme = 'light';
    }

    const button = document.createElement('button');
    button.className = 'theme-toggle';
    button.type = 'button';

    function applyTheme(theme) {
        root.dataset.theme = theme;
        button.setAttribute('aria-pressed', String(theme === 'dark'));
        button.setAttribute('aria-label', theme === 'dark' ? 'เปลี่ยนเป็นโหมดสว่าง' : 'เปลี่ยนเป็นโหมดมืด');
        button.textContent = theme === 'dark' ? '☼ โหมดสว่าง' : '☾ โหมดมืด';
        try {
            localStorage.setItem(storageKey, theme);
        } catch (error) {
            // Keep the selected theme for this page when storage is unavailable.
        }
    }

    applyTheme(savedTheme);
    button.addEventListener('click', () => {
        applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    });

    document.querySelector('.nav-right')?.appendChild(button);
})();