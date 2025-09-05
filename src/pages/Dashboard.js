import React from 'react'
import Header from '../components/dashboard/Header'
import Navbar from '../components/dashboard/Navbar'
import {Route, Routes} from "react-router-dom";
import Home from "./dashboard/Home";
import Account from "./dashboard/Account";
import Card from "./dashboard/Card";
import Convert from "./dashboard/Convert";
import Payment from "./dashboard/Payment";
import Profile from "./dashboard/Profile";
import Settings from "./dashboard/Settings";
import Transaction from "./dashboard/Transaction";

const Dashboard = () => {
  return (
    <main className='font-roboto lg:ml-250'>
        <section className='font roboto flex flex-row w-full min-h-screen bg-gradient-to-r from-gray-300 to-white-500 overflow-x-hidden relative'>
            <Navbar />
            <Header />
            <section className='z-10 relative flex-1 pt-12 p-2 sm:p-6 w-full sm:mt-6'>
                <Routes>
                    <Route path='/' element={<Home />}/>
                    <Route path='/accounts' element={<Account />}/>
                    <Route path='/cards' element={<Card />}/>
                    <Route path='/convert' element={<Convert />}/>
                    <Route path='/payments' element={<Payment />}/>
                    <Route path='/profile' element={<Profile />}/>
                    <Route path='/settings' element={<Settings />}/>
                    <Route path='/transactions' element={<Transaction />}/>
                </Routes>
            </section>
        </section>
    </main>
  )
}

export default Dashboard
