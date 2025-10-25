import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRoutes from "./routes/users.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/demo")
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.error(err));

app.use("/api/users", userRoutes);

app.listen(4000, () => console.log("Servidor corriendo en puerto 4000"));
