const express = require('express');
const dotenv = require('dotenv');
const db = require('./config/db');

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.static('public'));
// Routes
const articlesRoutes = require('./routes/article');
app.use('/api/articles', articlesRoutes);

// Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});

module.exports = app;