require("dotenv").config();
const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const rideRoutes = require("./routes/rides");
const bookingRoutes = require("./routes/bookings");
const aiRoutes = require("./routes/ai");
const reviewRoutes = require("./routes/reviews");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || "*", methods: ["GET", "POST"] },
});

// Make io accessible inside route handlers via req.app.get("io")
app.set("io", io);

app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

connectDB();

app.get("/", (req, res) => res.json({ status: "Smart Ride Share API running" }));

app.use("/api/auth", authRoutes);
app.use("/api/rides", rideRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/reviews", reviewRoutes);

// ---- Socket.IO real-time layer ----
io.on("connection", (socket) => {
  // Frontend calls socket.emit("identify", userId) right after connecting
  socket.on("identify", (userId) => {
    socket.join(`user:${userId}`);
  });

  socket.on("disconnect", () => {});
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
