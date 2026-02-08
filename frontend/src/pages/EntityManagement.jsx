import { useState, useEffect } from 'react'
import { contactService } from '../services/api'
import ContactForm from '../components/ContactForm'
import ContactTable from '../components/ContactTable'

function EntityManagement() {
    const [contacts, setContacts] = useState([])
    const [loading, setLoading] = useState(false)
    const [showAddForm, setShowAddForm] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [searchType, setSearchType] = useState('name')
    const [message, setMessage] = useState({ type: '', text: '' })

    const loadContacts = async () => {
        setLoading(true)
        try {
            const data = await contactService.getAllContacts()
            setContacts(data)
        } catch {
            setMessage({ type: 'error', text: 'Failed to load contacts' })
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadContacts()
    }, [])

    const handleAdd = async (contact) => {
        setLoading(true)
        try {
            await contactService.addContact(contact)
            setMessage({ type: 'success', text: 'Contact added successfully' })
            setShowAddForm(false)
            loadContacts()
        } catch (err) {
            const errorMsg = err.response?.data?.message || 'Failed to add contact'
            setMessage({ type: 'error', text: errorMsg })
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (name) => {
        if (!window.confirm(`Delete contact "${name}"?`)) return
        setLoading(true)
        try {
            await contactService.deleteByName(name)
            setMessage({ type: 'success', text: 'Contact deleted successfully' })
            loadContacts()
        } catch {
            setMessage({ type: 'error', text: 'Failed to delete contact' })
        } finally {
            setLoading(false)
        }
    }

    const handleSearch = async () => {
        if (!searchTerm.trim()) {
            loadContacts()
            return
        }
        setLoading(true)
        try {
            let data
            if (searchType === 'name') {
                data = await contactService.searchByName(searchTerm)
            } else {
                data = await contactService.searchByPhone(searchTerm)
            }
            setContacts(data)
        } catch {
            setMessage({ type: 'error', text: 'Search failed' })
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
                <h1 className="page-title">Entity Management</h1>
                <p className="page-subtitle">Manage your phonebook contacts</p>
            </header>

            {message.text && (
                <div className={`alert alert-${message.type}`}>{message.text}</div>
            )}

            <div className="action-buttons">
                <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
                    {showAddForm ? '✕ Cancel' : '+ Add Record'}
                </button>
                <button className="btn btn-secondary" onClick={loadContacts}>
                    ↻ Refresh List
                </button>
            </div>

            {showAddForm && (
                <div className="card">
                    <h3 className="card-header">Add New Contact</h3>
                    <ContactForm
                        onSubmit={handleAdd}
                        onCancel={() => setShowAddForm(false)}
                        loading={loading}
                    />
                </div>
            )}

            <div className="card">
                <h3 className="card-header">Search Contacts</h3>
                <div className="search-box">
                    <select
                        className="form-input"
                        value={searchType}
                        onChange={(e) => setSearchType(e.target.value)}
                        style={{ maxWidth: '150px' }}
                    >
                        <option value="name">By Name</option>
                        <option value="phone">By Phone</option>
                    </select>
                    <input
                        type="text"
                        className="form-input"
                        placeholder={`Search by ${searchType}...`}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                    <button className="btn btn-primary" onClick={handleSearch}>
                        Search
                    </button>
                    <button className="btn btn-secondary" onClick={() => { setSearchTerm(''); loadContacts(); }}>
                        Clear
                    </button>
                </div>
            </div>

            <div className="card">
                <h3 className="card-header">Contact List</h3>
                <ContactTable contacts={contacts} onDelete={handleDelete} loading={loading} />
            </div>
        </div>
    )
}

export default EntityManagement
