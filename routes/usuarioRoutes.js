const express = require("express");

const router = express.Router();

const {

    listarUsuarios

} = require("../controllers/authController");

router.get("/usuarios", listarUsuarios);

module.exports = router;