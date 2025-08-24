import { PrismaClient } from "../../../generated/prisma";

const prisma = new PrismaClient()

try{   
   await prisma.$executeRaw `select 1+1 as sum`
   console.log("PRISMA: \t connect succefully")
}
catch(error){
    console.error("PRISMA: \t connect fail", error)
}

export default prisma