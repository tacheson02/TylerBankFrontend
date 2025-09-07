import React, {useEffect, useState} from 'react'
import SectionContainer from "../../components/SectionContainer";
import {FaExchangeAlt, FaPlus} from "react-icons/fa";
import {useLocation, useNavigate} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {fetchAccountList, resetAccountState} from "../../features/account/accountSlice";
import NewAccount from "../../components/account/NewAccount";
import WithdrawalForm from "../../components/account/WithdrawalForm";


const Account = () => {
    const location = useLocation()
    const currencyParams = new URLSearchParams(location.search)
    const accountList = useSelector(fetchAccountList)
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const currency = currencyParams.get('currency') || (accountList.length > 0 && accountList[0].code)
    const currentTabStyle = 'bg-white'
    const [currentAccount ,setCurrentAccount] = useState(null)

    const navigateCurrency = (code) => {
        navigate(`/dashboard/accounts?currency=${code}`)
    }
    const navigatePage  = (path) => {
        navigate(path)
    }

    const [showCreateAccountForm, setShowCreateAccountForm] = useState(false)
    const [showWithdrawalForm, setShowWithdrawalForm] = useState(false)

    const currentPageStyle = showCreateAccountForm || showWithdrawalForm ? 'hidden' : 'flex'

    useEffect(() => {
        setCurrentAccount(accountList.filter(acc => acc.code === currency)[0])
        dispatch(resetAccountState())
    }, [currency, accountList])

    return (
    <section>
        {showCreateAccountForm && <NewAccount setShowCreateAccountForm={setShowCreateAccountForm}/>}
        {showWithdrawalForm && <WithdrawalForm setShowWithdrawalForm={setShowWithdrawalForm}/>}
        <SectionContainer extraStyles={'overflow-x-auto items-center'}>
            <div className='w-full flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2'>
                <p className='font-bold text-gray-600 text-sm'>Accounts: {accountList.length}</p>
                <button className='flex items-center gap-2 bg-blue-500 text-sm text-white p-3 rounded-md hover:bg-blue-900 transition duration-500 ease-in-out'
                        onClick={() => setShowCreateAccountForm(true)}><FaPlus /><span>Create New Account</span></button>
            </div>
            {accountList.length > 0 && <div className='flex flex-col sm:flex-row sm:flex-wrap justify-center'>
                <div className='text-sm sm:text-xl p-2 bg-gray-200 rounded-xl flex gap-2'>
                    {accountList.map((acc, id) => <button key={id} className={`p-2 rounded-lg pt-2 pb-2 hover:bg-white
                     ${currency === acc.code ?  currentTabStyle : ''}`} onClick={() => navigateCurrency(acc.code)}>{acc.code}</button>)}
                </div>
            </div>}
            {currentAccount && <><div className='flex flex-col items-center object-cover gap-5 justify-center'>
                <img src={currentAccount.flag} className='w-30 h-10 rounded-md' />
                <p className='text-2xl font-bold text-gray-400'>Available balance</p>
                <p className='text-3xl font-bold text-gray-600'>{`${currentAccount.symbol} ${currentAccount.balance.toString().substring(0,8)}`}</p>
            </div>
            <div className='text-sm sm:text-xl p-2 rounded-xl flex gap-2'>
                <button className='p-2 rounded-xl bg-gray-50 pt-2 pb-2 hover:bg-gray-200'>Deposit</button>
                <button onClick={() => setShowWithdrawalForm(true)} className='p-2 rounded-xl bg-gray-50 pt-2 pb-2 hover:bg-gray-200'>Withdraw</button>
                <button onClick={() => navigatePage('/dashboard/convert')} className='p-2 rounded-xl bg-gray-50 pt-2 pb-2 hover:bg-gray-200'><FaExchangeAlt /> Convert</button>
            </div></>}
        </SectionContainer>
    </section>
    )
}

export default Account
