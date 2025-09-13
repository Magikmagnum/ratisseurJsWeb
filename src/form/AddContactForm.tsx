import { useMemo } from 'react';
import { ContatctType, ContactQuery } from "../store/api/ratisseurApi"



// Layout
import { Grid, Alert, LinearProgress } from "@mui/material"

import { Formik, Form, FormikHelpers } from 'formik';
import * as Yup from 'yup'

import { InputField } from '../components/Form/Form';
import { FormButton } from '../components/Form/Form'

// reducer
import { editContact } from "../store/contactSlice";
import { useDispatch } from 'react-redux';

// helpers
import getErrorMessage from "../helpers/getErrorMessage"



const AddContactForm = () => {

    const dispatch = useDispatch();

    const validationSchema = useMemo(() => Yup.object().shape({
        phone: Yup.string()
            .required("Le numéro de téléphone est obligatoire")
            .matches(
                /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/,
                "Veuillez entrer un numéro de téléphone valide au format +33 6 12 34 56 78"
            ),
        email: Yup.string()
            .required("L'adresse e-mail est obligatoire")
            .email("Veuillez entrer une adresse e-mail valide")
    }), []);

    const initialValues: ContatctType = useMemo(() =>
    ({
        phone: '',
        email: '',
    }), [])


    const __handleSubmit = async (values: ContatctType, actions: FormikHelpers<ContatctType>) => {
        const respons = await ContactQuery(values);
        if (respons.success === true) {
            dispatch(editContact(respons.data))
            actions.setSubmitting(false);
        } else if (respons.status === 400) {
            actions.setErrors(getErrorMessage(respons.data));
        }
        console.log(respons.data);
    }

    return (
        <section className="formContainer">
            <div className="formCard">
                <div className="formCardHeader">
                    <h1 className="title textCenter titleMargin">Entre tes contactes</h1>
                </div>

                <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={__handleSubmit} enableReinitialize={false} >
                    {formik => (
                        <>
                            <Form className="loginCardBody" >
                                {!formik.isValid && <Alert severity="error" className='titleMargin' sx={{ margin: "24px 0", padding: "14px" }}>Verifier les different champs du formulaire</Alert>}
                                {formik.isSubmitting ?
                                    <>
                                        <div className="textSuccess textCenter">Loading...</div>
                                        <LinearProgress color="success" sx={{ margin: '24px 0' }} />
                                    </>
                                    :
                                    <Grid container spacing={2}>
                                        <Grid item xs={12}>
                                            <InputField name={"phone"} label="numero de telephone" />
                                        </Grid>
                                        <Grid item xs={12}>
                                            <InputField name={"email"} label="email" />
                                        </Grid>
                                        <Grid item xs={12}>
                                            <FormButton value={"Valider"} />
                                        </Grid>

                                    </Grid>
                                }
                            </Form>
                        </>
                    )}
                </Formik>
            </div>
        </section >
    );
};



export default AddContactForm;
