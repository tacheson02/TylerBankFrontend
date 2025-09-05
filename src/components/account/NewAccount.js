import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from "react-redux";
import { createAccount, fetchAccountList, fetchAccountStatus, getAccounts, resetAccountState} from "../../features/account/accountSlice";
import {closeSpinner, openSpinner, showSpinner} from "../../features/page/pageSlice";
import Spinner from "../Spinner";

const NewAccount = ({ setShowCreateAccountForm }) => {
    const dispatch = useDispatch()
    const status = useSelector(fetchAccountStatus)
    const enableSpinner = useSelector(showSpinner)
    const accountList = useSelector(fetchAccountList)
    const [currency, setCurrency] = useState('USD')
    const [accountType, setAccountType] = useState([
        {code: 'USD', symbol: '$', label: 'United States Dollar'},
        {code: 'USD', symbol: '$', label: 'United States Dollar'},
        {code: 'USD', symbol: '$', label: 'United States Dollar'},
        {code: 'USD', symbol: '$', label: 'United States Dollar'},
        {code: 'USD', symbol: '$', label: 'United States Dollar'},
        {code: 'USD', symbol: '$', label: 'United States Dollar'},
        {code: 'USD', symbol: '$', label: 'United States Dollar'}
    ])
    const handleSelectchange = (e) => {
        setCurrency(e.target.value)
    }
    const accountTypeList = accountsList.map((account) => account.code)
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
                dispatch(resetAccountState)
            }, 3000)
        }
        if (status === 'FAILED') {
            setTimeout(() => {
                dispatch(closeSpinner())
                dispatch(resetAccountState)
                alert('Error creating account, please try again')
            }, 3000)
        }
        const updateList = () => {
            const filteredList = accountType.filter(account => !accountTypeList.includes(account.code) ? account.code : null)
            setAccountType(filteredList)
            filteredList.length > 0 && setCurrency(filteredList[0].code)
        }
    }, [dispatch, status])



    return (
        <section className='flex flex-col p-2 gap-8 sm:w-3/5 xl:w-2/5 sm:p-6 bg-white border rounded-xl absolute right-5 left-5 sm:keft-auto h-2/5 mt-12'>
            <form className='p-2 w-full flex flex-col justify-between h-full relative'>
                {enableSpinner && <Spinner />}
                <button className='absolute top-1 right-2' type='button' onClick={() => setShowCreateAccountForm(false)}><FaTimes/></button>
            </form>
        </section>
    );
};

export default NewAccount;