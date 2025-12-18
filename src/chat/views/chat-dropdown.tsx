import type { User } from "../../user/user";

export function ChatDropdown(props: { user?: User }): JSX.Element {
  
    if (props.user === undefined) {
    return <></>;
  
}
  return (
    <div>
      <details>
        <summary>Conversations</summary>
        <ul>
          <li><a href="/chat/new">Nouvelle conversation</a></li>
          <li><a href="/chat/list">Liste des chats</a></li>
          <li><a href="/discuss">Canal Discussion</a></li>
        </ul>
      </details>
    </div>
  );
}