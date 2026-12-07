// Declara as rotas HTTP relacionadas à autenticação.
const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.post("/login", authController.login);

module.exports = router;
