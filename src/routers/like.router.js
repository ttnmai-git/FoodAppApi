import express from 'express';
import { likeController } from '../controllers/like.controller';
import { protect } from '../common/middlewares/protect.middleware';

const likeRouter = express.Router();

// Tạo route CRUD
likeRouter.post('/create/:res_id', protect,likeController.create);
likeRouter.get('/like-res/:res_id', protect,likeController.getLikeRes);


export default likeRouter;