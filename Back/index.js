const express = require("express");
const app = express();
const routes = require("./routes");
const cookieParser = require("cookie-parser");

app.use(cookieParser());
app.use(express.json());
app.use(routes);

app.listen(4100, console.log("Started"));