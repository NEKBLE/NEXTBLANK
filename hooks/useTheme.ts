import { useState, useEffect } from 'react';

export const useTheme = () => {
    // Initialize state with a function to read system preference once.
    const [theme, setTheme] = useState<'light' | 'dark'>(
        () => (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'
    );

    useEffect(() => {
        // This effect runs whenever the theme state changes.
        // It applies the 'dark' class to the root element for Tailwind CSS.
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, [theme]);

    useEffect(() => {
        // This effect sets up the listener for system theme changes.
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        const handleThemeChange = (e: MediaQueryListEvent) => {
            setTheme(e.matches ? 'dark' : 'light');
        };

        mediaQuery.addEventListener('change', handleThemeChange);

        // Clean up the listener when the component unmounts.
        return () => {
            mediaQuery.removeEventListener('change', handleThemeChange);
        };
    }, []); // Empty dependency array means this effect runs only once on mount.
};
