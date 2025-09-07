import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from "react-redux";
import { createAccount, fetchAccountList, fetchAccountStatus, getAccounts, resetAccountState} from "../../features/account/accountSlice";
import {closeSpinner, openSpinner, showSpinner} from "../../features/page/pageSlice";
import Spinner from "../Spinner";
import {FaTimes} from "react-icons/fa";

const NewAccount = ({ setShowCreateAccountForm }) => {
    const dispatch = useDispatch()
    const status = useSelector(fetchAccountStatus)
    const enableSpinner = useSelector(showSpinner)
    const accountList = useSelector(fetchAccountList)
    const [currency, setCurrency] = useState('USD')

    const [accountType, setAccountType] = useState([
        {code: 'USD', symbol: '$', label: 'United States Dollar'},
        {code: 'EUR', symbol: '€', label: 'Euro'},
        {code: 'GBP', symbol: '£', label: 'British Pound'},
        {code: 'JPY', symbol: '¥', label: 'Japanese Yen'},
        {code: 'INR', symbol: '₹', label: 'Indian Rupee'},
        {code: 'CAD', symbol: '$', label: 'Canadian Dollar'},
        {code: 'CNY', symbol: '¥', label: 'Chinese Yuan'}
    ])

    const handleSelectChange = (e) => {
        setCurrency(e.target.value)
    }

    const accountTypeList = accountList.map((account) => account.code)

    const create = () => {
        const accountDetails = accountType.filter(acc => acc.code === currency)[0]
        dispatch(openSpinner())
        dispatch(createAccount(accountDetails))
        dispatch(getAccounts())
    }

    useEffect(() => {
        if (status === 'SUCCESS') {
            setTimeout(() => {
                dispatch(closeSpinner())
                setShowCreateAccountForm(false)
                dispatch(resetAccountState())
            }, 2000)
        }
        if (status === 'FAILED') {
            setTimeout(() => {
                dispatch(closeSpinner())
                dispatch(resetAccountState())
                alert('Error creating account, please try again')
            }, 2000)
        }
        const updateList = () => {
            const filteredList = accountType.filter(account => !accountTypeList.includes(account.code) ? account.code : null)
            setAccountType(filteredList)
            filteredList.length > 0 && setCurrency(filteredList[0].code)
        }
        updateList()
    }, [dispatch, status])

    useEffect(() => {
        dispatch(closeSpinner());
        dispatch(resetAccountState());
    }, [dispatch]);

    return (
        <section className='flex flex-col p-2 gap-8 sm:w-3/5 xl:w-2/5 sm:p-6 bg-white border rounded-xl absolute right-5 left-5 sm:left-auto h-2/5 mt-12'>
            <form className='p-2 w-full flex flex-col justify-between h-full relative'>
                {enableSpinner && <Spinner />}
                <button className='absolute top-1 right-2' type='button' onClick={() => setShowCreateAccountForm(false)}><FaTimes/></button>
                <div className='flex flex-col gap-4'>
                    <label>Choose Currency Type</label>
                    <select className='flex w-full border border-blue-500 p-3 rounded-md focus:border-yellow-400 leading-none gap-4' value={currency} onChange={handleSelectChange}>
                        {accountType.map(type => (
                            <option key={type.code} value={type.code}>{type.label}</option>
                        ))}
                    </select>
                </div>
                <button type='button' onClick={create} className='bg-blue-500 p-2 rounded-xl text-white font-bold mt-2 hover:bg-opacity-90 transition-all'>Create Bank Account</button>
            </form>
        </section>
    );
};

export default NewAccount;