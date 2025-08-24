import prisma from "../common/prisma/init.prisma";

export const likeService = {
   create: async function (req) {
      const user_id=req.user.user_id
      const res_id=req.params.res_id
      const cre = await prisma.like_res.create(
         {
            data:{
               user_id:Number(user_id),
               res_id:Number(res_id),
               date_like: new Date(),
            }
         }
      )      
      return true;
   },
   
   getLikeRes: async function (req) {
      const user_id=Number(req.user.user_id)
      const res_id=Number(req.params.res_id)
      const likes = await prisma.like_res.findMany({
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