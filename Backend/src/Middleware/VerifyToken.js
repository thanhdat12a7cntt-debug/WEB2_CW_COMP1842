import jwt from "jsonwebtoken";

const verifyToken = (req, res, next) => {

  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "You are not logged in (Missing token)"
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Token does not exist"
    });
  }

  try {

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "SECRET_KEY"
    );

    req.user = decoded;

    next();

  } catch (err) {

    return res.status(403).json({
      message: "Invalid token"
    });

  }
};

export default verifyToken;