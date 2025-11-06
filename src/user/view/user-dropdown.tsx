import type { User } from "../../user/user";

export function UserDropdown(props: { user?: User }): JSX.Element {
  const user = props.user;

  if (!user) {
    return (
      <div>
        <a href="/user/login"><i class="fa-solid fa-user"></i>Se connecter</a>
      </div>
    );
  }
  
  return (
    <div>
      <details class="dropdown">
        <summary><i class="fa-solid fa-user"></i>{user.userName}</summary>
         <ul dir="rtl">
            <li><a href="/user/profile">Profil</a></li>
            <li><a href="/user/logout">Déconnexion</a></li>
        </ul>
      </details>
    </div>
  );
}