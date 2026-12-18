import { login as loginUser} from '../services/authService.ts'
import { useAuth } from '../context/AuthContext'
import { useState, type SubmitEvent } from "react";

function Login(){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const {login} = useAuth()
    const [error, setError] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()       
        setError(null)
        setIsLoading(true)

        try {
            const token = await loginUser({email, password})
            login(token)

        } catch (error){
            setError('Invalid email or password.')
            console.error('Login failed:', error)
        } finally{
            setIsLoading(false)
        }
    }

    return(
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Email</label>
                <input 
                    id="email" 
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}/>

                <label htmlFor="password">Password</label>
                <input 
                    id="password" 
                    type="password"
                    value = {password}
                    onChange={(event)=> setPassword(event.target.value)} />
                    {error && <p>{error}</p>}

                <button type="submit" disabled={isLoading}>{isLoading ? 'Logging in...' : 'Log in'}</button>
            </form>
        </div>
    )
}
export default Login