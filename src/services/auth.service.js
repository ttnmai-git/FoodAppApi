import { BadRequestException } from "../common/helpers/exception.helper";
import prisma from "../common/prisma/init.prisma";
import bcrypt from "bcrypt"
import { tokenService } from "./token.service";

export const authService = {
   
   register: async function (req) {
      const {email, password, full_name}=req.body;
      const userExist = await prisma.user.findFirst({
         where:{
            email:email,
         }
      })
      if(userExist){
         throw new BadRequestException("This email had an account!")
      }
      const passwordHash=bcrypt.hashSync(password,10)
      await prisma.user.create({
         data:{
            email:email,
            password:passwordHash,
            full_name:full_name,
         }
      })
      return true  
   },

   login: async function (req) {
      const {email, password} = req.body
      const userExist= await prisma.user.findFirst({
         where:{
            email:email,
         }
      })
      if(!userExist){
         throw new BadRequestException("User does not exist, please register!")
      }
      const isPassword = bcrypt.compareSync(password, userExist.password); 
      if (!isPassword){
         throw new BadRequestException("Invalid password!")
      }
      const tokens=tokenService.createTokens(userExist.user_id)
      return tokens;
   },

   getInfo:(req) => {//req có được từ  middleware protect truyền qua
      delete req.user.password;//xóa password trước khi trả về
      return req.user;
    },

    refreshToken:async(req) => {
      const {accessToken, refreshToken} = req.body
      // verify accessToken (trường hợp hết hạn): bỏ kiểm tra hết hạn
        const decodeAccessToken = tokenService.verifyAccessToken(accessToken, { ignoreExpiration: true });
        const decodeRefreshToken = tokenService.verifyRefreshToken(refreshToken);
        if (decodeAccessToken.userId !== decodeRefreshToken.userId) throw new UnauthorizedException("Token Invalid");
        const user = await prisma.user.findUnique({
            where: {
                user_id: decodeRefreshToken.userId,
            },
        });
        if (!user) throw new UnauthorizedException("User Invalid");
        const tokens = tokenService.createTokens(user.user_id);        
        return tokens;      
    }
};