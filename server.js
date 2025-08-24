import express from "express"
import rootRouter from "./src/routers/root.router";
import { responseError } from "./src/common/helpers/response.helper";
import jwt from "jsonwebtoken";
import { statusCodes } from "./src/common/helpers/status-code.helper";
const app=express()
app.use(express.json())
app.use("/api", rootRouter)
app.use((err, req, res, next) => { 
       if (err instanceof jwt.JsonWebTokenError) err.code = statusCodes.UNAUTHORIZED;
       if (err instanceof jwt.TokenExpiredError) err.code = statusCodes.FORBIDDEN;
       const resData=responseError(err?.message, err.statusCode, err?.stack)       
       res.status(resData.statusCode).json(resData)    
    });
const port = 3069
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`)})
