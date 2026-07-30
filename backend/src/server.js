require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const routes = require('./routes');
const { errorHandler, notFound } = require('./middleware/errorHandler');
const { initSocket } = require('./config/socket');

const app = express();
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

const server = http.createServer(app);
initSocket(server, CLIENT_ORIGIN);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`SAMS backend listening on port ${PORT}`);
});

module.exports = { app, server };
