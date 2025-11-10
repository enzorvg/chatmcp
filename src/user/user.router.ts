import express from 'express';
import { userController } from './user.controller';
import { validateBody } from './user.middleware';
import z from 'zod';

const emailSchema = z.object({
    email: z.string().min(1)
});

export const UserRouter = express.Router();

UserRouter.get('/all', userController.getAllUsers)

UserRouter.get('/login', userController.getLogin)

UserRouter.post("/login", express.urlencoded(), userController.login);

UserRouter.get('/profile',userController.profile.bind(userController))
UserRouter.get('/editEmail', userController.editEmail.bind(userController));
UserRouter.post('/updateEmail', express.urlencoded(), validateBody(emailSchema), userController.updateEmail.bind(userController));

UserRouter.get('/logout', userController.logout);
