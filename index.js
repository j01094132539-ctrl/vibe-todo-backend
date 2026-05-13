require("dotenv").config();

const dns = require("dns");
if (process.env.DNS_SERVERS) {
  dns.setServers(
    process.env.DNS_SERVERS.split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  );
}
if (typeof dns.setDefaultResultOrder === "function") {
  dns.setDefaultResultOrder("ipv4first");
}

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const todosRouter = require("./routes/todos");

const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || true,
    credentials: true,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, service: "todo-backend" });
});
app.get("/health", (req, res) => {
  const states = ["disconnected", "connected", "connecting", "disconnecting"];
  res.json({ ok: true, mongo: states[mongoose.connection.readyState] || "unknown" });
});
app.use("/todos", todosRouter);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/todo";

app.listen(PORT, () => {
  console.log(`서버가 ${PORT}번 포트에서 실행 중입니다.`);
});

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("몽고디비 연결 성공"))
  .catch((err) => console.error("몽고디비 연결 실패:", err));
