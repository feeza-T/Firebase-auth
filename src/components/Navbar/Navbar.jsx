import React, { useContext } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../AuthProvider/AuthProvider';

const Navbar = ()=>{

  const {user ,logOut} = useContext(AuthContext);
  console.log(user)

  
    return(
      <div className="max-lg:collapse bg-base-200 lg:mb-48 shadow-sm w-full rounded-md">
  <input id="navbar-1-toggle" className="peer hidden" type="checkbox" />
  <label htmlFor="navbar-1-toggle" className="fixed inset-0 hidden max-lg:peer-checked:block"></label>
  <div className="collapse-title navbar">
    <div className="navbar-start">
      <label htmlFor="navbar-1-toggle" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></svg>
      </label>
      <button className="btn btn-ghost text-xl">daisyUI</button>
    </div>
    <div className="navbar-center hidden lg:flex">
      <ul className="menu menu-horizontal px-1">
        <li>
            <Link to="/">Home</Link>
        </li>
        <li>
            <Link to='/login'>Login</Link>
        </li>
          <li>
            <Link to='/register'>Register</Link>
        </li>

        {user && <li>
            <Link to='/about'>About</Link>
        </li>
         }
       
      </ul>
    </div>
    <div className="navbar-end">
      <a className='text-red-500'/>{user? <div>
        {user.email}
       <button onClick={() => logOut()}>Logout</button> 
    </div> : " "
}
    </div>

  </div>

  <div className="collapse-content lg:hidden z-1">
    <ul className="menu menu-horizontal px-1">
        <li>
            <Link to="/">Home</Link>
        </li>
        <li>
            <Link to='/login'>Login</Link>
        </li>
          <li>
            <Link to='/register'>Register</Link>
        </li>
      </ul>
  </div>
</div>
    )
}

export default Navbar ;