import { useState, useEffect } from 'react';

type Theme = 'catppuccin-mocha' | 'catppuccin-latte';

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = localStorage.getItem('theme') as Theme;
        return saved || 'catppuccin-mocha';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-webtui-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) =>
            prev === 'catppuccin-mocha'
                ? 'catppuccin-latte'
                : 'catppuccin-mocha',
        );
    };

    const isDark = theme === 'catppuccin-mocha';

    return { theme, toggleTheme, isDark };
}
