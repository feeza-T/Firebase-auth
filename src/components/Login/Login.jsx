
import React, { useContext } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';

const Login = () => {

  const {
    loginUser,
    googleLogin,
    facebookLogin
  } = useContext(AuthContext);


  const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log(email, password);

    try {
      const result = await loginUser(email, password);
      console.log(result.user);
    } catch (error) {
      console.log("Login failed:", error.message);
    }
  };


  const handleGoogleLogin = () => {
    googleLogin()
      .then(result => {
        console.log("Google user:", result.user);
      })
      .catch(error => {
        console.log("Google login failed:", error.message);
      });
  };


  const handleFacebookLogin = () => {
    facebookLogin()
      .then(result => {
        console.log("Facebook user:", result.user);
      })
      .catch(error => {
        console.log("Facebook login failed:", error.message);
      });
  };


  return (
    <div className='w-[40%] mx-auto min-w-[500px] py-10'>

      <form onSubmit={handleLogin}>

        <div>
          <p>Email</p>

          <input
            name='email'
            type="email"
            placeholder="Type here"
            className="input m-2"
          />
        </div>


        <div>
          <p>Password</p>

          <input
            name='password'
            type="password"
            placeholder="Type here"
            className="input m-2"
          />
        </div>


        <button
          type="submit"
          className="btn btn-primary"
        >
          Login
        </button>

      </form>


      <button
        onClick={handleGoogleLogin}
        className='btn btn-primary'
      >
        Google login
      </button>


      <button
        onClick={handleFacebookLogin}
        className='btn btn-primary'
      >
        Facebook login
      </button>

    </div>
  );
};

export default Login;

