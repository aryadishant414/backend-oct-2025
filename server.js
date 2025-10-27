// server.js
const express = require('express');
const app = express();
const cors = require('cors');


app.use(cors());

app.get('/api/users', (req, res) => {
  res.json([{name:'Alice'},{name:'Bob'},{name:'Charlie'}]);
});

// health check for ALB
app.get('/health', (req, res) => res.status(200).send('OK'));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server listening on ${port}`));
