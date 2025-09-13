import React from 'react'

import { Header } from "../../components/Header/Header"


import '../Login/Login'
import "./../SkillClient/SkillClient.scss";

import AddIdentityForm from "../../form/AddIdentityForm";
import AddContactForm from "../../form/AddContactForm";
import AddAddressForm from "../../form/AddAddressForm";

import data from "../../helpers/competences";
import SETTINGS from "../../helpers/settingsData";



const SkillClient = () => {
    return (
        <>
            <section className="content">


                <section className="left">
                    <>
                        <Header title={data[6].name} subtitle={data[0].adresse} srcImg={data[6].avatarUri} />
                        {
                            SETTINGS.map((items, keys) => {

                                return (
                                    <div key={keys} className="textMargin">
                                        <h1 className='textSuccess'>{items.title}</h1>
                                        <div className="tabulation">
                                            {
                                                items.data.map((item, key) => {
                                                    return <Title title={item.title} key={key} />
                                                })
                                            }
                                        </div>
                                    </div>
                                )
                            })
                        }
                    </>
                </section>
                <section className="right">
                    <AddIdentityForm />
                    <AddContactForm />
                    <AddAddressForm />
                </section>
            </section>
        </>
    )
}

export default SkillClient;



const Title = ({ title, subtitle }: { title: string, subtitle?: string }) => {
    return (
        <div className="titleBox textClick">
            <h1>
                {title}
            </h1>
            <h3 className="subTitle">Lorem ipsum, dolor sit amet consectetur adipisicing elit?
            </h3>
        </div>
    )
}