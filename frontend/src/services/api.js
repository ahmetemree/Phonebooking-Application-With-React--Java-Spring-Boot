import axios from 'axios'

const API_BASE_URL = import.meta.env.PROD ? '/api' : '/api'

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json'
    }
})

export const contactService = {
    addContact: async (contact) => {
        const response = await api.post('/entity/add', contact)
        return response.data
    },

    deleteByName: async (name) => {
        const response = await api.delete(`/entity/delete/${encodeURIComponent(name)}`)
        return response.data
    },

    deleteByPhone: async (phoneNumber) => {
        const response = await api.delete(`/entity/delete/phone/${encodeURIComponent(phoneNumber)}`)
        return response.data
    },

    getAllContacts: async () => {
        const response = await api.get('/entity/list')
        return response.data
    },

    searchByName: async (name) => {
        const response = await api.get(`/entity/search/${encodeURIComponent(name)}`)
        return response.data
    },

    searchByPhone: async (phoneNumber) => {
        const response = await api.get(`/entity/search/phone/${encodeURIComponent(phoneNumber)}`)
        return response.data
    }
}

export default api
