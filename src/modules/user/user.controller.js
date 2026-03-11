import { Router } from "express";
import { profile, rotateToken } from "./user.service.js";
import { SuccessResponse } from "../../common/utils/index.js";
import { authentication } from "../../middleware/authentication.middleware.js";
import { TokenTypeEnum } from "../../common/enums/security.enum.js";

const router = Router();

router.get("/",
    authentication(),
     async (req, res, next) => {
    const account = await profile(req.user);
    return SuccessResponse(res, "Success", { account });
});

router.get('/rotate-token',
    authentication(TokenTypeEnum.REFRESH),
     async (req, res, next) => {
    const credentials = await rotateToken(req.user , "issuer");
    return SuccessResponse(res, "Success", { credentials });
});

export default router;

