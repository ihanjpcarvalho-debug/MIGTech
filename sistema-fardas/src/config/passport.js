const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const bcrypt = require("bcrypt");
const Usuario = require("../models/usuario");

passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "senha" },
    async (email, senha, done) => {
      try {
        const usuario = await Usuario.findOne({
          where: { email: email.toString().trim().toLowerCase() },
        });

        if (
          !usuario ||
          !usuario.senha ||
          !(await bcrypt.compare(senha, usuario.senha))
        ) {
          return done(null, false, { message: "Email ou senha inválidos." });
        }

        return done(null, usuario);
      } catch (erro) {
        return done(erro);
      }
    },
  ),
);

passport.serializeUser((usuario, done) => {
  done(null, usuario.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const usuario = await Usuario.findByPk(id, {
      attributes: ["id", "nome", "email"],
    });
    done(null, usuario || false);
  } catch (erro) {
    done(erro);
  }
});

module.exports = passport;
