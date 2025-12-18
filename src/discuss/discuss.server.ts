import escapeHtml from "escape-html";
import { Server as HttpServer } from "http";
import { Server as IoServer, Socket } from "socket.io";

export class DiscussServer {
    private static io: IoServer;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    public static create(httpServer: HttpServer, sessionMiddleware: any) {
        DiscussServer.io = new IoServer(httpServer);
        DiscussServer.io.engine.use(sessionMiddleware);
        DiscussServer.io.on("connection", DiscussServer.onClientConnection);
    }

    private static onClientConnection(socket: Socket): void {
        const userName = socket.request.session.user.userName;
        const joinInfo = `${userName} a rejoint la discussion`;

        console.log(joinInfo);
        DiscussServer.io.emit("info", joinInfo);

        socket.on("disconnect", () => {
            const leaveInfo = `${userName} a quitté la discussion`;
            console.log(leaveInfo);
            DiscussServer.io.emit("info", leaveInfo);
        });

        socket.on("message", (content: string) => {
            const safeContent = escapeHtml(content);
            const message = {
                author: userName,
                date: new Date().toISOString(),
                safeContent
            };

            console.log(message);
            DiscussServer.io.emit("message", message);
        });
    }
}
