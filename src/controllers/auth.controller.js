import { responseSuccess } from "../common/helpers/response.helper";
import { authService } from "../services/auth.service";

export const authController = {
   create: async function (req, res, next) {
      try {
         const result = await authService.create(req);
         const response = responseSuccess(result, `Create auth successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },

   findAll: async function (req, res, next) {
      try {
         const result = await authService.findAll(req);
         const response = responseSuccess(result, `Get all auths successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },

   findOne: async function (req, res, next) {
      try {
         const result = await authService.findOne(req);
         const response = responseSuccess(result, `Get auth #${req.params.id} successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },

   update: async function (req, res, next) {
      try {
         const result = await authService.update(req);
         const response = responseSuccess(result, `Update auth #${req.params.id} successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },

   remove: async function (req, res, next) {
      try {
         const result = await authService.remove(req);
         const response = responseSuccess(result, `Remove auth #${req.params.id} successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },

   register: async function (req, res, next) {
      try {
         const result = await authService.register(req);
         const response = responseSuccess(result, `Register successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },

   login: async function (req, res, next) {
      try {
         const result = await authService.login(req);
         const response = responseSuccess(result, `Login successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },

   getInfo: async function (req, res, next) {
      try {
         const result = await authService.getInfo(req);
         const response = responseSuccess(result, `Get info successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   },
   refreshToken: async function (req, res, next) {
      try {
         const result = await authService.refreshToken(req);
         const response = responseSuccess(result, `refreshToken successfully`);
         res.status(response.statusCode).json(response);
      } catch (err) {
         next(err);
      }
   }
};