const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header) {
      return res.status(401).json({ success: false, message: "Token no proporcionado" });
    }

    const token = header.split(" ")[1]; // "Bearer token"

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // guardamos info del user para el controlador
    next();

  } catch (error) {
    return res.status(401).json({ success: false, message: "Token inválido o expirado" });
  }
};
