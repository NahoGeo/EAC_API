require('dotenv').config()
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
require('./sevices/db-connection');
const app = express();

// settings
app.set('ip', process.env.IP || 'localhost');
app.set('port', process.env.PORT || 3000);
app.use(express.static('./multimedia/carousel'));
app.use(express.static('./eac'));

const allowedOrigins = ['http://localhost:4200', 'http://192.168.1.19:4200', 'https://leech-massive-correctly.ngrok-free.app'];

const corsOptions = {
  origin: function (origin, callback) {
    // Verifica si el origen está en la lista de dominios permitidos
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  optionsSuccessStatus: 200
};

// middlewares
app.use(cors(corsOptions));
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// routes
let carousel = require('./routes/carouselRoutes');
let clients = require('./routes/clientsRoutes');
let customers = require('./routes/customersRoutes')
let products = require('./routes/productsRoutes');
let quotations = require('./routes/quotationsRoutes');
let users = require('./routes/usersRoutes');
let sign = require('./routes/signRoutes');

app.use('/api/carousel', carousel);
app.use('/api/clients', clients);
app.use('/api/customers', customers);
app.use('/api/products', products);
app.use('/api/quotations', quotations);
app.use('/api/users', users);
app.use('/api/sign', sign);

// starting server
app.listen(app.get('port'), app.get('ip'), () => {
    console.log(`server on http://${app.get('ip')}:${app.get('port')}`);
});