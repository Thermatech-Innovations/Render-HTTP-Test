const express = require("express");
const app = express();

// Parse JSON bodies
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.send("OK");
});

app.post("/ingest", (req, res) => {
  console.log("POST /ingest body:", req.body);
  res.status(200).json({ ok: true, received: req.body });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
