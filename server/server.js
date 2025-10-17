import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import pageRoutes from "./routes/pages.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Настройка шаблонизатора
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Отдаём статические файлы из React-билда
app.use(express.static(path.join(__dirname, "../client/dist")));

// Маршруты для серверных страниц
app.use("/page", pageRoutes);

// Любой другой маршрут → React SPA
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});

const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
