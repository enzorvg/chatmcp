import { ObjectId } from 'bson'
;
import { mongodb } from '../services/mongo';
import { Chat, ChatInfo } from './chat';
import { ModelMessage } from 'ai';
import { valkey } from '../services/valkey';
// export class ChatRepository1<Message> {
//     // stockage des conversations, associées à un identifiant
//     private chats = new Map<string, Message[]>

//     // ajoute une conversation au repository et retourne son identifiant
//     create(chat: Message[]): string {

//         const numero = new ObjectId();
//         const id = numero.toHexString();
//         this.chats.set(id, chat)
//         return id;

//     }
    
//     // retourne vrai si une conversation existe, faux sinon
//     exists(chatId: string): boolean {
//         if (this.chats.has(chatId))
//             return true;
//         return false;
//     }
    
//     // retourne la conversation associée à l'identifiant
//     // lance une erreur si la conversation n'existe pas
//     find(chatId: string): Message[] {
//         if(!this.exists(chatId))
//             throw new Error('chatId invalide : ' + chatId)
//         return this.chats.get(chatId) as Message[];
//     }

//     // ajoute des messages à la conversation associée à l'identifiant
//     // lance une erreur si la conversation n'existe pas
//     addMessages(chatId: string, chat: Message[]): void { 

//         const message : Message[] = this.find(chatId);
//         message.push(...chat);
//         this.chats.set(chatId,message)

//     }
// }

class ChatRepository {
    private readonly collection = mongodb.collection<Chat>('chats');

    async clear(): Promise<void> {
        await this.collection.deleteMany({});
    }

    async create(userId: string): Promise<string> {
        const _id = new ObjectId();
        const userObjectId = new ObjectId(userId);
        const now = new Date();

        const chat: Chat = {
            _id,
            userId: userObjectId,
            title: "Nouvelle conversation",
            creationDate: now,
            lastModificationDate: now,
            messages: [],
            messageCount:0
        };

        await this.collection.insertOne(chat);
        await writeToCache(chat)
        return _id.toHexString();
    }

    async exists(chatId: string): Promise<boolean> {
        const _id = new ObjectId(chatId);
        const doc = await this.collection.findOne({ _id }, { projection: { _id: 1 } });
        await readFromCache(chatId)
        return !!doc;
    }

    async find(chatId: string): Promise<Chat> {
        const _id = new ObjectId(chatId);
        const doc = await this.collection.findOne({ _id });
        if (!doc) {
            throw new Error("Conversation introuvable.");
        }
        await readFromCache(chatId)
        return doc as Chat;
    }

    async addMessages(chatId: string, messages: ModelMessage[]): Promise<void> {
        if (!messages || messages.length === 0) {
            return;
        }

        const _id = new ObjectId(chatId);
        const now = new Date();
        

        const result = await this.collection.updateOne(
            { _id },
            {
                $push: { messages: { $each: messages } },
                $set: { lastModificationDate: now }
            }
        );

        if (result.matchedCount === 0) {
            throw new Error("Conversation introuvable.");
        }
        const chat = await this.find(chatId)
        await writeToCache(chat)
    }

    async updateTitle(ChatId: string, title: string): Promise<boolean> {
        const _id = new ObjectId(ChatId);
        const result = await this.collection.updateOne(
            { _id: _id },
            { $set: { title } }
        )
        const chat = await this.find(ChatId)
        await writeToCache(chat)
        return result.modifiedCount == 1;
        
    }

    async getChatbyUser(user: ObjectId, chatId: string): Promise<boolean>{
        const _id = new ObjectId(chatId)
        console.log(user, _id)
        const chat = await this.collection.findOne({
        _id: _id,
        userId: user
        });
        await readFromCache(chatId)
        return chat !== null;
    }

    async aggregateByUserId(
    userId: string,
    pageSize: number,
    page: number,
    searchText: string,
    ): Promise<{ count: number; chatInfos: ChatInfo[] }> {
        const userObjectId = new ObjectId(userId);
        let skip = (page - 1) * pageSize;

        if(skip < 0)
        {
            skip = 0
        }
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const match : any = { userId: userObjectId };

        if (searchText && searchText.trim() !== "") {
            match.title = { $regex: searchText, $options: "i" };
        }

        const pipeline = [
            { $match: match },

            {
            $facet: {
                chats: [
                { $sort: { lastModificationDate: -1 } },
                { $skip: skip },
                { $limit: pageSize },
                {
                    $project: {
                    _id: 1,
                    title: 1,
                    creationDate: 1,
                    lastModificationDate: 1,
                    messageCount: 1
                    }
                }
                ],

                counts: [
                { $count: "count" }
                ]
            }
            }
        ];

        const results = await this.collection.aggregate(pipeline).toArray();
        const facet = results[0];
        console.log(facet.counts[0]?.count ?? 0)
        return {
            count: facet.counts[0]?.count ?? 0,
            chatInfos: facet.chats ?? []
        };
    }


