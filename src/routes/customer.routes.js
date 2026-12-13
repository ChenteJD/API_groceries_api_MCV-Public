import { Router } from "express";
import customerControllers from "../controllers/customer.controllers.js";
const router = Router();
router.get("/getAll", customerControllers.getAll);
router.post("/insertOne", customerControllers.insertOne);
router.get("/getOne/:id", customerControllers.getOne);
router.put("/updateOne/:id", customerControllers.updateOne);
router.delete("/deleteOne/:id", customerControllers.deleteOne);

export default router;

