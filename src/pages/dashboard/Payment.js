import React from 'react'
import SectionContainer from "../../components/SectionContainer";
import {FaCreditCard, FaFileInvoice, FaMoneyBill} from "react-icons/fa";

const Payment = () => {
    return (
        <SectionContainer>
            <p className='font-bold text-gray-600'> Quick Payments</p>
            <div className='flex flex-col sm:flex-row gap-6'>
                <div className='bg-gray-100 flex-1 flex flex-col gap-4 p-6 border border-gray-200 rounded-lg hover:border-blue-500 hover:cursor-pointer text-gray-600'>
                    <FaMoneyBill size={50} color='blue' />
                    <p>Bills Payment</p>
                    <div className='flex flex-1 w-full justify-between text-sm'>
                        <p>Pay all your bills, subscriptions, utilities and more</p>
                    </div>
                </div>
                <div className='bg-gray-100 flex-1 flex flex-col gap-4 p-6 border border-gray-200 rounded-lg hover:border-blue-500 hover:cursor-pointer text-gray-600'>
                    <FaFileInvoice size={50} color='blue' />
                    <p>Invoice</p>
                    <div className='flex flex-1 w-full justify-between text-sm'>
                        <p>Pay all your bills, subscriptions, utilities and more</p>
                    </div>
                </div>
                <div className='bg-gray-100 flex-1 flex flex-col gap-4 p-6 border border-gray-200 rounded-lg hover:border-blue-500 hover:cursor-pointer text-gray-600'>
                    <FaCreditCard size={50} color='blue' />
                    <p>Cards</p>
                    <div className='flex flex-1 w-full justify-between text-sm'>
                        <p>Make payments using your card</p>
                    </div>
                </div>
            </div>
        </SectionContainer>
    )
}

export default Payment
