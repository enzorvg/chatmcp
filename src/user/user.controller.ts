import { Request, Response } from "express";
import type { User } from "./user";
import { userRepository } from "./user.repository";
import bcrypt from "bcrypt";
import { AllUserView } from "./view/allUser";
import { LoginView } from "./view/login";
import { ObjectId } from "bson";

class UserController {

    public async getAllUsers(req: Request, res: Response): Promise<void> {
        try {
        const users: User[] = await userRepository.findAll();
        res.send(AllUserView({users}));
        } catch (err) {    
        console.error("Erreur lors de la récupération des utilisateurs :", err);
        res.status(500).send("Erreur interne du serveur");
        }
    }

    public getLogin(req: Request, res: Response): void {
        res.send(LoginView());
    }

    public async login(req: Request, res: Response): Promise<void> {
        const { userName, password } = req.body ?? {};
        try {

        if(userName == undefined)
        {
            throw new Error("Utilisateur Undefined.");
;
        }
        const user: User | null = await userRepository.findByUserName(userName);
        if (!user) {
            throw new Error("Utilisateur non trouvé.");
        }
        const passwordMatches = await bcrypt.compare(password, user.hashedPassword);
        
        
        if (!passwordMatches) {
            throw new Error("Mot de passe incorrect.");
        }


        req.session.regenerate((err) => {
                if (err) {
                    console.error("Erreur session.regenerate:", err);
                    return res.status(500).send("Erreur de session");
                }
                req.session.user = user;
                res.redirect('/');
            });
        } catch (err) {
        throw new Error("Erreur " + err);    
        }
        
    }

    public async logout(req: Request, res: Response): Promise<void>  {
        req.session.destroy((err) => {
            if (err) {
                console.error("Erreur lors de la destruction de la session :", err);
                return res.status(500).send("Erreur lors de la déconnexion");
            }
            res.clearCookie('connect.sid');
            res.redirect('/');
        });
    }

    public getUserFromSession(req: Request): User
    {
        const sessionUser = req.session?.user;
        if (!sessionUser) {
            throw new Error("Aucun utilisateur en session.");
        }
        sessionUser._id = new ObjectId(sessionUser._id)

        return sessionUser
    }
}

export const userController =  new UserController();