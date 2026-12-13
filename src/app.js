import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import productsRoutes from "./routes/products.routes.js";
import customerRoute  from "./routes/customer.routes.js";
import employesRoutes from "./routes/employes.routes.js";

import "./database.js";
const app = express();
//settings
app.set('port', process.env.PORT || 3000);
//middlewares
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
// Por defecto acepta peticiones de cualquier origen (solo para desarrollo local).
// En producción pon en el archivo .env la dirección de tu PWA, por ejemplo:
// CORS_ORIGIN=http://localhost:5173
app.use(cors({
    origin: process.env.CORS_ORIGIN || "*"
}));

//routes
app.use('/api/products', productsRoutes);
app.use('/api/customers', customerRoute);
app.use('/api/employes', employesRoutes);
export default app;