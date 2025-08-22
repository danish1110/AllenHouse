import { Link } from "react-router-dom"
import NavBar from "../components/myNav"

function Home()
{

  return (
    <>        
        <h1>Home Component</h1>
        <Link to="/about">About Us </Link>
    </>
  )

}

export default Home