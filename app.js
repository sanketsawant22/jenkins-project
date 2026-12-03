import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello World!");
  console.log(
    "Request received at / endpoint ${new Date().toISOString()} from ${req.ip}",
  );
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.send("Server is healthy!");
  console.log(
    "Health check requested at /health endpoint ${new Date().toISOString()} from ${req.ip}",
  );
});

export default app;
