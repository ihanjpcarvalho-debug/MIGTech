const bcrypt = require("bcrypt");
const passport = require("passport");
const Usuario = require("../models/usuario");

exports.formLogin = (req, res) => {
  const mensagens = req.session.messages || [];
  const erro = mensagens.pop();
  req.session.messages = mensagens;
  res.render("auth/login", { erro });
};

exports.login = passport.authenticate("local", {
  successRedirect: "/",
  failureRedirect: "/login",
  failureMessage: true,
});

exports.formRegistrar = (req, res) => {
  res.render("auth/registrar");
};

exports.registrar = async (req, res, next) => {
  const nome = req.body.nome?.toString().trim();
  const email = req.body.email?.toString().trim().toLowerCase();
  const senha = req.body.senha?.toString() || "";
  const confirmacao = req.body.confirmacao?.toString() || "";
  const voltar = (erro) =>
    res.status(400).render("auth/registrar", { erro, nome, email });

  try {
    if (!nome || !email || !senha) {
      return voltar("Preencha todos os campos.");
    }

    if (senha.length < 6) {
      return voltar("A senha deve ter pelo menos 6 caracteres.");
    }

    if (senha !== confirmacao) {
      return voltar("As senhas não conferem.");
    }

    const existente = await Usuario.findOne({ where: { email } });
    if (existente) {
      return voltar("Já existe um usuário com esse email.");
    }

    const hash = await bcrypt.hash(senha, 10);
    const usuario = await Usuario.create({ nome, email, senha: hash });

    req.login(usuario, (erroLogin) => {
      if (erroLogin) {
        return next(erroLogin);
      }
      res.redirect("/");
    });
  } catch (erro) {
    console.error(erro);
    res.status(500).send("Erro ao cadastrar usuário.");
  }
};

exports.logout = (req, res, next) => {
  req.logout((erroLogout) => {
    if (erroLogout) {
      return next(erroLogout);
    }

    req.session.destroy((erroSessao) => {
      if (erroSessao) {
        return next(erroSessao);
      }

      res.clearCookie("sid");
      res.redirect("/login");
    });
  });
};
