import { NavLink } from 'react-router-dom'

function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">Phonebook</div>
            <nav>
                <NavLink
                    to="/entity-management"
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    <span>📋</span>
                    Entity Management
                </NavLink>
                <NavLink
                    to="/web-service-operations"
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                >
                    <span>🔗</span>
                    Web Service Operations
                </NavLink>
            </nav>
        </aside>
    )
}

export default Sidebar
