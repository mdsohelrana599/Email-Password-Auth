import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../Firebase/firebase.init";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Register = () => {
  const [succeess, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const name = e.target.name.value;
    const photo = e.target.photo.value;
    const terms = e.target.terms.checked;
    console.log("register clicked", email, password, terms, name, photo);

    const passwordPattern = /^.{6,}$/;
    const casePattern = /^(?=.*[a-z])(?=.*[A-Z]).+$/;

    if (!passwordPattern.test(password)) {
      console.log("dident match");
      setError("Passeord must be at least 6 characters longer.");
      return;
    } else if (!casePattern.test(password)) {
      setError(
        "password must contain at least one (A)uppercase Letter, one (a)Lowercase Letter."
      );
      return;
    }

    setError("");
    setSuccess(false);

    if (!terms) {
      setError("Please accept our trems and conditions");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        setSuccess(true);
        e.target.reset();

        //update user profile
        const profile = {
          displayName: name,
          photoURL: photo
        }
        updateProfile(result.user, profile)
        .then(() =>{})
        .then()
       
        // sendEmailVerification
        sendEmailVerification(result.user)
        .then(() =>{
          alert('Please verify your email address')
        })
      })
      .catch((error) => {
        console.log(error);
        setError(error.message);
      });
  };

  const handleToggelPasswordShoe = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <>
      <div className="card bg-base-100 w-full mx-auto my-20 max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <h1 className="text-4xl font-bold py-3">Register now!</h1>
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">

              <label className="label">Name</label>
              <input
                type="text"
                className="input"
                placeholder="Your Name"
                name="name"
                required
              />

              <label className="label">Photo URL</label>
              <input
                type="text"
                className="input"
                placeholder="Photo URL"
                name="photo"
                required
              />

              <label className="label">Email</label>
              <input
                type="email"
                className="input"
                placeholder="Email"
                name="email"
                required
              />


              <label className="label">Password</label>
              <div className=" relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className="input"
                  placeholder="Password"
                  name="password"
                  required
                />

                <button
                  onClick={handleToggelPasswordShoe}
                  className="btn btn-xs absolute top-2 right-5"
                >
                  {showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
                </button>
              </div>
              {
                <label class="label">
                  <input type="checkbox" name="terms" class="checkbox" />
                  Accept Our Terms and Conditions
                </label>
              }
              
              <button className="btn btn-neutral mt-4">Register</button>
            </fieldset>
            {succeess && (
              <p className="text-green-600">Registration successful!</p>
            )}
            {error && <p className="text-red-500">{error}</p>}
          </form>
          <p>Already Have an account? Please <Link className=" text-blue-500 underline font-semibold" to='/login'>Login</Link></p>
        </div>
      </div>
    </>
  );
};

export default Register;
