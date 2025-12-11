import { User } from "../../user/user";
import { BaseView } from "../../views/base";
import { NavBar } from "../../views/navbar";
import { ChatInfo } from "../chat";
import ChatTitleDisplay from "./chat-title";


function formatDate(date?: Date): string {
  if (!date) return "";
  return new Date(date).toLocaleString();
}


export function ChatCount(props: { user: User, chatInfos: ChatInfo[] , searchText: string}): JSX.Element {
    const chat = props.chatInfos.length

    return (
          <div id="chat-count" hx-swap-oob="true">
            <p>{chat} conversations</p>
             <button
              hx-get="/chat/searchForm"
              hx-target="this"
              hx-swap="outerHTML"
              type="button"
                >
                Rechercher
            </button>
          </div>
    )
}

function ChatListItem(props: { info: ChatInfo}): JSX.Element {
  const id = props.info._id ? props.info._id.toHexString() : "";
  const messageCount = typeof props.info.messageCount === "number" ? props.info.messageCount : 0;

  return (
    <article data-chat-id={id}>
            <section 
        style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            padding: "0.3rem 0"
        }}
    >
        <ChatTitleDisplay title={props.info.title} id={id} />

        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <a href={`/chat/${id}`}><i class="fa-solid fa-arrow-right-long"></i></a>
        </div>
    </section>

    <div 
        style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            marginTop: "0.4rem"
        }}
    >
        <div>
            Créée le {formatDate(props.info.creationDate)} /
            Modifiée le {formatDate(props.info.lastModificationDate)}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            {messageCount} message{messageCount > 1 ? "s" : ""}
            <button
                type="button"
                hx-delete={`/chat/delete/${id}`}
                hx-confirm="Voulez-vous vraiment supprimer cette conversation ?"
                hx-target="closest article"
                hx-swap="outerHTML"
              >
              <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    </div>
    </article>
  );
}

export function ChatList(props: {
  chatInfos: ChatInfo[];
  page: number;
  totalCount: number;
  searchText: string;
}): JSX.Element {
  if (!props.chatInfos || props.chatInfos.length === 0) {
    return <div>Aucune conversation</div>;
  }
  const pageSize = 5;
  const suivante = props.page * pageSize < props.totalCount;

   return (
    <section class="chat-list">
      {props.chatInfos.map((ci) => (
        <ChatListItem info={ci}></ChatListItem>
      ))}
      {suivante && (
        <a
          href={`/chat/list?page=${props.page + 1}&searchText=${encodeURIComponent(props.searchText)}`}
          hx-get={`/chat/list?page=${props.page + 1}&searchText=${encodeURIComponent(props.searchText)}`}
          hx-swap="outerHTML"
          hx-target="this"
        >
          Charger plus
        </a>
      )}
    </section>
  );
}



export function ChatListPage(props: { user: User, chatInfos: ChatInfo[], count: number, page: number, searchText: string}): JSX.Element {
  return (
    <>
        <BaseView title="ChatMCP" head={ <><link rel="stylesheet" href="/css/chat.css"></link><link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/katex.min.css" rel="stylesheet" /><link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/default-dark.css"
                media="(prefers-color-scheme: dark)" rel="stylesheet" /><link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/default-light.css"
                    media="(prefers-color-scheme: light), (prefers-color-scheme: no-preference)" rel="stylesheet" /><script src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/render-markdown.js" type="module"></script><script src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/autosize-textarea.js" type="module"></script></>}>
                        
        
        <NavBar user={props.user}>
          <ChatCount user={props.user} chatInfos={props.chatInfos} searchText={props.searchText}/>
        </NavBar>
        <ChatList
        chatInfos={props.chatInfos}
        page={props.page}
        totalCount={props.count}
        searchText={props.searchText}
      />
      </BaseView>
    </>
  );
}


