import prisma from "../common/prisma/init.prisma";

export const rateService = {
   create: async function (req) {
      const user_id=req.user.user_id
      const res_id=req.params.res_id
      const {amount}=req.body
      const cre = await prisma.rate_res.create(
         {
            data:{
               user_id:Number(user_id),
               res_id:Number(res_id),
               amount:Number(amount),
               date_rate: new Date(),
            }
         }
      )      
      return true;
   },
   
   getRateRes: async function (req) {
      const user_id=Number(req.user.user_id)
      const res_id=Number(req.params.res_id)
      const likes = await prisma.rate_res.findMany({
         where:{
            AND: [
               { user_id:user_id },
               { res_id:res_id }
    ]
         }
      })
      const total=likes.length
      return {
         total:total,
         datas:likes,
      };
   },

   
   
};