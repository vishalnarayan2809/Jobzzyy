import { NavLink,Link } from "react-router-dom"

export default function Header(){
    const styles = {
        textDecoration: "underline",
        transform: "scale(1.1)",
        color: "#a7c6ed",
        transition: "transform 0.2s ease-in-out"
    }
    return <header>
            <Link to="/" className="logo">
            Jobzy
            </Link>
            <nav>
            <NavLink to="home"
            style={({isActive})=> isActive ? styles : null}
            >
            Home
            </NavLink>
            <NavLink to="bookmarks"
            style={({isActive})=> isActive ? styles : null}
            >
            Saved Jobs
            </NavLink>
            </nav>
            </header>
}