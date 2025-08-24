import express from 'express';
import { orderController } from '../controllers/order.controller';
import { protect } from '../common/middlewares/protect.middleware';

const orderRouter = express.Router();

// Tạo route CRUD
orderRouter.post('/create/', protect,orderController.create);


export default orderRouter;