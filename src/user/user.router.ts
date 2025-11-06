import express from 'express';
import { userController } from './user.controller';



export const UserRouter = express.Router();

UserRouter.get('/all', userController.getAllUsers)

UserRouter.get('/login', userController.getLogin)

UserRouter.post("/login", express.urlencoded(), userController.login);

UserRouter.get('/logout', userController.logout);