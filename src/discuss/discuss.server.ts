import escapeHtml from "escape-html";
import { Server as HttpServer } from "http";
import { Redis } from "iovalkey";

import { Server as IoServer, Socket } from "socket.io";

export class DiscussServer {
    private static io: IoServer;
    private static publishClient: Redis;
    private static subscribeClient: Redis;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public static create(httpServer: HttpServer, sessionMiddleware: any) {
        DiscussServer.io = new IoServer(httpServer);
        DiscussServer.io.engine.use(sessionMiddleware);
        DiscussServer.io.on("connection", DiscussServer.onClientConnection);
        DiscussServer.publishClient = new Redis();
        DiscussServer.subscribeClient = new Redis();

        DiscussServer.subscribeClient.subscribe("info");
        DiscussServer.subscribeClient.subscribe("send");

        DiscussServer.subscribeClient.on("message", (channel : string , message : string) =>
        {
            if(channel == "info"){
                DiscussServer.io.emit("info", message);
            }

            else if(channel == "send"){
                DiscussServer.io.emit("message", message);
            }

        })
    }

    private static onClientConnection(socket: Socket): void {
        const userName = socket.request.session.user.userName;
        const joinInfo = `${userName} a rejoint la discussion`;

        console.log(joinInfo);
        DiscussServer.publishClient.publish("info", joinInfo);

        socket.on("disconnect", () => {
            const leaveInfo = `${userName} a quitté la discussion`;
            console.log(leaveInfo);
            DiscussServer.publishClient.publish("info", leaveInfo);
        });

        socket.on("message", (content: string) => {
            const safeContent = escapeHtml(content);
            const message = {
                author: userName,
                date: new Date().toISOString(),
                safeContent
            };

            console.log(message);
            DiscussServer.publishClient.publish(
            "send",
            JSON.stringify(message)
        );
        });
    }
}
