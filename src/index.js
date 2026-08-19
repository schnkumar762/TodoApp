const express = require("express");
const { PORT } = require("./config/server.config");
const bodyParser = require("body-parser");
const router = require("./routes");

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded());
app.use(bodyParser.text());

app.use("/api", router);

app.listen(PORT, () => {
  console.log(`Started Server at ${PORT}`);
});
