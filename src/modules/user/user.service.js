import { USER_ACCESS_TOKEN_SECRET_KEY, USER_REFRESH_TOKEN_SECRET_KEY } from "../../../config/config.service.js";
import { TokenTypeEnum } from "../../common/enums/security.enum.js";
import { notFoundException } from "../../common/utils/exception.js";
import { createLoginCredentials, decodeToken } from "../../common/utils/index.js";
import { findOne } from "../../DB/models/database.repository.js"
import { UserModel } from "../../DB/models/user.model.js"
import jwt from "jsonwebtoken";

export const profile   =async (user)=>{
    return user; 

}
export const rotateToken   =async (token, issuer)=>{
    return createLoginCredentials(user , issuer)
}