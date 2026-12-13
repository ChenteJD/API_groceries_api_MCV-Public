import { Router } from "express";
import employesControllers from "../controllers/employes.controlloers.js";
const router = Router();
router.get("/getAll", employesControllers.getAll);
router.post("/insertOne", employesControllers.insertOne);
router.get("/getOne/:id", employesControllers.getOne);
router.put("/updateOne/:id", employesControllers.updateOne);
router.delete("/deleteOne/:id", employesControllers.deleteOne);

export default router;

