import { ObjectId } from "bson";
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

    async updateEmail(userId: ObjectId, email: string): Promise<boolean> {
        const result = await this.collection.updateOne(
            { _id: userId },
            { $set: { email } }
        )

        console.log(result)
        return result.modifiedCount == 1;
        
    }
    
}

export const userRepository = new UserRepository;