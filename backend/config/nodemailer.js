const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // correo gmail
    pass: process.env.EMAIL_PASS  // contraseña de aplicación
  }
});

module.exports = transporter;
