import { User } from "../../user/user";
import { BaseView } from "../../views/base";
import { NavBar } from "../../views/navbar";

export function DiscussView(props: { user: User }): JSX.Element {
  return (
    <><div class="discuss-page">
          <BaseView
              title="ChatMCP"
              head={<>
                  <link rel="stylesheet" href="/css/discuss.css"></link>
                  <link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/katex.min.css" rel="stylesheet" />
                  <link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/default-dark.css"
                      media="(prefers-color-scheme: dark)" rel="stylesheet" />
                  <link href="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/css/default-light.css"
                      media="(prefers-color-scheme: light), (prefers-color-scheme: no-preference)" rel="stylesheet" />
                  <script src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/render-markdown.js" type="module"></script>
                  <script src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/autosize-textarea.js" type="module"></script>
              </>}
          >
              <NavBar user={props.user}>
                  <h1>Salon de discussion</h1>
              </NavBar>

              <div class="discuss-container">
                  <div id="chat" class="discuss-chat"></div>

                  <div class="discuss-prompt">
                      <form>
                          <textarea
                              id="prompt"
                              name="prompt"
                              class="autosize-textarea"
                          ></textarea>

                          <button id="send" type="button">Envoyer</button>
                      </form>
                  </div>
              </div>
          </BaseView>
      </div><script src="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/socket.io.min.js"></script><script src="/js/discuss.js"></script></>
  );
}
