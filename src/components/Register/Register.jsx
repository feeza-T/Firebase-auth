import React, { useContext, useState } from 'react';
import { AuthContext } from '../AuthProvider/AuthProvider';

const Register = () => {
    const { registerUser,setUser } = useContext(AuthContext);
    const [error, setError] = useState('');
    const [emailError, setEmailError] = useState("")

    const handleRegister = (e) => {
        e.preventDefault();

        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const confirmPassword = e.target.confirmPassword.value;

        if(!/@gmail.com$/.test(email)){
            setEmailError("Email muset end with @gmail.com");
            return ;
        }

        if (password.length < 6) {
            setError("Must be 6 characters");
            return;
        }


        else if (password !== confirmPassword) {
            setError("Passwords did not match!");
            return;
        }

        setError('');
        setEmailError('');

        console.log(name, photo, email, password, confirmPassword);

        registerUser(email, password)
            .then(result => setUser(result.user) )
            .catch(error => setError(error.message.split("/")[1])
               
            );
    };

    return (
        <div className='w-[40%] mx-auto min-w-[500px]'>
            <form onSubmit={handleRegister}>

                <div>
                    <p>Name</p>
                    <input
                        name='name'
                        type="text"
                        placeholder="Type here"
                        className="input m-2"
                    />
                </div>

                <div>
                    <p>Photo</p>
                    <input
                        name='photo'
                        type="text"
                        placeholder="Type here"
                        className="input m-2"
                    />
                </div>

                <div>
                    <p>Email</p>
                    <input
                        name='email'
                        type="email"
                        placeholder="Type here"
                        className="input m-2"
                    />
                </div>
                {emailError && <small className='text-red-600'>{emailError}</small>}

                <div>
                    <p>Password</p>
                    <input
                        name='password'
                        type="password"
                        placeholder="Type here"
                        className="input m-2"
                    />
                </div>

                <div>
                    <p>Confirm Password</p>
                    <input
                        name='confirmPassword'
                        type="password"
                        placeholder="Type here"
                        className="input m-2"
                    />
                </div>

                {error && <p className="text-red-500">{error}</p>}

                <button type="submit" className="btn btn-primary">
                    Register
                </button>

            </form>
        </div>
    );
};

export default Register;