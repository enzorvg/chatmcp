// chat/views/chat.tsx
interface ChatViewProps {
    id: string;
}

export function ChatView({ id }: ChatViewProps) {
    return (
        <>
            {'<!DOCTYPE html>'}
            <html lang="fr">
            <head>
                <meta charset="utf-8"/>
                <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"/>
                <link rel="stylesheet" href="/css/chat.css"></link>
                <link rel="stylesheet" href="/css/pico.min.css"></link>
                <script type="text/javascript" src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/htmx.js"></script>
            </head>
            <body>
            <div class="chat">
                <div id="chat">
                    <p class="welcome-message">Bienvenue Sur le CHATMCP</p>
                </div>
                <div class="prompt">
                    <form>
                        <textarea id="prompt" name="prompt"></textarea>
                        <button id="send" hx-post={`/chat/send/${id}`} hx-swap="innerHTML" hx-target="#chat">
                            Envoyer
                        </button>
                        <h2>ID de la conversation : {id}</h2>
                    </form>
                </div>
            </div>
            </body>
            </html>
        </>
    );
}
