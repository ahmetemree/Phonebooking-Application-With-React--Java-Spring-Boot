import { useState } from 'react'

function ContactForm({ onSubmit, onCancel, loading }) {
    const [formData, setFormData] = useState({
        name: '',
        surname: '',
        age: '',
        email: '',
        phoneNumber: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSubmit({
            ...formData,
            age: formData.age ? parseInt(formData.age, 10) : null
        })
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-grid">
                <div className="form-group">
                    <label className="form-label">Name *</label>
                    <input
                        type="text"
                        name="name"
                        className="form-input"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter name"
                        required
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Surname *</label>
                    <input
                        type="text"
                        name="surname"
                        className="form-input"
                        value={formData.surname}
                        onChange={handleChange}
                        placeholder="Enter surname"
                        required
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Age</label>
                    <input
                        type="number"
                        name="age"
                        className="form-input"
                        value={formData.age}
                        onChange={handleChange}
                        placeholder="Enter age"
                        min="0"
                        max="150"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="form-input"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter email"
                    />
                </div>
                <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                        type="tel"
                        name="phoneNumber"
                        className="form-input"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                        required
                    />
                </div>
            </div>
            <div className="form-actions">
                <button type="submit" className="btn btn-success" disabled={loading}>
                    {loading ? 'Saving...' : '✓ Save Contact'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={onCancel}>
                    Cancel
                </button>
            </div>
        </form>
    )
}

export default ContactForm
