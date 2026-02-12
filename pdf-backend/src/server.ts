import app from "./app.js";
import "dotenv/config";

const PORT = Number(process.env.PORT || 4000);

app.get("/", (_req, res) => {
  res.json({ data: "Hello world" });
});

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true });
});



app.listen(PORT,"0.0.0.0", () => {
  console.log(`Server started at http://localhost:${PORT}`);
});