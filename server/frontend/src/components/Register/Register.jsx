import React, { useState } from "react";
import "./Register.css";
import user_icon from "../assets/person.png"
import email_icon from "../assets/email.png"
import password_icon from "../assets/password.png"
import close_icon from "../assets/close.png"

const Register = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isRegistered, setIsRegistered] = useState(false);
  const goHome = () => {
    window.location.href = window.location.origin;
  }
  const close = () => {
    window.location.href = window.location.origin;
  }
  const register = async (e) => {
    e.preventDefault();
    let register_url_with_port = window.location.origin + "/djangoapp/register";
    const res = await fetch(register_url_with_port, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        "userName": userName,
        "password": password,
        "firstName": firstName,
        "lastName": lastName,
        "email": email
      }),
    });
    const json = await res.json();
    if (json.userName) {
      sessionStorage.setItem("username", json.userName);
      sessionStorage.setItem("auth", json.status);
      setIsRegistered(true);
    } else if (json.error) {
      setErrorMessage(json.error);
    }
  };
  if (isRegistered) {
    return (
      <div className="register_container">
        <div className="header">
          <span className="text">Registration Successful</span>
          <div className="underline"></div>
        </div>
        <button className="submit" onClick={goHome}>Go to Home</button>
      </div>
    )
  }
  return (
    <div className="register_container" style={{ width: "50%" }}>
      <div className="header">
        <span className="text">SignUp</span>
        <div className="underline"></div>
      </div>
      <form onSubmit={register}>
        <div className="inputs">
          <div className="input">
            <img src={user_icon} className="img_icon" alt="Username" />
            <input type="text" name="username" placeholder="Username" className="input_field" value={userName} onChange={(e) => setUserName(e.target.value)} />
          </div>
          <div className="input">
            <img src={email_icon} className="img_icon" alt="Email" />
            <input type="email" name="email" placeholder="Email" className="input_field" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="input">
            <img src={user_icon} className="img_icon" alt="First Name" />
            <input type="text" name="firstName" placeholder="First Name" className="input_field" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div className="input">
            <img src={user_icon} className="img_icon" alt="Last Name" />
            <input type="text" name="lastName" placeholder="Last Name" className="input_field" value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>
          <div className="input">
            <img src={password_icon} className="img_icon" alt="Password" />
            <input type="password" name="password" placeholder="Password" className="input_field" value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
        </div>
        <div className="submit_container">
          <button className="submit" type="submit">Register</button>
        </div>
      </form>
      <div className="signup">
        <span>Already have an account? <a href="/login">Login</a></span>
      </div>
      <div className="error_message">{errorMessage}</div>
      <img src={close_icon} className="close_icon" alt="Close" onClick={close} />
    </div>
  )
}
export default Register;
