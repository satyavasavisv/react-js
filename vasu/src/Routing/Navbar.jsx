import React from 'react'
import { NavLink } from 'react-router-dom'

import { useNavigate } from 'react-router-dom'
function Navbar() {
    //const navigate = useNavigate();
    return (
        <div className='navbar'>
            <h1>MEMES Page</h1>
            <ul>
                <NavLink to='/'><li>Login</li></NavLink>
                <NavLink to='/Body'><li>Body</li></NavLink>
                <NavLink to='/About'><li>About</li></NavLink>
                <NavLink to='/Footer'><li>Footer</li></NavLink>

            </ul>
            </div>
    )
}

export default Navbar;