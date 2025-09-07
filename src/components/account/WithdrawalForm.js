import React, {useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from "react-redux";
import {
    fetchAccountList, fetchAccountStatus, fetchRecipient, getAccounts, getRecipient,
    resetAccountState, resetRecipient, transferFunds
} from "../../features/account/accountSlice";
import {closeSpinner, openSpinner, showSpinner} from "../../features/page/pageSlice";
import Spinner from "../Spinner";
import {FaTimes} from "react-icons/fa";

const WithdrawalForm = ({setShowWithdrawalForm}) => {

    const dispatch = useDispatch()
    const accountList = useSelector(fetchAccountList)
    const status = useSelector(fetchAccountStatus)
    const recipient = useSelector(fetchRecipient)
    const enableSpinner = useSelector(showSpinner)

    const [transactionInfo, setTransactionInfo] = useState({
        amount: '',
        recipientAccountNumber: '',
        code: 'USD',
    })

    const disableInputs = useMemo(() => !recipient, [recipient])

    const [fromAccount, setFromAccount] = useState(accountList.filter(acc => acc.code === 'USD')[0])

    const findRecipient = () => {
        dispatch(openSpinner())
        dispatch(getRecipient(transactionInfo))
    }

    const handleInputChange = (e) => {
        setTransactionInfo({...transactionInfo, [e.target.name]: e.target.value})
        if(e.target.name === "code") setFromAccount(accountList.filter(acc => acc.code === e.target.value)[0])
        if(e.target.name === "recipientAccountNumber") handleRecipientAccountChange(e)
    }
    const handleRecipientAccountChange = (e) => {
        if(e.target.value.toString().length === 10) {
            dispatch(openSpinner())
            dispatch(getRecipient({...transactionInfo, recipientAccountNumber: e.target.value}))
            return
        }
        dispatch(resetRecipient())
    }
    const closeWithdrawalForm = () => {
        dispatch(resetRecipient())
        setShowWithdrawalForm(false)
    }
    const transfer =  () => {
        if(transactionInfo.amount > fromAccount.balance) {
            alert('Insufficient funds')
            return
        }
        console.log(JSON.stringify(transactionInfo))
        dispatch(openSpinner())
        dispatch(transferFunds(transactionInfo))
        dispatch(getAccounts())
        setTimeout(() => closeWithdrawalForm(), 2000)
    }

    useEffect(() => {
        if(status === 'SUCCESS') {
            console.log('Status of transaction:' + status)
            setTimeout(() => {
                dispatch(closeSpinner())
                dispatch(resetAccountState())
            }, 2000)
        }
        if(status === 'FAILED') {
            setTimeout(() => {
                dispatch(closeSpinner())
                dispatch(resetAccountState())
            }, 2000)
        }
    }, [dispatch, status])




    return (
        <section className='flex flex-col p-2 gap-8 sm:w-3/5 xl:w-2/5 sm:p-6 h-3/5 bg-white border rounded-xl absolute right-5 left-5 sm:left-auto sm:h-[550px] mt-12'>
            <form className='p-2 w-full flex flex-col justify-between h-full relative'>
                {enableSpinner && <Spinner />}
                <button className='absolute top-1 right-2' type='button' onClick={closeWithdrawalForm}><FaTimes /></button>
                <div className='flex flex-col gap-4'>
                    <label>Withdraw Your Funds</label>
                </div>
                <div className='flex flex-col gap-4'>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='from' className='w-full flex justify-between'><span>Select Account</span>
                            <span className='text-sm mt-1'>Balance {fromAccount && fromAccount.symbol}{fromAccount && fromAccount.balance}</span></label>
                        <select id='from' name='code' value={transactionInfo.code} className='bg-gray-200 h-full p-2 lg:p-3 rounded-md' onChange={handleInputChange}>
                            {accountList.map(acc => (
                                <option key={acc.code} value={acc.code}>{acc.code}</option>
                            ))}
                        </select>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='bank' className='w-full flex justify-between'>Select Bank</label>
                        <select id='bank' className='bg-gray-200 h-full p-2 lg:p-3 rounded-md'>
                            <option>Tyler Bank</option>
                        </select>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='amount' className=''>Recipient Account Number</label>
                        <div className='flex flex-1'>
                            <input
                                type='number'
                                name='recipientAccountNumber'
                                value={transactionInfo.recipientAccountNumber}
                                onChange={handleInputChange}
                                className='flex-1 p-2 lg:p-3 border-gray-200 border-2 rounded-md'
                                placeholder='Please enter account number'
                            />
                            <button type='button' onClick={findRecipient} className='p-2'>
                                Find Recipient
                            </button>
                        </div>
                        {recipient && <p className='text-sm text-blue-500 pl-2'>{recipient.accountName}</p>}
                    </div>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='amount' className=''>Amount</label>
                        <input name="amount" id="amount" value={transactionInfo.amount} onChange={handleInputChange} disabled={disableInputs}
                        type='number' placeholder='Please enter amount' className='flex-1 p-2 lg:p-3 border-gray-200 border-2 rounded-md' />
                        <p className='text-[12px] flex-1 w-full flex justify-end'>You'll be charged {`${fromAccount.symbol} ${transactionInfo.amount} * 0.01`}</p>
                    </div>
                </div>
                <button disabled={transactionInfo.amount > fromAccount.balance || transactionInfo.amount <= 0} value={transactionInfo.amount} onClick={transfer}
                type="button" className='bg-blue-500 p-2 rounded-xl text-white font-bold mt-2 hover:bg-opacity-90 transition-all'>Withdrawal</button>
            </form>
        </section>
    );
};

export default WithdrawalForm;