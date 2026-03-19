const mongoose = require("mongoose");
const config = require("./config/env.config");
const app = require("./app");

mongoose
  .connect(config.dbUri)
  .then(() => {
    console.log("MongoDB Connected Successfully to E-Commerce DB");

    app.listen(config.port, () => {
      console.log(`Server is listening on port ${config.port}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB Connection Error: ", err);
  });
