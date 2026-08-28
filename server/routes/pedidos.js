import { Router } from 'express'
import {
  crearPedido,
  obtenerPedidos,
  obtenerPedidoPorId,
  actualizarEstadoPedido,
  eliminarPedido,
} from '../controllers/pedidoController.js'

const router = Router()

router.get('/', obtenerPedidos)
router.get('/:id', obtenerPedidoPorId)
router.post('/', crearPedido)
router.patch('/:id/estado', actualizarEstadoPedido)
router.delete('/:id', eliminarPedido)

export default router
