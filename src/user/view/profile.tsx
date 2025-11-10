import type { User } from "../../user/user";
import { BaseView } from "../../views/base";
import { NavBar } from "../../views/navbar";


export function EmailDisplay(props: { user: User }): JSX.Element {
  const user = props.user;


  return (
    <div id="email-display">
      <span safe>{user.email}</span>
      {" "}
      <a 
      hx-get={`/user/editEmail`}
      hx-swap="outerHTML"
      hx-target="#email-display"
      title="Éditer l'adresse e-mail"
      aria-label="Éditer l'adresse e-mail" ><i class="fa-solid fa-pen-to-square"></i>
      </a>
    </div>
  );
}

export function EmailEdit(props: { user: User }): JSX.Element {
  const user = props.user;

  return (
    <form id="email-edit" 
    hx-post={"/user/updateEmail"}
    hx-swap= "outerHTML"
    >
      <input type="text" name="email" value={user.email} />
      <button type="submit">Enregistrer</button>
    </form>
  );
}

export function ProfilePage(props: { user: User }): JSX.Element {
  const user = props.user;
  
  return (<BaseView title="Profil">

    <NavBar user={props.user}>
                    <h1>Edition Profil</h1>
    
    </NavBar>

      <section>
        <div>
          <label>Nom d'utilisateur</label>
          <p>{user.userName}</p>
        </div>
        <div>
          <label>Adresse e-mail :</label>
          <EmailDisplay user={user} />
        </div>
      </section>
  </BaseView>
  );
}