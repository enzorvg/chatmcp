import { SchemaManager } from "../utils/schema-manager";

const userSchema = {
    $jsonSchema: {
        bsonType: 'object',
        required: ['userName', 'hashedPassword', 'email'],
        properties: {
            _id: {
                bsonType: 'objectId'
            },
            userName: {
                bsonType: 'string',
                description: "'userName' is required and is a string"
            },
            hashedPassword: {
                bsonType: 'string',
                description: "'hashedPassword' is required and is a string"
            },
            email: {
                bsonType: 'string',
                description: "'email' is required and must be a valid email address",
                pattern: "^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}$"
            }
        },
    }
};

new SchemaManager('users', userSchema).executeCommand(process.argv[2]).then(() => process.exit(0));
