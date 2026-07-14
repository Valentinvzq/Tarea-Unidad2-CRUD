const express = require("express");

const app = express();

app.use(express.json());

const novedades = require("./routes/novedades");

app.use("/novedades", novedades);

app.listen(3000, () => {
    console.log("Servidor iniciado en http://localhost:3000");
});