require('dotenv').config();
const app = require('./app');
const connectToDatabase = require('./db');

const port = process.env.PORT || 5002;
connectToDatabase()
  .then(() => app.listen(port, () => console.log(`API listening on http://localhost:${port}`)))
  .catch(error => { console.error('MongoDB connection failed:', error.message); process.exit(1); });
