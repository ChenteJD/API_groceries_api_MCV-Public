import mongoose from "mongoose";
import "dotenv/config";

// Aquí va tu URI de MongoDB: ponla en el archivo .env como MONGODB_URI.
// Ejemplo: MONGODB_URI=mongodb+srv://TU_USUARIO:TU_CONTRASEÑA@TU_CLUSTER.mongodb.net/TU_BASE_DE_DATOS
// Nunca escribas tu URI con usuario y contraseña directamente en este archivo.
const mongoUri = process.env.MONGODB_URI;

if (mongoUri) {
  mongoose
    .connect(mongoUri)
    .then(() => console.log("La DB ya esta jalando al 100"))
    .catch((err) => console.error(err));
} else {
  console.error("Falta MONGODB_URI en el archivo .env. Copia .env.example a .env y pon ahí tu URI de MongoDB.");
}

export default mongoose;
