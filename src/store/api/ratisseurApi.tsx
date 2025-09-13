
const API_PATH = "http://localhost"; //"http://192.168.0.8"; 
const API_PORT = "8688";//"3010";
const API_VERSION = "api/v1/";
//const API_USER_TOKEN = localStorage.getItem('user');

const API_LOCAL = API_PATH + ":" + API_PORT + "/" + API_VERSION;


export type ErrorType = {
    status: number,
    success: boolean,
    //data: {},
    message: string
}

export type DataAuthType = {
    status: number,
    success: boolean,
    data: {
        token: string,
        id: number
    },
    message: string
};

export type AuthType = {
    username: string,
    password: string
};

export type RegisterType = {
    email: string,
    password: string
};



export type DataIdentityType = {
    status: number,
    success: boolean,
    data: any,
    message: string
};

export type IdentityType = {
    name: string,
    sex: boolean | null,
    birthday: string
};



export type DataContactType = {
    status: number,
    success: boolean,
    data: any,
    message: string
};

export type ContatctType = {
    phone: string,
    email: string,
};

export async function loginQuery({ username, password }: AuthType): Promise<DataAuthType> {

    const response = await fetch(API_LOCAL + 'login', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            "username": username, "password": password,
        })
    })

    const responseData = await response.json();

    if (response.ok) {
        return responseData;
    }

    throw new Error(responseData.message);
}



export async function registerQuery({ email, password }: RegisterType): Promise<DataAuthType> {
    const response = await fetch(API_LOCAL + 'register', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            "email": email, "password": password,
        })
    })

    const responseData = await response.json();
    if (response.ok) {
        return responseData;
    }
    throw new Error(responseData.message);
}



export async function IdentityQuery({ name, sex, birthday }: IdentityType): Promise<DataIdentityType> {
    const API_USER = JSON.parse(localStorage.getItem('user') || '');
    let date = birthday.toLocaleString();
    console.log(date);
    const response = await fetch(API_LOCAL + 'identity', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'BEARER ' + API_USER?.token,
        },
        body: JSON.stringify({
            "name": name, "sex": sex, "birthday": date
        })
    })

    const responseData = await response.json();

    return responseData;
}



export async function getIdentityQuery(): Promise<DataIdentityType> {
    const API_USER = JSON.parse(localStorage.getItem('user') || '');

    console.log('getIdentityQuery')

    const response = await fetch(API_LOCAL + 'identity/' + API_USER?.id, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'BEARER ' + API_USER?.token,
        },
    })

    const responseData = await response.json();

    return responseData;
}



export async function ContactQuery({ phone, email }: ContatctType): Promise<DataContactType> {
    const API_USER = JSON.parse(localStorage.getItem('user') || '');

    const response = await fetch(API_LOCAL + 'contact', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'BEARER ' + API_USER?.token,
        },
        body: JSON.stringify({
            "phone": phone, "email": email
        })
    })

    const responseData = await response.json();

    return responseData;
}






export async function getContactQuery(): Promise<DataContactType> {

    const API_USER = JSON.parse(localStorage.getItem('user') || '');

    console.log('getContactQuery')

    const response = await fetch(API_LOCAL + 'contact/' + API_USER?.id, {
        method: 'GET',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': 'BEARER ' + API_USER?.token,
        },
    })

    const responseData = await response.json();

    return responseData;
}


