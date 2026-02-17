const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Placeholder for routes
const apiRoutes = require('./routes/api');
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.send('Delivery System Core API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
