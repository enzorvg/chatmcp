import express from "express";
import { discussController } from "./discuss.controller";
import { connectionRequired } from "../user/user.middleware";

export const discussRouter = express.Router();

discussRouter.use(connectionRequired);

discussRouter.get("/", discussController.discuss);
