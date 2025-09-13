import React, { useState, useEffect } from 'react'
import Loader from '../../components/Loader/Loader'

import AddIdentityForm from '../../form/AddIdentityForm'
import AddContactForm from '../../form/AddContactForm'

import { useDispatch, useSelector } from 'react-redux';

import { getIdentityQuery, getContactQuery } from "../../store/api/ratisseurApi"
import { editIdentity } from "../../store/identitySlice"
import { editContact } from "../../store/contactSlice";
import { toggleRegister } from "../../store/registerSlice";
import { StoreType } from "../../store/store";



function MetroRegister() {


    const dispatch = useDispatch();

    const [identity_is_loading, setIdentity_is_loading] = useState(0); // initialization to zero, before loading
    const [contact_is_loading, setContact_is_loading] = useState(0); // initialization to zero, before loading

    const is_auth = useSelector((state: StoreType) => state?.auth?.state)
    const identity = useSelector((state: StoreType) => state?.identity?.state)
    const contact = useSelector((state: StoreType) => state?.contact?.state)


    console.log('couou')
    //eslint-disable-next-line react-hooks/exhaustive-deps
    const getContact = async () => {
        const respons = await getContactQuery();
        setContact_is_loading(2);  // initialization to two, after loading
        if (respons.status === 200) {
            dispatch(editContact(respons.data))
        }
    }

    //eslint-disable-next-line react-hooks/exhaustive-deps
    const getIdentity = async () => {
        const respons = await getIdentityQuery();
        setIdentity_is_loading(2);  // initialization to two, after loading
        if (respons.status === 200) {
            dispatch(editIdentity(respons.data));
        }
    }



    let income = 3700;
    let ration = 150 / income;

    const iveste = 500;

    const mothe = 12;
    let count = 1;

    useEffect(() => {

        console.log("montant initiale : ", income);

        for (let i = 1; i < mothe * 4; i++) {

            let intere = income * ration;
            let revenu = income + intere;

            console.log('semaine ' + i, 'montant investi : ', income, 'les interets : ' + intere, 'montant percu : ', revenu);

            income = revenu;


            if (i !== 0 && i % 4 === 0) {
                income = income + iveste;
                console.log("Mois : " + count, 'nouvelle valeur : ' + income);
                count++;
            }
        }

    }, [])


    useEffect(() => {
        if ((is_auth && contact === false) && (contact_is_loading === 0 || contact_is_loading === 2)) {

            setContact_is_loading(1); // initialization to zero, on while loading contact data
            getContact();
        }
    }, [])


    useEffect(() => {
        if ((is_auth && identity === false) && (identity_is_loading === 0 || identity_is_loading === 2)) {
            setIdentity_is_loading(1); // initialization to zero, on while loading identity data
            getIdentity();
        }
    }, [])



    //if the user has registed his identity and contact details
    useEffect(() => {
        if (identity !== false && contact !== false) {
            dispatch(toggleRegister(true))
        }
    }, [identity, contact])


    if (identity === false && identity_is_loading === 2) {
        return (
            <AddIdentityForm />
        )
    }

    if (contact === false && contact_is_loading === 2) {
        return (
            <AddContactForm />
        )
    }

    return (
        <Loader />
    )

}

export default MetroRegister





/**
 *  

    

 */