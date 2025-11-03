import express from 'express';
import { UserController } from './user.controller';



export const UserRouter = express.Router();

UserRouter.get('/all', UserController.getAllUsers)