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
app.use("/todos", todosRouter);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/todo";

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true, }).then(() => {
    console.log("몽고디비 연결 성공");
    app.listen(PORT, () => {
      console.log(`서버가 ${PORT}번 포트에서 실행 중입니다.`);
    });
  })
  .catch((err) => {
    console.error("몽고디비 연결 실패:", err);
  });
