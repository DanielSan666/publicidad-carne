const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
require('dotenv').config(); // Para variables de entorno

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Configura el transporter de Nodemailer
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Tu correo Gmail
    pass: process.env.EMAIL_PASS  // Tu contraseña de aplicación (NO la normal)
  }
});

app.post('/api/contacto', async (req, res) => {
  const { nombre, correo, celular } = req.body;

  if (!nombre || !correo || !celular) {
    return res.status(400).json({ message: 'Faltan datos en el formulario' });
  }

  try {
    // Configura el correo a enviar
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'sanchez.esquivel170298@gmail.com', // Cambia esto por tu correo empresarial
      subject: 'Nuevo contacto desde Los Colorines',
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Correo:</strong> ${correo}</p>
        <p><strong>Celular:</strong> ${celular}</p>
        <p><small>Enviado el: ${new Date().toLocaleString()}</small></p>
      `
    };

    // Envía el correo
    await transporter.sendMail(mailOptions);
    
    console.log('📧 Correo enviado con éxito');
    return res.status(200).json({ message: 'Formulario enviado con éxito' });

  } catch (error) {
    console.error('Error al enviar el correo:', error);
    return res.status(500).json({ message: 'Error al procesar la solicitud' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor iniciado en http://localhost:${PORT}`);
});