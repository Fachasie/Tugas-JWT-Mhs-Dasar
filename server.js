// server.js
require('dotenv').config(); // load .env
const express = require('express');
const app = express();

// routes
const authRoutes = require('./routes/authRoutes');
const mahasiswaRoutes = require('./routes/mahasiswaroutes');
const nilaiRoutes = require('./routes/nilairoutes');
const matkulRoutes = require('./routes/matkulroutes');

// middleware global
app.use(express.json()); // parse JSON body

// mount routes
app.use('/api/auth', authRoutes);
app.use('/api/mahasiswa', mahasiswaRoutes);
app.use('/api/nilai', nilaiRoutes);
app.use('/api/matkul', matkulRoutes);


// basic error handler (simple)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

// start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan pada port ${PORT}`);
});

