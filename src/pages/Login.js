import React, {useEffect, useState} from 'react'
import { FaPiggyBank, FaChevronRight } from 'react-icons/fa'
import Input from '../components/Input'
import {useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {authenticateUser, fetchUserStatus, resetStatus} from "../features/user/userSlice";
import {closeSpinner, openSpinner, showSpinner} from "../features/page/pageSlice";
import Spinner from "../components/Spinner";

const Login = () => {
    /* Declares user as a state variable with an two properties, username and password that are empty strings by default.
    When setUser is called it updates the user object with the new values.
    (State variable holds data representing current condition of application, can change over time as response to user interaction) */
    const [user, setUser] = useState({
        username: '',
        password: '',
    })

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const status = useSelector(fetchUserStatus)
    const enableSpinner = useSelector(showSpinner)

    /* Runs every time someone inputs information into an <input> tag
    Calls the set user to change the information in the target (username/password) to the value in <input> that matches */
    const handleInputChange = (e) => {
        setUser({...user, [e.target.name]: e.target.value})
    }
  
    // Placeholder function for login, currently just alerts login successful
    const login = () => {
        dispatch(openSpinner())
        dispatch(authenticateUser(user))
    }

    const enableButton = user.username.length > 0 && user.password.length > 0
    const disabledStyle = !enableButton ? 'bg-blue-300 hover:bg-blue-300' : 'hover:bg-opacity-90 bg-blue-500'

    // useEffect hook to check if login was successful
    useEffect(() => {
        if(status === 'SUCCESS') {
            setTimeout(() => {
                dispatch(resetStatus())
                dispatch(closeSpinner())
                navigate('/dashboard')
            }, 2000)
        }
        if(status === 'FAILED') {
            setTimeout(() => {
                alert('Invalid login credentials, please try again')
                dispatch(resetStatus())
                dispatch(closeSpinner())
            }, 2000)
        }
    }, [dispatch, navigate, status])

  return (
  <main className='font-roboto flex flex-col w-screen sm:w-full md:w-screen lg:w-screen h-screen justify-center items-center bg-gradient-to-r from-gray-300 to-white-500 relative'>
      {enableSpinner && <Spinner />}
      <section className ='flex flex-col justify-center p-2 w-full gap-8 items-center sm:w-3/5 xl:w-2/5 sm:p-6'>
      <h1 className='text-xl font-bold flex flex-col items-center'>
        <FaPiggyBank size={40}/>
        Tyler Bank
      </h1>
      <form className='flex flex-col sm:min-w-500 flex-1 w-full gap-4 bg-white p-5 rounded-md'>
        <h2>Login in to your account</h2>
        <Input inputProp={{
          field: "username", label: "Email", placeholder: " Enter Email",
          type: "email", value: user.username, onChange: handleInputChange
        }} />
        <Input inputProp={{
          field: "password", label: "Password", placeholder: " Enter Password",
          type: "password", value: user.password, onChange: handleInputChange
        }} />
        <a className='underline text-blue-500 flex items-center' href='/'>Forgot Password <FaChevronRight /></a>
        <button disabled={!enableButton} onClick={login} type="button" className={`${disabledStyle} p-2 rounded-xl text-white font-bold mt-2 transition-all`}>Login</button>
      </form>
      <p>Don't have an account? <a href='/register' className='underline text-blue-500'>Create one</a></p>
    </section>
  </main>
  )
}

export default Login
