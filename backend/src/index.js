import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import productosRouter from './routes/productos.js';
import usuariosRouter from './routes/usuarios.js';
import authRouter from './routes/auth.js';

const app = express();
app.use(cors());
app.use(express.json());


app.use('/productos', productosRouter);
app.use('/usuarios', usuariosRouter);
app.use('/auth', authRouter);

app.listen(process.env.PORT, () => {
  console.log(`Servidor backend iniciado en puerto ${process.env.PORT}`);
});
