import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { toggleAuth } from "../../store/authSlice";
import { editIdentity } from "../../store/identitySlice";
import { editContact } from "../../store/contactSlice";
import { toggleRegister } from "../../store/registerSlice";


const Logout = () => {

    const dispatch = useDispatch()

    const __handleLogout = () => {
        dispatch(toggleAuth(false));
        dispatch(editIdentity(false));
        dispatch(editContact(false));
        dispatch(toggleRegister(null));
    }

    useEffect(() => {
        __handleLogout()
    })

    return (
        <></>
    )
}

export default Logout;