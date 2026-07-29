import express from "express";
import bodyParser from "body-parser";
import path from "path";
import fs from "fs";
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(bodyParser.json());
app.use(express.static("public"));

// ✅ ADD THIS — serve uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// ✅ ADD THIS — cleanup uploads older than 1 hour
const cleanUploads = () => {
  const dir = path.join(__dirname, 'uploads');
  if (!fs.existsSync(dir)) return;
  const now = Date.now();
  fs.readdirSync(dir).forEach(file => {
    const filePath = path.join(dir, file);
    const age = now - fs.statSync(filePath).mtimeMs;
    if (age > 60 * 60 * 1000) {
      fs.unlinkSync(filePath);
      console.log('🗑️ Deleted old upload:', file);
    }
  });
};
cleanUploads();
setInterval(cleanUploads, 60 * 60 * 1000);

export default app;