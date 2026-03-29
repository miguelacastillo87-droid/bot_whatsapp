const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: false }));

app.post('/whatsapp', (req, res) => {
  const msg = req.body.Body.toLowerCase();
    let response = '';

      if (msg.includes('hola')) {
          response = 'Hola 👋 ya funciona tu bot';
            } else {
                response = 'Escribe hola';
                  }

                    res.send(`<Response><Message>${response}</Message></Response>`);
                    });

                    app.listen(3000, () => {
                      console.log('Bot corriendo');
                      });
