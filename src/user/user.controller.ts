import { Request, Response } from "express";
import type { User } from "./user";
import { mongodb } from "../services/mongo";

export class UserController {

  public static async getAllUsers(req: Request, res: Response): Promise<void> {
    try {
      const users: User[] = await mongodb.collection<User>("users").find().toArray();
      res.render("users", { users });
    } catch (err) {
      console.error("Erreur lors de la récupération des utilisateurs :", err);
      res.status(500).send("Erreur interne du serveur");
    }
  }
}

export default UserController;