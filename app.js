const express = require("express");
const logger = require("./logger");

const app = express();
const PORT = 3000;

// Base de datos simulada
const database = [];

app.use(express.json());

/*
    GET /status/200
*/
app.get("/status/200", (req, res) => {
    try {
        logger.info("GET /status/200");

        res.status(200).json({
            message: "hola mundo"
        });

    } catch (error) {
        logger.error(error.message);

        res.status(500).json({
            error: "internal server error"
        });
    }
});

/*
    GET /status/500
*/
app.get("/status/500", (req, res) => {

    try {

        logger.error("GET /status/500");

        res.status(500).json({
            message: "internal server error"
        });

    } catch (error) {

        logger.error(error.message);

        res.status(500).json({
            error: "internal server error"
        });

    }

});

/*
    GET /status/429
*/
app.get("/status/429", (req, res) => {

    try {

        logger.warn("GET /status/429");

        res.status(429).json({
            message: "too many requests"
        });

    } catch (error) {

        logger.error(error.message);

        res.status(500).json({
            error: "internal server error"
        });

    }

});

/*
    POST /status/save
*/
app.post("/status/save", (req, res) => {

    try {

        logger.info("POST /status/save");

        // 50% de probabilidad de error
        if (Math.random() < 0.5) {

            logger.error("Error simulado de base de datos");

            return res.status(500).json({
                message: "internal server error"
            });

        }

        database.push(req.body);

        logger.info("Registro guardado correctamente");

        res.status(201).json({
            message: "Registro guardado",
            data: req.body
        });

    } catch (error) {

        logger.error(error.message);

        res.status(500).json({
            error: "internal server error"
        });

    }

});

/*
    GET /status/save
*/
app.get("/status/save", (req, res) => {

    try {

        logger.info("GET /status/save");

        res.status(200).json(database);

    } catch (error) {

        logger.error(error.message);

        res.status(500).json({
            error: "internal server error"
        });

    }

});


/*
    Middleware para rutas inexistentes
*/
app.use((req, res) => {

    logger.warn(`Ruta inexistente: ${req.method} ${req.originalUrl}`);

    res.status(404).json({
        message: "Ruta no encontrada"
    });

});


/*
    Manejo global de errores (Bonus)
*/
app.use((err, req, res, next) => {

    logger.error(err.stack);

    res.status(500).json({
        message: "internal server error"
    });

});


app.listen(PORT, () => {

    logger.info(`Servidor iniciado en http://localhost:${PORT}`);

});