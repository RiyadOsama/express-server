const config = require("./configs/env");
const app = require("./app");
const connectDB = require("./configs/database");

connectDB(config.MONGO_URI).then(() => {
  app.listen(config.PORT, () => {
    console.log(`Server is running on http://${config.HOST_NAME}:${config.PORT}`);
  });
});
