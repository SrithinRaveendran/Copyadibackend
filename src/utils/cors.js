import cors from "cors";

export function corsMiddleware() {
  const allow = process.env.ALLOWED_ORIGIN?.split(",") || ["*"];
  return cors({
    origin: (origin, cb) => {
      if (!origin || allow.includes("*") || allow.includes(origin)) cb(null, true);
      else cb(new Error("Not allowed by CORS"));
    },
    credentials: true,
  });
}
