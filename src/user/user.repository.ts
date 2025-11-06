import { mongodb } from "../services/mongo";
import { User } from "./user";

class UserRepository {
    private readonly collection = mongodb.collection<User>('users');

    async findAll(): Promise<User[]> {
        return await this.collection.find().toArray();
    }

    async findByUserName(userName: string): Promise<User | null> {
        
        return await this.collection.findOne({ userName });
    }
}

export const userRepository = new UserRepository;