export function ErrorDialogView(props: { title: string; errordetail: string }): JSX.Element {
  return (
    <dialog open>
      <article>
        <h2>{props.title}</h2>
        <p>{props.errordetail}</p>
        <footer>
          <button type="button" class="secondary" onclick="(event => { const d = (event.currentTarget as HTMLElement).closest('dialog'); if (d && typeof (d as any).close === 'function') (d as any).close(); })(event)">
            Cancel
          </button>
        </footer>
      </article>
    </dialog>
  );
}