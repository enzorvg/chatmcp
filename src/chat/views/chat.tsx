import { ModelMessage, TextPart } from "ai";

// chat/views/chat.tsx
interface ChatViewProps {
    id: string;
    messages?: ModelMessage[];
}

export function ChatView({ id, messages = [] }: ChatViewProps) {
    return (
        <>
            {'<!DOCTYPE html>'}
            <html lang="fr" data-theme="dark">
            <head>
                <meta charset="utf-8"/>
                <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"/>
                <link rel="stylesheet" href="/css/chat.css"></link>
                <link rel="stylesheet" href="/css/pico.min.css"></link>
                <script type="text/javascript" src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/htmx.js"></script>
                <link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/katex.min.css" rel="stylesheet"/>
                <link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/default-dark.css"
                media="(prefers-color-scheme: dark)" rel="stylesheet"/>
                <link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/default-light.css"
                media="(prefers-color-scheme: light), (prefers-color-scheme: no-preference)" rel="stylesheet"/>
                <script src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/render-markdown.js" type="module"></script>
                <script src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/autosize-textarea.js" type="module"></script>
            </head>
            <body>
            <div class="container">
                <div id="chat">
                    <tag of="render-markdown">
                        <script type="text/markdown">
                            # Bienvenue sur ChatMCP

                            Ce texte est rendu au format **Markdown**.
                        </script>
                    </tag>

    
                    <MessageItems messages={messages}/>
                </div>
                
                <div class="prompt">
                    <form>
                            <textarea id="prompt" name="prompt" className="autosize-textarea"></textarea>   
                            <label>
                            <input type="checkbox" name="useTools" checked/>
                            Utiliser les outils MCP
                            </label>
                            <button id="send" 
                            hx-post={`/chat/send/${id}`} 
                            hx-swap="beforeend" 
                            hx-target="#chat"
                            hx-on="htmx:afterRequest: this.reset()"
                             >
                                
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



function MessageItem(props: { message: ModelMessage }): JSX.Element {

    if(props.message.role == "user") {
        return (<>
        <article>
                {props.message.content.toString()}
            </article>
        </>)
    }else {
        if (typeof props.message.content == "string") {
            return (<>
            <script type="text/markdown">
            {props.message.content.toString()}
            </script>
            </>)
        } else {
            return(<>
            <script type="text/markdown">
            {(props.message.content[0]as TextPart).text}
            </script>
            </>)
        }
    }

}


function MessageItems(props: { messages: ModelMessage[] }):JSX.Element {
    return (
        <>
            {props.messages.map((message) => (
                <MessageItem message={message} />
            ))}
        </>
    );
}



console.log(MessageItem({ message: { role: 'user', content: 'Bonjour' } }));
console.log(
  MessageItem({ message: { role: 'assistant', content: 'Bonjour, que puis-je faire pour vous ?' } })
);
console.log(
  MessageItem({
    message: { role: 'assistant', content: [{ type: 'text', text: 'Votre code doit aussi gérer ce type de message.' }] },
})
);