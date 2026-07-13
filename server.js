const express = require("express");
const path = require("path");
const cors = require("cors");

const authRoutes = require("./routes/auth");

require("./database/database");

const app = express();

const PORT = 3000;

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "public")));

app.use("/api", authRoutes);

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "public", "index.html"));

});

app.listen(PORT, () => {

    console.log("--------------------------------");
    console.log("Servidor iniciado!");
    console.log(`http://localhost:${PORT}`);
    console.log("--------------------------------");

});