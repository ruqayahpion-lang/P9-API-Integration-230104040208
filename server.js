require('dotenv').config();

const express = require('express');
const morgan = require('morgan');
const swaggerUi = require('swagger-ui-express');

const countriesRoutes = require('./src/routes/countries.routes');
const weatherRoutes = require('./src/routes/weather.routes');
const notFound = require('./src/middleware/notfound.middleware');
const errorHandler = require('./src/middleware/error.middleware');
const openApiSpec = require('./src/docs/openapi');

const app = express();
const PORT = process.env.PORT || 3000;

// ===== Middleware =====
app.use(express.json());
app.use(morgan('dev'));

// ===== Routes =====
app.use('/api/countries', countriesRoutes);
app.use('/api/weather', weatherRoutes);

// ===== Swagger Docs =====
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));

// ===== Error Handling =====
app.use(notFound);
app.use(errorHandler);

// ===== Start Server =====
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
