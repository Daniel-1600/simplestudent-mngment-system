import express from "express";
import studentRoutes from "./routes/studentsRoutes.js";

const app = express();
const PORT = 3000;
app.use(express.json());

app.use("/students", studentRoutes);

app.listen(PORT, () => {
  console.log("server is up");
});