    async delete(chatId: string): Promise<boolean>{
        const _id = new ObjectId(chatId)
        const result = await this.collection.deleteOne(
            { _id: _id },
        )
        await deleteFromCache(chatId)
        let bool = true;
        console.log("resultat : " , result.deletedCount)
        if (result.deletedCount != 1){
            bool = false
            throw new Error("Erreur lors de la suppression du chat") 
        }   
        return bool

    }


     


}
async function  writeToCache(chat: Chat): Promise<void> {
        if(!chat || !chat._id)
        {
            throw  new Error("Chat Error");
            return;
        }
        const key = `chat:${chat._id.toString()}`;
        console.log(`Écriture dans le cache pour le chatId : ${chat._id}`);
        await valkey.set(key, JSON.stringify(chat))

    }

async function readFromCache(chatId: string): Promise<Chat | undefined> {
    const key = `chat:${chatId}`;
    const cached = await valkey.get(key);

    if (!cached) {
        return undefined;
    }
    console.log(`Utilisation des données mises en cache pour le chatId : ${chatId}`);
    const chat = JSON.parse(cached, (prop, value) => {
        if (prop === "creationDate" || prop === "lastModificationDate") {
            return new Date(value);
        }
        return value;
    });
    return chat as Chat;
}

async function deleteFromCache(chatId: string): Promise<boolean> {
    const key = `chat:${chatId}`;
    const result = await valkey.del(key); 
    let bool = true;
    console.log(`Suppression des donnée concernant le chatId: ${chatId}`)
    if (result === 1) {
        console.log(`Cache supprimé pour la clé ${key}`);
    } else {
        bool = false
        console.warn(`deleteFromCache : échec de suppression pour ${key}`);
    }
    return bool
}




export const chatRepository = new ChatRepository();

// async function tests() {
//     await ChatRepository.clear();
    
//     console.log('Création de conversations');

//     const userId1 = new ObjectId().toHexString();
//     const userId2 = new ObjectId().toHexString();
//     const [id1, id2] = [
//         await chatRepository.create(userId1),
//         await chatRepository.create(userId2),
//     ];

//     console.log('Taille des identifiants (24)');

//     console.assert(id1.length == 24, 'id1 : ' + id1);
//     console.assert(id2.length == 24, 'id2 : ' + id2);

//     console.log('Identifiants tous différents');

//     console.assert(id1 != id2, 'id1 : ' + id1 + '\nid2 : ' + id2);

//     console.log('Méthode exists');

//     console.assert(await chatRepository.exists(id1), 'id1 : ' + id1);
//     console.assert(await chatRepository.exists(id2), 'id2 : ' + id2);

//     console.log('Méthode find');

//     let chat1 = await chatRepository.find(id1);
//     console.assert(chat1.userId.toHexString() == userId1, 'chat1.userId : ' + chat1.userId.toHexString() + '\nuserId1 : ' + userId1);
//     console.assert(chat1.messages.length == 0, 'chat1.messages.length : ' + chat1.messages.length);
//     console.assert(chat1.title == 'Nouvelle conversation', 'chat1.title : ' + chat1.title);
//     console.assert(chat1.creationDate.getTime() == chat1.lastModificationDate.getTime(), 'chat1.creationDate : ' + chat1.creationDate.getTime() + '\nchat1.lastModificationDate : ' + chat1.lastModificationDate.getTime());

//     let chat2 = await chatRepository.find(id2);
//     console.assert(chat2.userId.toHexString() == userId2, 'chat2.userId : ' + chat2.userId.toHexString() + '\nuserId2 : ' + userId2);
//     console.assert(chat2.messages.length == 0, 'chat2.messages.length : ' + chat2.messages.length);
//     console.assert(chat2.title == 'Nouvelle conversation', 'chat2.title : ' + chat2.title);
//     console.assert(chat2.creationDate.getTime() == chat2.lastModificationDate.getTime(), 'chat2.creationDate : ' + chat2.creationDate.getTime() + '\nchat2.lastModificationDate : ' + chat2.lastModificationDate.getTime());

