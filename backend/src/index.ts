import express, { Express } from 'express';
import routes from '@/routes';
import cors from "cors";

const app = express();


// Read from env
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: FRONTEND_ORIGIN,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);

app.use(express.json());

routes(app);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});