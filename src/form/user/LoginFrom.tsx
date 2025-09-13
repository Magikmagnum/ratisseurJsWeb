import React, { FormEventHandler, SyntheticEvent, useEffect } from 'react';

import { useDispatch } from 'react-redux';
import { toggleAuth } from "../../store/authSlice";
import { useMutation } from 'react-query'
import { useNavigate } from 'react-router-dom'
import { useFormik, getIn } from 'formik';


import Loader from '../../components/Loader/Loader'

import { FormInput, FormButton } from '../../components/Form/Form'

import { loginQuery, DataAuthType, AuthType, ErrorType } from "../../store/api/ratisseurApi"


const LoginFrom = () => {

    const formik = useFormik({
        initialValues: {
            username: '',
            password: '',
        },
        onSubmit: values => {
            console.log(JSON.stringify(values, null, 2));
        },
    });

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const mutation = useMutation<DataAuthType, ErrorType, AuthType>(
        async ({ username, password }: AuthType) => loginQuery({ username, password })
    );

    const __handleOnClick: FormEventHandler<HTMLFormElement> = (e: SyntheticEvent) => {
        e.preventDefault();

        const target = e.target as typeof e.target & {
            username: { value: string },
            password: { value: string }
        };

        const data: AuthType = {
            username: target.username.value,
            password: target.password.value
        };

        mutation.mutate(data)
    }

    useEffect(() => {
        if (mutation.isSuccess) {
            dispatch(toggleAuth(mutation.data.data))
            navigate('/getregister');
        }
    }, [dispatch, mutation, navigate])


    function __handleClickRestePass(e: SyntheticEvent): void {
        e.preventDefault();
        navigate('/reset');
    }



    return (
        <section className="formContainer">
            <div className="formCard">
                <div className="formCardHeader">
                    <h1 className="title textCenter titleMargin textCenter"  >Connectez-vous</h1>
                    {(!mutation.isError && !mutation.isSuccess) && <p className="textComment textSecondary ">Have any questions or suggestions Drop us a message.</p>}
                    {(mutation.isError) && (<p className="textComment textDanger  textCenter">{mutation.error?.message}</p>)}
                    {(mutation.isSuccess) && (<p className="textComment textSuccess  textCenter">{mutation.data?.message}</p>)}
                </div>

                {
                    mutation.isLoading ? (
                        <Loader />
                    ) : (
                        <form className="formCardBody" onSubmit={__handleOnClick} >
                            <FormInput
                                name='username'
                                type="email"
                                label="Email"
                                placeholder="Entrez votre email"
                                formik={formik}
                                getIn={getIn}
                            />
                            <FormInput
                                name='password'
                                type="password"
                                label='Mot de passe'
                                placeholder="Entre votre mot de passe"
                                formik={formik}
                                getIn={getIn}
                            />
                            <FormButton value={"valider"} />
                            <div className="textComment textCenter textSuccess textClick" onClick={__handleClickRestePass}>Mot de passe oublier</div>
                        </form>
                    )
                }
            </div>
        </section>
    );
};


export default LoginFrom;