//     console.log('Méthode find (erreur)');

//     try {
//         const badId = new ObjectId().toHexString();
//         await chatRepository.find(badId);
//         console.assert(false);
//     } catch {
//         console.assert(true);
//     }

//     console.log('Méthode addMessages');

//     await chatRepository.addMessages(id1, [
//         {
//             role: 'user',
//             content: 'Bonjour'
//         }
//     ]);
    
//     await chatRepository.addMessages(id1, [
//         {
//             role: 'assistant',
//             content: 'Bonjour. Comment puis-je vous aider ?'
//         }
//     ]);

//     await chatRepository.addMessages(id2, []);

//     chat1 = await chatRepository.find(id1);
//     chat2 = await chatRepository.find(id2);

//     console.assert(chat1.messages.length == 2, 'chat1.messages.length : ' + chat1.messages.length);
//     console.assert(chat1.creationDate.getTime() < chat1.lastModificationDate.getTime(), 'chat1.creationDate : ' + chat1.creationDate + '\nchat1.lastModificationDate : ' + chat1.lastModificationDate);
//     console.assert(chat1.messages[0].role == 'user', 'chat1.messages[0].role : ' + chat1.messages[0].role);
//     console.assert(chat1.messages[0].content == 'Bonjour', 'chat1.messages[0].content : ' + chat1.messages[0].content);
//     console.assert(chat1.messages[1].role == 'assistant', 'chat1.messages[1].role : ' + chat1.messages[1].role);
//     console.assert(chat1.messages[1].content == 'Bonjour. Comment puis-je vous aider ?', 'chat1.messages[1].content : ' + chat1.messages[1].content);   

//     console.assert(chat2.messages.length == 0, 'chat2.messages.length : ' + chat2.messages.length);
//     console.assert(chat2.creationDate.getTime() == chat2.lastModificationDate.getTime(), 'chat2.creationDate : ' + chat2.creationDate + '\nchat2.lastModificationDate : ' + chat2.lastModificationDate);

//     console.log('Méthode addMessages (erreur)');

//     try {
//         const badId = new ObjectId().toHexString();
//         await chatRepository.addMessages(badId, [{ role: 'user', content: 'Bonjour' }]);
//         console.assert(false);
//     } catch {
//         console.assert(true);
//     }
// }

// tests().catch(e => console.error(e));


// // Code de test, à mettre en commentaire une fois que toutes les méthodes seront correctement implémentées.
// const repository = new ChatRepository<string>

// console.log('Création de conversations');

// const [id1, id2, id3] = [
// repository.create(['a', 'b']),
// repository.create(['c', 'd', 'e']),
// repository.create([])
// ];

// console.log('taille des identifiants (24)');

// console.assert(id1.length == 24);
// console.assert(id2.length == 24);
// console.assert(id3.length == 24);

// console.log('Identifiants tous différents');

// console.assert(id1 != id2);
// console.assert(id1 != id3);
// console.assert(id2 != id3);

// console.log('Méthode exists');

// console.assert(repository.exists(id1));
// console.assert(repository.exists(id2));
// console.assert(repository.exists(id3));

// console.log('Méthode find');

// console.assert(repository.find(id1).length == 2);
// console.assert(repository.find(id2).length == 3);
// console.assert(repository.find(id3).length == 0);

// console.log('Méthode find (erreur)');;

// try {
//     repository.find('pas_bon');
//     console.assert(false);
// } catch (e) {
//     console.assert((e as Error).message == 'chatId invalide : pas_bon');
// }

// console.log('Méthode addMessages');

// repository.addMessages(id1, ['x', 'y', 'z']);
// repository.addMessages(id2, []);

// console.assert(repository.find(id1).length == 5);
// console.assert(repository.find(id1)[1] == 'b');
// console.assert(repository.find(id1)[2] == 'x');
// console.assert(repository.find(id1)[4] == 'z');
// console.assert(repository.find(id2).length == 3);

// console.log('Méthode addMessages (erreur)');

// try {
//     repository.addMessages('pas_bon', [ 'a', 'b', 'c' ]);
//     console.assert(false);
// } catch (e) {
//     console.assert((e as Error).message == 'chatId invalide : pas_bon');
// }