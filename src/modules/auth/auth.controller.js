import { Router } from "express";
import { signup, login, signupWithGmail } from "./auth.service.js";
import SuccessResponse from "../../common/utils/respone/success.response.js";

const router = Router();

router.post("/signup", async (req, res, next) => {
  const account = await signup(req.body);
  return SuccessResponse(res, "User created successfully", account, 201);
});

router.post("/login", async (req, res, next) => {
  const crede = await login(req.body , `${req.protocol}://${req.host}`);

  return SuccessResponse(res, "User logged in successfully", crede, 200);
});

router.post("/signup/gmail", async (req, res, next) => {
  const { status, credentials } = await signupWithGmail(req.body.idToken , `${req.protocol}://${req.host}`);
  return SuccessResponse(res, "User created successfully", { ...credentials }, status);
});

export default router;
