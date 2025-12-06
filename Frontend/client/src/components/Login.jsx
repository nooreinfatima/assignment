import React, {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import "../styles/Login.css"
const Login = ({alert, showAlert}) => {

  const [userLogin, setUserLogin] = useState({
    email: '',
    psw: ''
  });

let navigate = useNavigate();

  const onChangeHandler = (e)=>{
    setUserLogin({
      ...userLogin,
      [e.target.name]: e.target.value
    })
  };

  const onSubmitHandler = async (e)=>{
    try {
      e.preventDefault();
      const {data} = await axios.post('http://localhost:5000/api/user/login', userLogin);
      if(data.status){
        console.log(data);
        console.log(data.status);
        showAlert({
          type: "success",
          msg: data.status
        });
        localStorage.setItem("token", data.token);
        navigate('/landingpage');
      } else {
        showAlert({
          type: "danger",
          msg: data.error
        })
      }
    } catch (error) {
      console.log(error);


      if(localStorage.getItem("token")){
        localStorage.removeItem("token");
      }

      showAlert({
        type: "danger",
        msg: error.response.data.error
      })
    }
  }


  return (
    <>
    <div>
        <div>
          <Alert alert={alert}/>
          <form onSubmit={onSubmitHandler}>
            <div className="container">
              <p>Please fill this form to Login</p>
              <hr />

              
              <label htmlFor="email">
                <b>Email</b>
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                id="email"
                name="email"
                required
                onChange={onChangeHandler}
              />

              

              <label htmlFor="psw">
                <b>Password</b>
              </label>
              <input
                type="password"
                placeholder="Enter Password"
                id="psw"
                name="psw"
                required
                onChange={onChangeHandler}
              />


              <hr />

              <p>
                By creating an account you agree to our{" "}
                <i>
                  <a href="#">Terms & Privacy</a>
                </i>
              </p>

              <center>
                <button type="submit" className="register-btn">
                  Login
                </button>
              </center>
            </div>

            <div className="container signin">
                <p>
                    Don't have an account? <Link to="/register">Register</Link>
                </p>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default Login