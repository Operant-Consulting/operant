import { StrictMode, Component, ErrorInfo, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Agentation } from 'agentation';
import App from './App.tsx';
import Home from './pages/Home.tsx';
import CaseFiles from './pages/CaseFiles.tsx';
import CaseFileDetail from './pages/CaseFileDetail.tsx';
import AIServices from './pages/AIServices.tsx';
import './index.css';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', color: 'red', backgroundColor: '#fee' }}>
          <h1>Something went wrong.</h1>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{this.state.error?.toString()}</pre>
          <pre style={{ whiteSpace: 'pre-wrap' }}>{this.state.error?.stack}</pre>
        </div>
      );
    }

    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<App />}>
            <Route path="/" element={<Home />} />
            <Route path="/case-files" element={<CaseFiles />} />
            <Route path="/case-files/:slug" element={<CaseFileDetail />} />
            <Route path="/ai-services" element={<AIServices />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
    {import.meta.env.DEV && <Agentation />}
  </StrictMode>,
);
