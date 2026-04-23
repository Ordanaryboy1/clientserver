require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));
app.use("/links", require("./routes/linkRoutes"));
app.get("/:code", require("./controllers/linkController").redirectLink);

app.listen(process.env.PORT);