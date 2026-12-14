import React, { Component, type ErrorInfo, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

type ErrorBoundaryState = { hasError: boolean }

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep failure isolated to the boundary fallback.
  }

  render() {
    if (this.state.hasError) {
      const isZh = /^zh(?:-|$)/i.test(document.documentElement.lang || navigator.language || '')
      return (
        <div
          role="alert"
          style={{
            minHeight: '100svh',
            display: 'grid',
            placeItems: 'center',
            padding: '24px',
            textAlign: 'center',
            color: 'var(--text-primary)',
            background: 'var(--bg)',
          }}
        >
          <div>
            <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)' }}>
              {isZh ? '页面渲染出现异常，请刷新重试。' : 'Something went wrong while rendering this page.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: '10px 18px',
                border: '1px solid var(--line-strong)',
                borderRadius: '999px',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              {isZh ? '刷新页面' : 'Reload'}
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
