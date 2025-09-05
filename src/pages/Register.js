import React, {useEffect, useState} from 'react'
import Input from '../components/Input'
import validateUser from '../helper/register/validateUser'
import {useDispatch, useSelector} from "react-redux";
import {fetchUserStatus, registerUser, resetStatus} from "../features/user/userSlice";
import Spinner from "../components/Spinner";
import {closeSpinner, openSpinner, showSpinner} from "../features/page/pageSlice";
import {useNavigate} from "react-router-dom";

const Register = () => {
    const dispatch = useDispatch()
    const status = useSelector(fetchUserStatus)
    const enableSpinner = useSelector(showSpinner)
    const navigate = useNavigate()

    // User object with all the fields
    const [user, setUser] = useState({
        firstname: '',
        lastname: '',
        username: '',
        password: '',
        confirmPassword: '',
        tel: '',
        gender: '',
        dob: ''
    })

    // Function to update the user object when the user changes the input
    const handleInputChange = (e) => {
        setUser({...user, [e.target.name]: e.target.value})
    }

    // Sign up function, goes through validation and then dispatches the registerUser action
    const signUp = async (e) => {
        e.preventDefault()

        const validateResults = validateUser(user);

        if(validateResults.hasErrors) {
            setErrors(validateResults.errors);
        } else {
            setErrors({});
            dispatch(openSpinner())
            dispatch(registerUser(user))
        }
    }

    const [errors, setErrors] = useState({status: false})
    const errorStyle = (fieldname) => errors[fieldname] ? 'text-red-500' : ''
    const disableButton = !user.username || !user.lastname || !user.firstname || !user.password || !user.confirmPassword || !user.tel || !user.gender || !user.dob
    const disabledStyle = disableButton ? 'bg-blue-300 hover:bg-blue-300' : 'hover:bg-opacity-90 bg-blue-500'

    // useEffect hook to check if registration was successful
    useEffect(() => {
        if(status === 'SUCCESS') {
            setTimeout(() => {
                dispatch(resetStatus())
                dispatch(closeSpinner())
                navigate('/successful')
            }, 2000)
        }
        if(status === 'FAILED') {
            setTimeout(() => {
                alert('Error signing up, please try again')
                dispatch(resetStatus())
                dispatch(closeSpinner())
            }, 2000)
        }
    }, [dispatch, navigate, status])

  return (
    <main className='font-roboto flex flex-col w-full min-h-screen justify-center items-center
    bg-gradient-to-r from-gray-300 to-white-500 pb-8 relative'>
      {enableSpinner && <Spinner />}
      <section className='flex flex-col justify-center p-2 w-full gap-8 items-center sm:w-3/5 xl:w-2/5 sm:p-6'>
        <h1 className='text-xl font-bold'>Tyler Bank</h1>
        <form className='flex flex-col sm:min-width-500 flex-1 w-full gap-3 bg-white p-5 rounded-md'>
          <h2 className='md font-bold'>Create your account</h2>
          <div className='flex flex-row flex-1 w-full gap-6'>
            <Input inputProp={{
              field: "firstname", label: "First Name", placeholder: " Enter First Name",
              type: "text", value: user.firstname, onChange: handleInputChange,
            }}/>
            <Input inputProp={{
              field: "lastname", label: "Last Name", placeholder: " Enter Last Name",
              type: "text", value: user.lastname, onChange: handleInputChange,
            }}/>
          </div>
          {errors.firstname && <p className='text-red-500 text-sm mt-1'>{errors.firstname}</p>}
          {errors.lastname && <p className='text-red-500 text-sm mt-1'>{errors.lastname}</p>}
          <Input inputProp={{
            field: "username", label: "Email", placeholder: " Enter Email",
            type: "email", value: user.email, onChange: handleInputChange,
          }}/>
          {errors.username && <p className='text-red-500 text-sm mt-1'>{errors.username}</p>}
          <Input inputProp={{
            field: "tel", label: "Telephone", placeholder: " Ex: +17041239876",
            type: "text", value: user.tel, onChange: handleInputChange,
          }}/>
          {errors.tel && <p className='text-red-500 text-sm mt-1'>{errors.tel}</p>}
          <div className='flex flex-col gap-1 flex-1 w-full mt-2'>
            <label htmlFor='gender'>Gender <span className={errorStyle('gender')}>*</span></label>
            <select value={user.gender} name='gender' onChange={handleInputChange}
            className='flex w-full border border-blue-500 p-3 rounded-md focus:border-yellow-400 leading-none'
            required >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <Input inputProp={{
            field: "dob", label: "Date of Birth", placeholder: "",
            type: "date", value: user.dob, onChange: handleInputChange,
          }}/>
            {errors.dob && <p className='text-red-500 text-sm mt-1'>{errors.dob}</p>}
          <div className='flex flex-row flex-1 gap-6'>
            <Input inputProp={{
              field: "password", label: "Password", placeholder: " Enter Password",
              type: "password", value: user.password, onChange: handleInputChange,
            }}/>
            <Input inputProp={{
              field: "confirmPassword", label: "Confirm Password", placeholder: " Confirm Password",
              type: "password", value: user.confirmPassword, onChange: handleInputChange,
            }}/>
          </div>
          {errors.confirmPassword && <p className='text-red-500 text-sm mt-1'>{errors.confirmPassword}</p>}
          {errors.password && <p className='text-red-500 text-sm mt-1'>{errors.password}</p>}
          <button disabled={disableButton} onClick={signUp} type='button'
          className={`${disabledStyle} p-2 rounded-xl text-white font-bold mt-2 transition-all`}>SIGN UP</button>
        </form>
        <p>Have an account? <a href='/login' className='underline text-blue-500'>Login</a></p>
      </section>
    </main>
  )
}

export default Register
