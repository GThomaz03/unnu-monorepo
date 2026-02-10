// ============================================
// MAIN - Entry point da aplicação
// ============================================

import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from '../App';
import { ThemeProvider } from './components/ThemeProvider';
import { registerServiceWorker, initInstallPrompt } from './services/pwa';
import { initializeTheme } from './styles/themes';

// Inicializar tema antes de renderizar
const initialThemeId = import.meta.env.VITE_THEME_ID || undefined;
initializeTheme(initialThemeId);

// Registrar Service Worker para PWA
if (import.meta.env.PROD) {
    registerServiceWorker();
}

// Inicializar prompt de instalação PWA
initInstallPrompt();

// Renderizar aplicação
const rootElement = document.getElementById('root');

if (!rootElement) {
    throw new Error('Root element not found. Make sure you have a div with id="root" in your index.html');
}

const root = ReactDOM.createRoot(rootElement);

root.render(
    <React.StrictMode>
        <ThemeProvider initialThemeId={initialThemeId}>
            <App />
        </ThemeProvider>
    </React.StrictMode>
);

// Hot Module Replacement (HMR) para desenvolvimento
if (import.meta.hot) {
    import.meta.hot.accept();
}

