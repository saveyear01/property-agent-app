import express, { Express } from 'express';
import routes from '@/routes';

const app = express();
app.use(express.json());

routes(app);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});