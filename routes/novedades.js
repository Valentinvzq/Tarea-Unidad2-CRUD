const express = require("express");

const router = express.Router();

let novedades = [
    {
        id: 1,
        prenda: "Remera Oversize",
        talle: "L",
        color: "Negro",
        precio: 25000
    }
];

// CREATE
router.post("/", (req, res) => {

    novedades.push(req.body);

    res.json({
        mensaje: "Prenda agregada",
        datos: req.body
    });

});

// READ
router.get("/", (req, res) => {

    res.json(novedades);

});

// UPDATE
router.put("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const index = novedades.findIndex(p => p.id === id);

    if (index != -1) {

        novedades[index] = {
            ...novedades[index],
            ...req.body
        };

        res.json(novedades[index]);

    } else {

        res.status(404).json({
            mensaje: "No encontrada"
        });

    }

});

// DELETE
router.delete("/:id", (req, res) => {

    const id = parseInt(req.params.id);

    novedades = novedades.filter(p => p.id !== id);

    res.json({
        mensaje: "Prenda eliminada"
    });

});

module.exports = router;