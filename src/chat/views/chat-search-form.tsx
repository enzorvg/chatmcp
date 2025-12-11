export function ChatSearchForm(): JSX.Element {
  return (
    <form
      hx-get="/chat/list"
      hx-target="section.chat-list"
      hx-swap="outerHTML"
      class="search-form"
    >
      <input
        type="text"
        name="searchText"
        placeholder="Rechercher..."
      />
      <button type="submit">Rechercher</button>
    </form>
  );
}
