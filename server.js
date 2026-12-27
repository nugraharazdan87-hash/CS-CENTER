import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.FRONTEND_URL || true
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    name: "CS-CENTER",
    message: "Backend berhasil berjalan",
    whatsapp: {
      utama: "belum_terhubung",
      kedua: "belum_terhubung"
    }
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "online"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`CS-CENTER berjalan di port ${PORT}`);
});
