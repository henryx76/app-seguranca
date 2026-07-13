const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/app.db", (err) => {

    if (err) {
        console.error("Erro ao conectar ao banco:", err.message);
        return;
    }

    console.log("Banco conectado!");
});

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS usuarios(

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            nome TEXT NOT NULL,

            email TEXT UNIQUE NOT NULL,

            senha TEXT NOT NULL

        )
    `);

});

module.exports = db;