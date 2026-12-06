const API_URL = import.meta.env.VITE_API_URL

if (!API_URL) {
    throw new Error('Missing VITE_API_URL : check client/.env')
}

export async function api(path, { method = 'GET', body } = {}) {
    const headers = {}
    if (body) headers['Content-Type'] = 'application/json'
    //if (token) headers.Authorization = `Bearer ${token}`

    try {
        const response = await fetch(API_URL + path, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        }) 
        const data = response.status === 204 ? null : await response.json()
        if (!response.ok) return { data: null, error: data?.error?.message || `Error ${response.status}` }
        return {data, error: null }
    } 
    catch {
        return { data: null, error: 'Cannot reach the API. Is it running?'}
    }
}