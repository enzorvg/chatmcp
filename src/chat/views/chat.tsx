import { ModelMessage, TextPart } from "ai";
import { BaseView } from "../../views/base";
import { NavBar } from "../../views/navbar";
import { User } from "../../user/user";
import ChatTitleDisplay from "./chat-title";


export function ChatView(props : { id: string , messages : ModelMessage[] , user: User }) {
    return (
        <div class="chat-page">
        <BaseView title="ChatMCP" head={ <><link rel="stylesheet" href="/css/chat.css"></link><link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/katex.min.css" rel="stylesheet" /><link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/default-dark.css"
            media="(prefers-color-scheme: dark)" rel="stylesheet" /><link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/default-light.css"
                media="(prefers-color-scheme: light), (prefers-color-scheme: no-preference)" rel="stylesheet" /><script src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/render-markdown.js" type="module"></script><script src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/autosize-textarea.js" type="module"></script></>}>
                
            <NavBar user={props.user}> 
                <ChatTitleDisplay title="Nouvelle Conversation" id={props.id}></ChatTitleDisplay>
            </NavBar>
            <div class="chat-container">
                <div id="chat">
                    <tag of="render-markdown">
                        <script type="text/markdown">
                            # Bienvenue sur ChatMCP
                            Ce texte est rendu au format **Markdown**.
                        </script>
                    <MessageItems messages={props.messages}/>
                    </tag>
                </div>
                
                <div class="prompt">
                    <form>
                            <textarea id="prompt" name="prompt"  class="autosize-textarea"></textarea>   
                            <label>
                            <input type="checkbox" name="useTools" checked/>
                            Utiliser les outils MCP
                            </label>
                            <button id="send" 
                            hx-post={`/chat/send/${props.id}`} 
                            hx-swap="beforeend" 
                            hx-target="#chat"
                            hx-on="htmx:afterRequest: this.reset()"
                             >
                                
                            Envoyer
                        </button>
                        <h2>ID de la conversation : {props.id}</h2>
                    </form>
                </div>
            </div>
  
        </BaseView>
        </div>
    );
}



function MessageItem(props: { message: ModelMessage }): JSX.Element {

    if(props.message.role == "user") {
        return (<>
        <article>
                <p>{props.message.content.toString()}</p>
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