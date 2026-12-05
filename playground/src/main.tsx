import 'goey-toast/styles.css';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { DocumentApp } from './DocumentApp';
import './index.css';
import { applyTheme, readTheme } from './theme';

applyTheme(readTheme());

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root element not found');

const app = <DocumentApp />;
if (rootElement.childElementCount > 0) hydrateRoot(rootElement, app);
else createRoot(rootElement).render(app);
