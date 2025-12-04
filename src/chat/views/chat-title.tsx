export function ChatDisplay(props:  {title: string, id: string  }): JSX.Element {
  const idChat = props.id;
  const title = props.title


  return (
    <div id="title-display">
      <span safe>{title}</span>
      {" "}
      <a 
      hx-get={`/chat/${idChat}/editTitle?title=${title}`}
      hx-swap="outerHTML"
      hx-target="#title-display"
      title="Éditer le titre"
      aria-label="Éditer le titre" ><i class="fa-solid fa-pen-to-square"></i>
      </a>
    </div>
  );
}

export function ChatTitleEdit(props: {id: string , title: string  }): JSX.Element {
  const idChat = props.id;
  const title = props.title

  return (
    <form id="chat-edit" 
    hx-post={`/chat/${idChat}/editTitle`}
    hx-swap= "outerHTML"
    >
      <input type="text" name="title" value={title} />
      <button type="submit">Enregistrer</button>
    </form>
  );
}

export default function ChatTitleDisplay(props : { title: string, id: string  }) : JSX.Element{
  return (
    <div>
        <ChatDisplay id={props.id} title={props.title} />
    </div>
  );
}
