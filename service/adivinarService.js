import { Router } from "express";

const PartidasRouter = Router();

const partidas = [
    {
        id: 1,
        jugador: "Carlos",
        numeroSecreto: 7,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    },
    {
        id: 2,
        jugador: "Ana",
        numeroSecreto: 3,
        intentos: 2,
        estado: "FINALIZADA",
        ganado: true
    }
];

PartidasRouter.post("/", (req, res) => {
    const { jugador } = req.body;

    console.log("info del body: ", jugador);

    if (jugador === undefined || jugador === null || jugador === "" || jugador.trim() === "") {
        return res.status(400).json({ message: "el jugador es obligatorio" });
    }

    const nuevoId = partidas.length > 0 ? partidas[partidas.length - 1].id + 1 : 1;
    const numeroSecreto = Math.floor(Math.random() * 10) + 1;

    const nuevaPartida = {
        id: nuevoId,
        jugador: jugador,
        numeroSecreto: numeroSecreto,
        intentos: 0,
        estado: "EN_CURSO",
        ganado: false
    };

    partidas.push(nuevaPartida);

    res.status(201).json(nuevaPartida);
});

PartidasRouter.get("/", (req, res) => {
    res.status(200).json(partidas);
});


PartidasRouter.post("/:id/adivinar", (req, res) => {
    const id = req.params.id;
    const { numero } = req.body;

    console.log("informacion de los params: ", id);
    console.log("info del body: ", numero);

    if (id === undefined) {
        return res.status(400).json({ message: "el id es obligatorio" });
    }

    if (numero === undefined || numero === null || typeof numero !== "number") {
        return res.status(400).json({ message: "el numero es obligatorio y debe ser numérico" });
    }

    const partida = partidas.find(p => p.id === parseInt(id));

    if (!partida) {
        return res.status(404).json({ message: "partida no encontrada" });
    }

    if (partida.estado === "FINALIZADA") {
        return res.status(400).json({ message: "la partida ya está finalizada" });
    }

    partida.intentos = partida.intentos + 1;

    if (numero < partida.numeroSecreto) {
        return res.status(200).json({ message: "El número secreto es mayor" });
    }

    if (numero > partida.numeroSecreto) {
        return res.status(200).json({ message: "El número secreto es menor" });
    }

    partida.estado = "FINALIZADA";
    partida.ganado = true;

    res.status(200).json({
        message: "¡Adivinaste el número!",
        partida: partida
    });
});

export default PartidasRouter;