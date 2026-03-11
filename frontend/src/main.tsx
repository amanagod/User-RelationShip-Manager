import React from 'react';
import ReactDOM from 'react-dom/client';
import { ReactFlowProvider } from 'reactflow';
import App from './App';
import { GraphProvider } from './context/GraphContext';
import { ToastProvider } from './components/ui/Toast';
import './styles/variables.css';
import './styles/global.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ToastProvider>
      <GraphProvider>
        <ReactFlowProvider>
          <App />
        </ReactFlowProvider>
      </GraphProvider>
    </ToastProvider>
  </React.StrictMode>
);
