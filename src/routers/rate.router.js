import express from 'express';
import { rateController } from '../controllers/rate.controller';
import { protect } from '../common/middlewares/protect.middleware';

const rateRouter = express.Router();

// Tạo route CRUD
rateRouter.post('/create/:res_id', protect, rateController.create);//Muốn sử dụng middleware protect để lấy thông tin user, và chỉ cần truyền thêm resId (chưa làm được)
rateRouter.get('/rate-res/:res_id', protect, rateController.getRateRes);


export default rateRouter;