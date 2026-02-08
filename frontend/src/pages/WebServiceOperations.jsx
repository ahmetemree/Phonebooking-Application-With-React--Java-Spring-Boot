import { useState, useEffect } from 'react'
import { contactService } from '../services/api'
import ContactForm from '../components/ContactForm'
import ContactTable from '../components/ContactTable'

function WebServiceOperations() {
    const [contacts, setContacts] = useState([])
    const [loading, setLoading] = useState(false)
    const [activeOperation, setActiveOperation] = useState(null)
    const [deleteInput, setDeleteInput] = useState('')
    const [deleteType, setDeleteType] = useState('name')
    const [searchInput, setSearchInput] = useState('')
    const [searchType, setSearchType] = useState('name')
    const [message, setMessage] = useState({ type: '', text: '' })

    const handleAdd = async (contact) => {
        setLoading(true)
        try {
            await contactService.addContact(contact)
            setMessage({ type: 'success', text: 'Record added via API' })
            setActiveOperation(null)
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'API request failed'
            setMessage({ type: 'error', text: errorMsg })
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async () => {
        if (!deleteInput.trim()) return
        setLoading(true)
        try {
            if (deleteType === 'name') {
                await contactService.deleteByName(deleteInput)
            } else {
                await contactService.deleteByPhone(deleteInput)
            }
            setMessage({ type: 'success', text: 'Record deleted via API' })
            setDeleteInput('')
        } catch {
            setMessage({ type: 'error', text: 'Delete operation failed' })
        } finally {
            setLoading(false)
        }
    }

    const handleList = async () => {
        setLoading(true)
        try {
            const data = await contactService.getAllContacts()
            setContacts(data)
            setActiveOperation('list')
            setMessage({ type: 'success', text: `Retrieved ${data.length} records` })
        } catch {
            setMessage({ type: 'error', text: 'Failed to fetch records' })
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = async () => {
        if (!searchInput.trim()) return
        setLoading(true)
        try {
            let data
            if (searchType === 'name') {
                data = await contactService.searchByName(searchInput)
            } else {
                data = await contactService.searchByPhone(searchInput)
            }
            setContacts(data)
            setActiveOperation('list')
            setMessage({ type: 'success', text: `Found ${data.length} records` })
        } catch {
            setMessage({ type: 'error', text: 'Search operation failed' })
        } finally {
            setLoading(false)
        }
    }

    const clearMessage = () => setMessage({ type: '', text: '' })

    useEffect(() => {
        if (message.text) {
            const timer = setTimeout(clearMessage, 3000)
            return () => clearTimeout(timer)
        }
    }, [message])

    return (
        <div>
            <header className="page-header">
                <h1 className="page-title">Web Service Operations</h1>
                <p className="page-subtitle">Direct API interactions with the backend</p>
            </header>

            {message.text && (
                <div className={`alert alert-${message.type}`}>{message.text}</div>
            )}

            <div className="action-buttons">
                <button
                    className={`btn ${activeOperation === 'add' ? 'btn-secondary' : 'btn-success'}`}
                    onClick={() => setActiveOperation(activeOperation === 'add' ? null : 'add')}
                >
                    + Add Record
                </button>
                <button
                    className={`btn ${activeOperation === 'delete' ? 'btn-secondary' : 'btn-danger'}`}
                    onClick={() => setActiveOperation(activeOperation === 'delete' ? null : 'delete')}
                >
                    ✕ Delete Record
                </button>
                <button className="btn btn-primary" onClick={handleList}>
                    ☰ List Records
                </button>
                <button
                    className={`btn ${activeOperation === 'search' ? 'btn-secondary' : 'btn-primary'}`}
                    onClick={() => setActiveOperation(activeOperation === 'search' ? null : 'search')}
                >
                    🔍 Search Records
                </button>
            </div>

            {activeOperation === 'add' && (
                <div className="card">
                    <h3 className="card-header">POST /api/entity/add</h3>
                    <ContactForm
                        onSubmit={handleAdd}
                        onCancel={() => setActiveOperation(null)}
                        loading={loading}
                    />
                </div>
            )}

            {activeOperation === 'delete' && (
                <div className="card">
                    <h3 className="card-header">DELETE /api/entity/delete</h3>
                    <div className="form-grid" style={{ maxWidth: '500px' }}>
                        <div className="form-group">
                            <label className="form-label">Delete By</label>
                            <select
                                className="form-input"
                                value={deleteType}
                                onChange={(e) => setDeleteType(e.target.value)}
                            >
                                <option value="name">Name</option>
                                <option value="phone">Phone Number</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">{deleteType === 'name' ? 'Name' : 'Phone Number'}</label>
                            <input
                                type="text"
                                className="form-input"
                                value={deleteInput}
                                onChange={(e) => setDeleteInput(e.target.value)}
                                placeholder={`Enter ${deleteType}`}
                            />
                        </div>
                    </div>
                    <div className="form-actions">
                        <button className="btn btn-danger" onClick={handleDelete} disabled={loading}>
                            {loading ? 'Deleting...' : 'Delete'}
                        </button>
                        <button className="btn btn-secondary" onClick={() => setActiveOperation(null)}>
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {activeOperation === 'search' && (
                <div className="card">
                    <h3 className="card-header">GET /api/entity/search</h3>
                    <div className="form-grid" style={{ maxWidth: '500px' }}>
                        <div className="form-group">
                            <label className="form-label">Search By</label>
                            <select
                                className="form-input"
                                value={searchType}
                                onChange={(e) => setSearchType(e.target.value)}
                            >
                                <option value="name">Name</option>
                                <option value="phone">Phone Number</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label">{searchType === 'name' ? 'Name' : 'Phone Number'}</label>
                            <input
                                type="text"
                                className="form-input"
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                                placeholder={`Enter ${searchType}`}
                            />
                        </div>
                    </div>
                    <div className="form-actions">
                        <button className="btn btn-primary" onClick={handleSearch} disabled={loading}>
                            {loading ? 'Searching...' : 'Search'}
                        </button>
                        <button className="btn btn-secondary" onClick={() => setActiveOperation(null)}>
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            {activeOperation === 'list' && contacts.length > 0 && (
                <div className="card">
                    <h3 className="card-header">GET /api/entity/list - Results</h3>
                    <ContactTable contacts={contacts} onDelete={() => { }} loading={loading} />
                </div>
            )}
        </div>
    )
}

export default WebServiceOperations
