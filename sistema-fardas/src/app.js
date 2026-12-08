const express = require("express");
const cors = require("cors");
const { engine } = require("express-handlebars");
const path = require("path");
const session = require("express-session");
const SQLiteStore = require("connect-sqlite3")(session);
const passport = require("./config/passport");
const { autenticado } = require("./middlewares/autenticacao");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const categoriaRoutes = require("./routes/categoriaRoutes");
const fardamentoRoutes = require("./routes/fardamentoRoutes");
const movimentacaoRoutes = require("./routes/movimentacaoRoutes");

app.engine(
  "handlebars",
  engine({
    defaultLayout: "main",
    extname: ".handlebars",
    helpers: {
      eq: (a, b) => a === b,
    },
  }),
);
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "views"));

if (!process.env.SESSION_SECRET) {
  console.warn(
    "SESSION_SECRET não definido no .env; usando segredo de desenvolvimento.",
  );
}

app.use(
  session({
    name: "sid",
    secret: process.env.SESSION_SECRET || "segredo-dev-troque-no-env",
    store: new SQLiteStore({ db: "sessions.sqlite", dir: "." }),
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24,
      sameSite: "lax",
    },
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
  res.locals.usuario = req.user || null;
  next();
});

app.use("/", authRoutes);
app.use(autenticado);

app.use(express.static(path.join(__dirname, "public")));
app.get("/", (req, res) => res.render("home"));
app.use("/categorias", categoriaRoutes);
app.use("/fardamentos", fardamentoRoutes);
app.use("/movimentacoes", movimentacaoRoutes);

module.exports = app;
