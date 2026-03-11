import { TokenTypeEnum } from "../common/enums/security.enum.js";
import { login } from "../modules/auth/auth.service.js";
import { decodeToken } from "../common/utils/index.js";
import { badRequestException } from "../common/utils/exception.js";

export const authentication = (tokenType = TokenTypeEnum.ACCESS) => {
  return async (req, res, next) => {
    const [schema , credentials] = req.headers.authorization?.split(" ") || [];
    if (!schema || !credentials) {
      throw badRequestException({message: "Missing Authentication Credentials"});
    }
    switch (schema) {
        case "Basic":
            const [email , password] = Buffer.from(credentials, "base64").toString().split(":") || [];
            await login({ email, password }, `${req.protocol}://${req.host}`);
            break;
        case 'Bearer':
            req.user = await decodeToken({ token: credentials, tokenType });
            break;    
        default:
                throw badRequestException({message: "Unsupported Authentication Schema"});
            break;
    }
  }
}

export const authorization = (accessRoles = []) => {
    return async (req, res, next) => {
      if (!accessRoles.includes(req.user.role)) {
        throw badRequestException({message: "Unauthorized Access"});
      }
      next();
    }

}