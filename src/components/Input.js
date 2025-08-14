import React from 'react'

const Input = ( { inputProp } ) => {
  return (
    /* Second element in the column. Creates a new flex column for child elements with a small gap and margins*/
    <div className='flex flex-col gap-1 flex-1 w-full mt-2'>
          <label htmlFor={inputProp.field} className='block'>{inputProp.label}</label>
          {/* Input box for the password. Placeholder holds text before user enters value. Type gives validation or features per type(hiding password). ID matches it to the label.
            Name identifies it for the input. Value ties the username to the user variable. OnChange calls the handleInputChange function when there is change in the value.
            Styling consists of some borders*/}
          <input 
            placeholder={inputProp.placeholder}
            type={inputProp.type}
            id={inputProp.field}
            className='flex w-full border border-blue-500 p-3 rounded-md focus:border-yellow-400 leading-none'
            required
            name={inputProp.field}
            value={inputProp.value}
            onChange={inputProp.onChange}  
          />
    </div>
  )
}

export default Input
