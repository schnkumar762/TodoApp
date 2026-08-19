const express = require("express");
const { PORT } = require("./config/server.config");

const router = require("./routes");

const app = express();

app.use("/api", router);

app.listen(PORT, () => {
  console.log(`Started Server at ${PORT}`);
});
