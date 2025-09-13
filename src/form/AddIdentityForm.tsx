import { useMemo } from 'react';

// Layout
import { Grid, Alert, LinearProgress } from "@mui/material"

// form fields
import { Formik, Form, FormikHelpers } from 'formik';
import * as Yup from 'yup' 
import { RadioField } from '../components/Form/RadioField'
import DateField from '../components/Form/DateField'
import { InputField } from '../components/Form/Form';
import { FormButton } from '../components/Form/Form'

// reducer
import { editIdentity } from "../store/identitySlice";
import { useDispatch } from 'react-redux';

// api
import { IdentityType, IdentityQuery } from "../store/api/ratisseurApi"

// helpers
import getErrorMessage from "../helpers/getErrorMessage"




const AddIdentityForm = () => {

    const dispatch = useDispatch();

    const validationSchema = useMemo(() =>
        Yup.object().shape({
            name: Yup.string().required("Champ obligatoire"),
            birthday: Yup.date().required("Champ obligatoire"),
            sex: Yup.boolean().required("Champ obligatoire")
        }), []
    )

    const initialValues: IdentityType = useMemo(() =>
    ({
        name: '',
        sex: null,
        birthday: '',
    }), [])

    const __handleSubmit = async (values: IdentityType, actions: FormikHelpers<IdentityType>) => {
        const respons = await IdentityQuery(values);
        if (respons.success === true) {
            dispatch(editIdentity(respons.data))
            actions.setSubmitting(false);
        } else if (respons.status === 400) {
            actions.setErrors(getErrorMessage(respons.data));
        }
    }



    return (
        <section className="formContainer">
            <div className="formCard">
                <div className="formCardHeader">
                    <h1 className="title textCenter titleMargin">Entrez les informations d'identité</h1>
                </div>
                {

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
                                                <InputField name={"name"} label="Nom et prénom" />
                                            </Grid>
                                            <Grid item xs={12}>
                                                <DateField name='birthday' label='Date de naissence' />
                                            </Grid>
                                            <Grid item xs={12}>
                                                <RadioField name='sex' label="Genre" data={[{ key: "Femme", value: false }, { key: "Homme", value: true }]} />
                                                {(formik.errors.sex && formik.touched.sex) && <div className="Mui-error css-1sb7y8p-MuiFormHelperText-root">{'Champ obligatoire'}</div>}
                                            </Grid>
                                            <Grid item xs={12}>
                                                <FormButton value={"Valider"} disabled={formik.isSubmitting} />
                                            </Grid>
                                        </Grid>

                                    }
                                </Form>
                            </>
                        )}
                    </Formik>

                }
            </div>
        </section>
    );
};



export default AddIdentityForm;


//formik.getFieldProps