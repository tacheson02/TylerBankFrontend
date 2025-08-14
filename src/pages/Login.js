import React, { useState } from 'react'
import { FaPiggyBank, FaChevronRight } from 'react-icons/fa'
import Input from '../components/Input'

const Login = () => {
  /* Declares user as a state variable with an two properties, username and password that are empty strings by default.
    When setUser is called it updates the user object with the new values.
    (State variable holds data respresenting current condition of application, can change over time as response to user interaction) */
  const [user, setUser] = useState({
      username: '',
      password: '',
  })

  /* Runs ever time someone inputs information into an <input> tag
    Calls the set user to change the information in the target (username/psassword) to the value in <input> that matches */
  const handleInputChange = (e) => {
    setUser({...user, [e.target.name]: e.target.value})
  }

  /* Boolean to enable the button if user username & password are longer than 0 */
  const enableButton = user.username.length > 0 && user.password.length > 0
  
  /* Placeholder function for login, currently just alerts login successful */
  const login = () => {
    alert('Login successful')
  }

  /* Conditional styling for the button. If login button is disabled apply the second styling, if not then apply the first styling */
  const disabledStyle = !enableButton ? 'bg-blue-300 hover:bg-blue-300' : 'hover:bg-opacity-90 bg-blue-500'
  
  return (
  <main className='font-roboto flex flex-col w-screen sm:w-full md:w-screen lg:w-screen h-screen justify-center 
  items-center bg-gradient-to-r from-gray-300 to-white-500 relative'>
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
