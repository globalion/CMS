import nodemailer from 'nodemailer'

export const authDetails = {
    admin: 'gateway@idealizeer.com',
    user: 'akshay.kolhe@mailinator.com',
    pass: 'c2b?brLf',
}

export const transporter = nodemailer.createTransport({
    // pool: true,
    host: "smtppro.zoho.com",
    port: 465,
    // secure: false,
    auth: {
        user: authDetails.admin,
        pass: authDetails.pass,
    },
});