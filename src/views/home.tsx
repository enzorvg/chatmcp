import { BaseView } from "./base";

export function HomeView(props: { title: string }):JSX.Element {
    return (<BaseView title={props.title}>
    
            <h1>{ props.title }</h1>
            <a href="/chat">Chatbot</a>
            <div>
            <button hx-get="/time">
                    Heure            
            </button>

            <button>
                <a href="/discuss">Discussion</a> 
            </button>
            </div>
    </BaseView>);
}
