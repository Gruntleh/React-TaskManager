import { Link, NavLink } from 'react-router'

export default function NavBar() {

    return (
        <header className="navbar">
            <Link to="/" className='brand'>Task Manager</Link>
            <nav>
                <NavLink className='navItem' to="/" end>Home</NavLink>
                <NavLink className='navItem' to="/AllTasks">All Tasks</NavLink>
                <NavLink className='navItem' to="/AddTasks">Add Tasks</NavLink>
                <NavLink className='navItem' to="/ModTasks">Modify Task</NavLink>
            </nav>
        </header>
    )
}