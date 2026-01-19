const express = require('express');
const cors = require('cors');

const leadsRouter = require('./routes/leads');
const quoteRouter = require('./routes/quote');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

app.use('/api/leads', leadsRouter);
app.use('/api/quote', quoteRouter);

app.get('/', (req, res) => {
  res.send('API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
