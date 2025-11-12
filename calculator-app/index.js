const testRoutes = require("./routes/myTestRoutes");
const express = require("express");
const app = require('./app');
const port = 3000;
const swaggerUi = require('swagger-ui-express');
swaggerDocument = require('./swagger.json');
app.use(
  '/api-docs',
  swaggerUi.server,
  swaggerUi.setup(swaggerDocument)
);

// app.use("/mytest", testRoutes);

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

// // import all calculator routes (up the top)
// const calculatorRoutes =
// require('./routes/calculatorRoutes');

// // map the calculator routes to our app
// app.use('/calculator', calculatorRoutes);

// const extraRoutes =
// require('./routes/extraRoutes');

// app.use('/extra', extraRoutes);