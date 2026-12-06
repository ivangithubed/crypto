import { Link } from "react-router-dom";



const Header = () => {
  return (
    <header >
      <nav className="top-nav">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>
    </header>
  )
}

export default Header