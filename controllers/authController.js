function loginForm(req, res) {
  const redirectTo = req.query.redirectTo || "/";

  res.render("adminLogin", {
    title: "Admin Login",
    error: null,
    redirectTo,
  });
}

function login(req, res) {
  const { password, redirectTo } = req.body;

  if (password === process.env.ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    return res.redirect(redirectTo || "/");
  }

  res.render("adminLogin", {
    title: "Admin Login",
    error: "Incorrect password",
    redirectTo: redirectTo || "/",
  });
}

function logout(req, res) {
  req.session.destroy(() => {
    res.redirect("/");
  });
}

module.exports = {
  loginForm,
  login,
  logout,
};