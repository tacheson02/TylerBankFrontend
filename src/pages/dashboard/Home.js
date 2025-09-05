import React, {useEffect} from 'react'
import SectionContainer from "../../components/SectionContainer";
import {fetchAccountList, getAccounts} from "../../features/account/accountSlice";
import {useDispatch, useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import Payment from "./Payment";

const Home = () => {
    const accountList = useSelector(fetchAccountList)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    // const navigateCurrency = (code) => {
    //     navigate(`/dashboard/currency/${code}`)
    // }
    //onClick={() => navigateCurrency(acc.code)}

    const AccountItem = ({acc}) =>
        <div className={`bg-gray-100 flex flex-1 sm:min-w-[200px] sm:max-w-[300px] flex-col gap-4 p-6 border border-gray-200 rounded-lg hover:border-blue-500 hover:cursor-pointer text-gray-600 transform transition duration-500 ease-in-out hover:translate-x-2`}
             >
            <img className='w-full h-full object-cover' src={acc.flag}/>
            <p className='text-sm'>{acc.label}</p>
            <div className='flex flex-1 w-full justify-between'>
                <p>{acc.symbol}{(acc.balance || 0).toString().substring(0,8)}</p>
                <p>{acc.code}</p>
            </div>
        </div>

    useEffect(() => {
        dispatch(getAccounts())
    }, [dispatch])

    return (
    <>
        <SectionContainer extraStyles={'overflow-x-auto'}>
            <p className='font-bold text-gray-600'>Accounts & Balances</p>
            <div className='flex flex-col sm:flex-row gap-6 sm:flex-wrap'>
                {
                    accountList.map((acc, id) => <AccountItem acc={acc} key={id}/>)
                }
            </div>
        </SectionContainer>
        <Payment></Payment>
    </>
  )
}

export default Home
