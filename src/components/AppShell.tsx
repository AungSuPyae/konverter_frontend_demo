import { Outlet } from 'react-router-dom'
import { DocumentBar } from './DocumentBar'
import { StageRail } from './StageRail'
import { Toast } from './Toast'

export function AppShell() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="app">
      <StageRail />
      <div className="main">
        <DocumentBar />
        <main className="content" id="main-content">
          <Outlet />
        </main>
      </div>
        <Toast />
      </div>
    </>
  )
}
