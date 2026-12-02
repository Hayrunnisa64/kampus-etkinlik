import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401)
      .json({ error: { message: "Authentication required" } });
  }
  const token = header.slice("Bearer ".length);
  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401)
      .json({ error: { message: "Invalid or expired token" } });
  }
  req.user = { id: payload.sub };
  next();
}