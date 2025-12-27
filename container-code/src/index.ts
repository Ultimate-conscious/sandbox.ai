import express from "express";

const app = express();
app.use(express.json());

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});

app.listen(process.env.AGENT_PORT, () => {
  console.log("Agent running on port", process.env.AGENT_PORT);
});
