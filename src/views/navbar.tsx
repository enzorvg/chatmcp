import { PropsWithChildren } from "@kitajs/html";
import { User } from "../user/user";
import { UserDropdown } from "../user/view/user-dropdown";

export function NavBar(props: PropsWithChildren<{ user?: User }>): JSX.Element {
  return (
    <header>
      <nav>
        <div>
          <span><img src="/images/bot.png" alt="bot"/></span>
          <span>ChatMCP</span>
        </div>
        <div>
          {props.children}
        </div>

        <div>
          <UserDropdown user={props.user} />
        </div>
      </nav>
    </header>
  )
}