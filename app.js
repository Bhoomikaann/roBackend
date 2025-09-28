const nodemailer = require('nodemailer');
require('dotenv').config();

//gmail SMTP configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
    }
})

//test connection first--
const mailOptions = {
    from: process.env.GMAIL_USER,
    to: 'chrohankumar8504@gmail.com',
    subject: 'Test email from gmail',
    text: 'Hello! This is a test email sent throuh Gmail using Nodemailer',
    html: `
    <h2>Hello !</h2>
    `
}

//send the email

transporter.sendMail(mailOptions);
   
