export function ChatItemView(props: { prompt: string; chatId: string }): JSX.Element {
  return (
    <>
      <article class="user-message">
        <p>{props.prompt}</p>
      </article>
     <div
      hx-get={`/chat/query/${props.chatId}`}
      hx-trigger="load"
      hx-ext="render-markdown" 
      hx-swap="beforeend"
      hx-indicator="#spinner"       
      hx-indicator-remove="afterend"
    >
    </div>

    </>
  );
}