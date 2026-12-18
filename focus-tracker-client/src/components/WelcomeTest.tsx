import { useAuth } from "../context/AuthContext"

type WelcomeMessageProps = {
  name: string
}

function WelcomeTest({name}: WelcomeMessageProps){

    return(
        <div>
            <h2>Welcome, {name}</h2>
        </div>
    )
}
export default WelcomeTest