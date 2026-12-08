function autenticado(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  res.redirect("/login");
}

function naoAutenticado(req, res, next) {
  if (!req.isAuthenticated()) {
    return next();
  }

  res.redirect("/");
}

module.exports = { autenticado, naoAutenticado };
