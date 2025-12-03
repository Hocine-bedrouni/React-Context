import {Link, NavLink} from "react-router-dom";

const Menu = () => {
    return (
        <nav className="navbar test navbar-expand-lg navbar-dark bg-dark">
            <Link className="navbar-brand text-info" to="/">Navbar</Link>
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav"
                    aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ml-auto">
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/">Docs </NavLink>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to="/tutorials">Tutorials</Link>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/community/">Community</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/content">ContentData</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/content2">Content2</NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Menu;