import { SALT_ROUND } from "../../../config/config.service.js";
import { UserModel , createOne, findOne } from "../../DB/models/index.js";
import { conflictException , notFoundException } from "../../common/utils/exception.js";
import { hash , compare  } from "bcrypt";
import { compareHash, generateDecryption, generateEncryption, generateHash } from "../../common/utils/index.js";
import { HashApproaxhEnum } from "../../common/enums/security.enum.js";

export const signup = async (inputs) => {
  const { username, email, password, phone } = inputs;
  const normalized = username?.trim().replace(/\s+/g, ' ') || '';
  const [firstName, ...lastParts] = normalized.split(' ');
  const lastName = lastParts.join(' ');
  const checkUserExist = await findOne({
    model: UserModel,
    filter: { email }
  });
  if (checkUserExist) {
    throw conflictException("User already exist");
  }
  const user = await createOne({
    model: UserModel,
    data: {
      firstName,
      lastName,
      email,
      password: await generateHash({plaintext: password}),
      phone : await generateEncryption(phone)
    },
  });
  return user;
};


export const login = async (inputs) => {
  const {email, password } = inputs;
  const user = await findOne({
    model: UserModel,
    filter: { email},
  })
  if (!user) {
    throw notFoundException("Invalid email or password");
  }
  if(!await compareHash({plaintext: password, sipherText: user.password})) {
    throw notFoundException("Invalid email or password");
  }
  user.phone = await generateDecryption(user.phone);
  return user;
};