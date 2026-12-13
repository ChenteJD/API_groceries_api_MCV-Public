import { Router } from "express";
import productsControllers from "../controllers/products.controllers.js";
const router = Router();
router.get("/getAll", productsControllers.getAll);
router.post("/insertOne", productsControllers.insertOne);
router.get("/getOne/:barcode", productsControllers.getOne);
router.put("/updateOne/:barcode", productsControllers.updateOne);
router.delete("/deleteOne/:barcode", productsControllers.deleteOne);

export default router;

