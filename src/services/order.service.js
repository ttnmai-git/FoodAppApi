import prisma from "../common/prisma/init.prisma";

export const orderService = {
   create: async function (req) {
      const user_id=req.user.user_id
      const {food_id, amount, code, arr_sub_id}=req.body
      const cre = await prisma.order.create(
         {
            data:{
               user_id: parseInt(user_id),
               food_id: parseInt(food_id),
               amount: parseInt(amount),
               code: code || null,
               arr_sub_id: arr_sub_id || null,
            }
         }
      )      
      return true;
   },     

      
};