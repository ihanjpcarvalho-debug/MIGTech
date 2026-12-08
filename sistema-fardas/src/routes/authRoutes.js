const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const {
  autenticado,
  naoAutenticado,
} = require("../middlewares/autenticacao");

router.get("/login", naoAutenticado, authController.formLogin);
router.post("/login", naoAutenticado, authController.login);
router.get("/registrar", naoAutenticado, authController.formRegistrar);
router.post("/registrar", naoAutenticado, authController.registrar);
router.post("/logout", autenticado, authController.logout);

module.exports = router;
