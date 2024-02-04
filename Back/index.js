const express = require("express");
const app = express();
const routes = require("./routes");
const cookieParser = require("cookie-parser");

app.disable("x-powered-by")
app.use(cookieParser());
app.use(express.json());
app.use(express.static("dist"));

app.use(routes);

app.use((req, res) => res.sendFile(__dirname + "/dist/index.html"));

app.listen(3900, console.log("Started"));