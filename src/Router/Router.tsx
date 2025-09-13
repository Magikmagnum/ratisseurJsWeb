import React from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Login from '../pages/Login/Login';
import Home from '../pages/Home/Home';
import Register from '../pages/Register/Register';
import Catalog from '../pages/Catalog/Catalog';
import Desks from '../pages/Desks/Desks';
import View from '../pages/Desks/View';
import Logout from '../pages/Logout/Logout';
import Settings from '../pages/Settings/Settings';
import SkillClient from '../pages/SkillClient/SkillClient';
import MetroRegister from '../pages/MetroRegister/MetroRegister';
import Reset from '../pages/Reset/Reset';

import { StoreType } from "../store/store";

const Router = () => {


    const is_auth = useSelector((state: StoreType) => state?.auth?.state)
    const is_register = useSelector((state: StoreType) => state?.register?.state)

    const defaultRoute = (): string => {
        if (is_auth) {
            if (is_register) {
                return "/catalog"
            }
            return "/metroregister"
        } else {
            return "/login"
        }
    }


    return (
        <Routes>
            {!is_auth && (
                <>
                    {/* <Route path='/' element={<Home />} /> */}
                    <Route path='/login' element={<Login />} />
                    <Route path='/register' element={<Register />} />
                    <Route path='/reset' element={<Reset />} />
                </>
            )}
            {is_auth && (
                <>
                    {(!is_register &&
                        <>
                            <Route path='/metroregister' element={<MetroRegister />} />
                        </>
                    )}

                    {(is_register &&
                        <>
                            <Route path='/desks' element={<Desks />} />
                            <Route path='/view' element={<View />} />
                            <Route path='/catalog' element={<Catalog />} />
                            <Route path='/settings' element={<Settings />} />
                            <Route path='/skillClient' element={<SkillClient />} />
                        </>
                    )}
                    <Route path='/logout' element={<Logout />} />
                </>
            )}
            <Route path='*' element={<Navigate to={defaultRoute()} />} />
        </Routes>
    );
};

export default Router;