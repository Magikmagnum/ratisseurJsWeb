import React from 'react';
import { Box, TextField } from "@mui/material"
import { SelectField, DateField, DatePlageSelectField, RadioField, RatingField, CheckboxField } from '../components/Form/Form'

const AddContactForm = () => {

    

    const data = [
        {
            key: "Femme",
            value: 0
        },
        {
            key: "Homme",
            value: 1
        }
    ]

    return (
        <section className="formContainer">
            <div className="formCard">
                <div className="formCardHeader">
                    <h1 className="title textCenter titleMargin"  >Inscrivez-vous</h1>
                </div>
                <Box width={'500px'}>
                    <div style={{ marginTop: 24, marginBottom: 24 }}>
                        <SelectField label={"Select sex"} data={data} helperText='Bonjour a vous' />
                    </div>
                    <div style={{ marginTop: 24, marginBottom: 24 }}>
                        <TextField id="outlined-basic" label="Outlined" variant="outlined" fullWidth helperText='Bonjour a vous' />
                    </div>
                    <div style={{ marginTop: 24, marginBottom: 24 }}>
                        <DateField />
                    </div>
                    <div style={{ marginTop: 24, marginBottom: 24 }}>
                        <DatePlageSelectField />
                    </div>
                    <div style={{ marginTop: 24, marginBottom: 24 }}>
                        
                    </div>
                    <div style={{ marginTop: 24, marginBottom: 24 }}>
                        <RatingField />
                    </div>
                    <div style={{ marginTop: 24, marginBottom: 24 }}>
                        <CheckboxField />
                    </div>
                </Box >
            </div>
        </section>
    )
};



export default AddContactForm;


