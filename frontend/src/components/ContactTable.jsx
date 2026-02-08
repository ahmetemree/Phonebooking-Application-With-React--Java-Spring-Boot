function ContactTable({ contacts, onDelete, loading }) {
    if (loading) {
        return (
            <div className="loading">
                <div className="spinner"></div>
            </div>
        )
    }

    if (!contacts || contacts.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state-icon">📭</div>
                <p>No contacts found</p>
            </div>
        )
    }

    return (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Surname</th>
                        <th>Age</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.map((contact) => (
                        <tr key={contact.id}>
                            <td>{contact.name}</td>
                            <td>{contact.surname}</td>
                            <td>{contact.age || '-'}</td>
                            <td>{contact.email || '-'}</td>
                            <td>{contact.phoneNumber}</td>
                            <td>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => onDelete(contact.name)}
                                    style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ContactTable
