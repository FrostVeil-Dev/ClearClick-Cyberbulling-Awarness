import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {PerformanceProvider} from './utils/PerformanceContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <PerformanceProvider>
    <App />
  </PerformanceProvider>
);
