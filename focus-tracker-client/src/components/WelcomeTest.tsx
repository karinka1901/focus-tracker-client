type WelcomeMessageProps = {
  name: string
}

function WelcomeTest({name}: WelcomeMessageProps){
    return(
        <div>
            <h2>Welcome Test, {name}</h2>
        </div>
    )
}
export default WelcomeTest