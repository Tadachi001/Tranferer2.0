import dotenv from 'dotenv';
import express from 'express';

dotenv.config();
const app = express();

const PORT = process.env.PORT || 4000;

app.get('/', (req, res) => res.send('Backend Franco Staffing OK!'));

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
