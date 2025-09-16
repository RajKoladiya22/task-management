//routes/v1/index.ts
import { Router } from "express";
import { sendSuccessResponse } from "../../core/utils/httpResponse";

const router = Router();
router.use("/", (req, res)=>{
    sendSuccessResponse(res, 200, "Chek successfully");
});
export default router;
