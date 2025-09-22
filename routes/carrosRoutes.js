import express from "express";
import { getAllCarros, getCarroById, createCarro, deleteCarro, updateCarro, getCarroPorCor, getCarrosComFotos } from "../controllers/carrosControllers.js";

const router = express.Router();

router.get("/", getAllCarros);
router.get("/:id", getCarroById);
router.get("/cor/:cor", getCarroPorCor);
router.get("/foto/:tamanho", getCarrosComFotos);
router.post("/", createCarro);
router.delete("/:id", deleteCarro);
router.put("/:id", updateCarro);
        
export default router;