export function ChatItemView(props: { prompt: string; chatId: string }): JSX.Element {
  return (
    <>
      <article class="user-message">
        <p>{props.prompt}</p>
      </article>
      <div
        id={`response-${props.chatId}`}
        hx-get={`/chat/query/${props.chatId}`}
        hx-trigger="load"
        hx-swap="innerHTML"
      >
        <p>Coucou</p>
      </div>
    </>
  );
}