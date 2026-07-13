const db = require("../database/database");

const listarUsuarios = (req, res) => {

    db.all("SELECT * FROM usuarios", [], (err, rows) => {

        if (err) {

            return res.status(500).json(err);

        }

        res.json(rows);

    });

};

module.exports = {

    listarUsuarios

};