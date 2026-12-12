import ProductCard from "../../Typescript Exercises/Exercise 07/ProductCard"
import Welcome from "../../Typescript Exercises/Exercise 07/Welcome"

function App() {
  return (
 <>
<Welcome username="Nur Abdi" isPremium={true} />
<ProductCard name="Ali" price={34.75}/>
 </>
  )
}

export default App
