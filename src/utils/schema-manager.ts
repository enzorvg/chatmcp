import { Collection, Document, Filter, WithId } from "mongodb";
import { mongodb } from "../services/mongo";

export class SchemaManager<T extends Document> {
    private collection: Collection<T>;
    private schema: Filter<WithId<T>>;

    constructor(collectionName: string, schema: Filter<WithId<T>>) {
        this.collection = mongodb.collection<T>(collectionName);
        this.schema = schema;
    }

    async showInvalidDocuments(): Promise<void> {
        console.log(await this.collection.find({ $nor: [this.schema] }).toArray());
    }

    async applyToCollection(): Promise<void> {
        await mongodb.command({
            collMod: this.collection.collectionName,
            validator: this.schema
        });
    }
    
    async dumpFromCollection(): Promise<void> {
        const options = await this.collection.options();
        console.log(`Schéma de la collection '${this.collection.collectionName}'`);
        console.dir(options.validator, { depth: null });
    }

    async executeCommand(command?: string): Promise<void> {
        command = command ??'show-invalid-documents';

        switch (command) {
            case 'apply-schema':
                await this.applyToCollection();
            // eslint-disable-next-line no-fallthrough
            case 'dump-schema':
                return this.dumpFromCollection();
            case 'show-invalid-documents':
                return this.showInvalidDocuments();
            default:
                console.error(`Commande inconnue : ${command}`);
        }
    }
}