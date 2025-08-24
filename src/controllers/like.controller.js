import { responseSuccess } from "../common/helpers/response.helper";
import { likeService } from "../services/like.service";

export const likeController = {
   create: async function (req, res, next) {
      const result = await likeService.create(req);
      const response = responseSuccess(result, `Create like successfully`);
      res.status(response.statusCode).json(response);
   },

   getLikeRes: async function (req, res, next) {
      const result = await likeService.getLikeRes(req);
      const response = responseSuccess(result, `Get all likes successfully`);
      res.status(response.statusCode).json(response);
   },

   
};