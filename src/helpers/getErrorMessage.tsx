const getErrorMessage = (data: any) => {
    let errors = {};
    data.forEach((e: { path: string, message: string }) => {
        errors = {
            ...errors,
            [e.path]: e.message,
        }
    })
    return errors;
}

export default getErrorMessage;