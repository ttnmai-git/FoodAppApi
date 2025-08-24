import { responseSuccess } from "../common/helpers/response.helper";
import { rateService } from "../services/rate.service";

export const rateController = {
   create: async function (req, res, next) {
      const result = await rateService.create(req);
      const response = responseSuccess(result, `Create rate successfully`);
      res.status(response.statusCode).json(response);
   },

   getRateRes: async function (req, res, next) {
      const result = await rateService.getRateRes(req);
      const response = responseSuccess(result, `Get all rates successfully`);
      res.status(response.statusCode).json(response);
   },

   
};