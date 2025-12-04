import { BaseView } from "../../views/base";

export function LoginView():JSX.Element {
    return (<BaseView title="Login">
            <form action="/user/login" method="post">
            <ul>
                <li>
                <label for="userName"> userName:</label>
                <input type="text" id="userName" name="userName" />
                </li>
                <li>
                <label for="password">Mot de passe :</label>
                <input type="password" id="password" name="password" />
                </li>
                <li>
                    <input type="submit" value="Envoyer le formulaire" />                
                </li>
            </ul>
            </form>
           
    </BaseView>);

}

