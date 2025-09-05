import React from 'react'
import {Link} from "react-router-dom";

const RegistrationSuccessful = () => {
  return (
    <section className='font-roboto bg-gradient-to-r from-gray-300 to-white-500 h-screen w-screen flex items-center justify-center'>
        <div className='flex flex-col gap-2'>
            <h1 className='text-4xl font-bold text-center'>Registration Successful</h1>
            <p1 className='text-center text-gray-600'>You can now login to your account <Link to={'/login'} className='text-blue-500'>Login</Link></p1>
        </div>
    </section>
  )
}

export default RegistrationSuccessful
