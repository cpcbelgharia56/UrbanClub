const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const dotenv = require('dotenv');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const providerRoutes = require('./routes/providerRoutes');
const servicesRoutes = require('./routes/servicesRoutes');
const bookServiceRoutes = require('./routes/bookServiceRoutes');


dotenv.config();
const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cors({
     origin:"*",
 }))

//app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/user', userRoutes);
app.use('/api/provider', providerRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/bookservices',bookServiceRoutes);

mongoose.connect(process.env.DATABASE_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('MongoDB connected');
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
})
.catch(err => console.error(err));