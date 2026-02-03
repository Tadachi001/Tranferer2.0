const express = require('express');
const app = express();
require('dotenv').config();

app.use(express.json());

// Routes
app.use('/auth', require('./routes/auth'));

// Démarrage
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend prêt sur port ${PORT}`));
