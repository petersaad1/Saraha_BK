import { UserModel , createOne, findOne } from "../../DB/models/index.js";
import { badRequestException, conflictException , notFoundException } from "../../common/utils/exception.js";
import { compareHash, createLoginCredentials,generateEncryption, generateHash } from "../../common/utils/index.js";
import { OAuth2Client} from 'google-auth-library';
import { ProviderEnum } from '../../common/enums/user.enum.js';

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


export const login = async (inputs , issuer) => {
  const {email, password } = inputs;
  const user = await findOne({
    model: UserModel,
    filter: { email , provider: ProviderEnum.System },
  })
  if (!user) {
    throw notFoundException("Invalid email or password");
  }
  if(!await compareHash({plaintext: password, sipherText: user.password})) {
    throw notFoundException("Invalid email or password");
  }
 return createLoginCredentials(user , issuer)
};

/*
{
  iss: 'https://accounts.google.com',
om',
  sub: '102630806880111181832',
  email: 'petersaad131@gmail.com',
  email_verified: true,
  nbf: 1773166531,
  name: 'Peter Saad',
  picture: 'https://lh3.googleusercontent.com/a/ACg8ocJ9xdAmcfiAOJynFJGvNMXn2nqjFkn7sCZL2jUDxB39gWtBAQ=s96-c',
  given_name: 'Peter',
  family_name: 'Saad',
  iat: 1773166831,
  exp: 1773170431,
  jti: '16c0f599fed3e54eff61d848cd8c4f4ac23d14d1'
}
*/ 

const verifyGoogleAccount = async (idToken) => {
  const client = new OAuth2Client();
  const ticket = await client.verifyIdToken({
    idToken,
    audience: "231472087554-pi1hfinh0iubtpopspesmqk93ei4nlg7.apps.googleusercontent.com",   
  });
  const payload = ticket.getPayload();
  if (!payload) {
    throw badRequestException({message:" Faild to verify Google account"});
  }
  return payload;
};

export const signupWithGmail = async (idToken, issuer) => {

  const payload = await verifyGoogleAccount(idToken);
  console.log(payload);
  const checkUserExist = await findOne({
    model: UserModel,
    filter: { email: payload.email }
  });
  if (checkUserExist) {
    throw conflictException("User already exist");
  }
  if(checkUserExist){
      if(checkUserExist.provider !== ProviderEnum.Google){
        throw conflictException("Email is already used with another provider");
      }
      return { status: 200, credentials: await loginWithGmail(idToken, issuer) };
  }
  const user = await createOne({
    model: UserModel,
    data: {
      firstName: payload.given_name,
      lastName: payload.family_name,
      email: payload.email,
      profilePicture: payload.picture,
      confirmEmail: new Date(),
      provider: ProviderEnum.Google
    }
  });
  return { status: 201, credentials: createLoginCredentials(user, issuer) };
};
export const loginWithGmail = async (idToken, issuer) => {

  const payload = await verifyGoogleAccount(idToken);
  console.log(payload);
  const user = await findOne({
    model: UserModel,
    filter: { email: payload.email , provider: ProviderEnum.Google },
  });
  if (!user) {
    throw conflictException("User not found");
  }
  if(checkUserExist){
      if(checkUserExist.provider !== ProviderEnum.Google){
        throw conflictException("Email is already used with another provider");
      }
      return;
  }
  return createLoginCredentials(user, issuer) ;
};