import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import EntityManagement from './pages/EntityManagement'
import WebServiceOperations from './pages/WebServiceOperations'

function App() {
    return (
        <div className="app-container">
            <Sidebar />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Navigate to="/entity-management" replace />} />
                    <Route path="/entity-management" element={<EntityManagement />} />
                    <Route path="/web-service-operations" element={<WebServiceOperations />} />
                </Routes>
            </main>
        </div>
    )
}

export default App
