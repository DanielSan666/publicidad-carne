const transporter = require('../config/nodemailer');

const enviarContacto = async (req, res) => {
  const { nombre, correo, celular } = req.body;

  if (!nombre || !correo || !celular) {
    return res.status(400).json({ message: 'Faltan datos en el formulario' });
  }

  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'sanchez.esquivel170298@gmail.com',
      subject: 'Nuevo contacto desde Los Colorines',
      html: `
        <h2>Nuevo mensaje de contacto</h2>
        <p><strong>Nombre:</strong> ${nombre}</p>
        <p><strong>Correo:</strong> ${correo}</p>
        <p><strong>Celular:</strong> ${celular}</p>
        <p><small>Enviado el: ${new Date().toLocaleString()}</small></p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('📧 Correo enviado con éxito');
    return res.status(200).json({ message: 'Formulario enviado con éxito' });

  } catch (error) {
    console.error('Error al enviar el correo:', error);
    return res.status(500).json({ message: 'Error al procesar la solicitud' });
  }
};

module.exports = { enviarContacto };
