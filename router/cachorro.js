import express from 'express'
import ControllerCachorro from '../controller/cachorro.js'

const router = express.Router()

router.get("/buscar", ControllerCachorro.Buscar)
router.get("/detalhe", ControllerCachorro.Detalhe)
router.get("/criar", ControllerCachorro.Criar)
router.get("/alterar", ControllerCachorro.Alterar)
router.get("/deletar", ControllerCachorro.Deletar)

export default router