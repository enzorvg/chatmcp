import { SchemaManager } from "../utils/schema-manager";

const chatSchema = {
  $jsonSchema: {
    bsonType: "object",
    required: ["userId", "title", "creationDate", "lastModificationDate", "messages"],
    properties: {
      _id: {
        bsonType: "objectId"
      },
      userId: {
        bsonType: "objectId",
        description: "'userId' is required and must be an objectId"
      },
      title: {
        bsonType: "string",
        description: "'title' is required and must be a string"
      },
      creationDate: {
        bsonType: "date",
        description: "'creationDate' is required and must be a date"
      },
      lastModificationDate: {
        bsonType: "date",
        description: "'lastModificationDate' is required and must be a date"
      },
      messages: {
        bsonType: "array",
        description: "'messages' is required and must be an array",
        items: {
          bsonType: "object",
          required: ["role", "content"],
          properties: {
            role: {
              enum: ["user", "assistant", "tool"],
              description: "Role must be one of 'user', 'assistant' or 'tool'"
            }
          },
        }
      }
    }
  }
};

new SchemaManager("chats", chatSchema).executeCommand(process.argv).then(() => process.exit(0));
