import { Router } from 'express'
import { signup, login } from './auth.service.js';
import SuccessResponse from '../../common/utils/respone/success.response.js';
const router = Router(); 
router.post("/signup", async (req, res, next) => {
    try {
        const account = await signup(req.body)
        return new SuccessResponse("User created successfully", account, 201).send(res)
    } catch (error) {
        next(error)
    }
})
router.post("/login", async (req, res, next) => {
    try {
        const account = await login(req.body)
        return new SuccessResponse("User logged in successfully", account, 200).send(res)
    } catch (error) {
        next(error)
    }
})

export default router