interface WelcomeProps {
username: string,
isPremium: boolean
}

const  Welcome= (props: WelcomeProps) => {
  return (
    <div>
      <p>{props.username}</p>
      <p>{props.isPremium}</p>
  {  props.isPremium ? "Welcome back, premium user!" : "Welcome, guest"}
    </div>
      
  )
}

export default Welcome
