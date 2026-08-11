import React, { useContext } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';

const Login = ()=>{

    const { loginUser ,googleLogin ,setUser} = useContext(AuthContext);

     const handleLogin = (e) => {
        e.preventDefault()
     
        const email = e.target.email.value;
        const password = e.target.password.value;
       
        console.log(email,password);
        loginUser(email,password);
    }

    const handleGoogleLogin = () =>{
        googleLogin()
        .then (result => setUser(result.user))
    }

    return(
        <div className='w-[40%] mx-auto min-w-[500px] py-10'>
         <form onSubmit={handleLogin}>
           
             <div>
                <p>Email</p>
                <input name='email' type="text" placeholder="Type here" className="input m-2" />
            </div>
             <div>
                <p>Password</p>
                <input name='password' type="text" placeholder="Type here" className="input m-2" />
            </div>
          <button type="submit" className="btn btn-primary">
  Login
</button>
         </form>

         <button onClick={handleGoogleLogin} className='btn btn-primary'>Google login</button>
        </div>
    )
}

export default Login ;