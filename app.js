require("dotenv").config();

const express = require("express");
const session = require("express-session");
const pool = require("./db/pool");
const indexRouter = require("./routes/indexRouter");
const itemRouter = require("./routes/itemRouter");
const authRouter = require("./routes/authRouter");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 }, // 1 hour
  })
);

app.use((req, res, next) => {
  res.locals.isAdmin = req.session.isAdmin || false;
  next();
});

app.use("/", authRouter);
app.use("/", indexRouter);
app.use("/items", itemRouter);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});