import { PropsWithChildren } from "@kitajs/html";
import { User } from "../user/user";
import { UserDropdown } from "../user/view/user-dropdown";
import { ChatDropdown } from "../chat/views/chat-dropdown";

export function NavBar(props: PropsWithChildren<{ user?: User }>): JSX.Element {
  return (
    <header>
      <nav>

        <div>
          <img src="/images/bot.png" alt="bot"/>
          <span>ChatMCP</span>
        </div>
        <div>
          {props.children}
        </div>
        <div>
          <ChatDropdown user={props.user} />
          <UserDropdown user={props.user} />
        </div>

      </nav>
    </header>
  );
}
