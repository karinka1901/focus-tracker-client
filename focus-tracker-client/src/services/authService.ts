import API_BASE_URL from './api'

type LoginCredentials = {
  email: string
  password: string
}

export const login = async (credentials: LoginCredentials) : Promise<string> => {
    const response = await fetch(`${API_BASE_URL}/api/Auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
          },
        body: JSON.stringify(credentials)
    })
    if (!response.ok) {
        throw new Error(`Login failed: ${response.status}`)
      }
      
      const token = await response.text()
      
      return token
}
