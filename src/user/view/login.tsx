export function LoginView():JSX.Element {
    return (<>
        {'<!DOCTYPE html>'}
        <html lang="fr">
        <head>
            <meta charset="utf-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"/>
            <link rel="stylesheet" href="/css/pico.min.css"></link>
            <script type="text/javascript" src ="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/htmx.js" />
        </head>
        <body>
            <form action="/user/login" method="post">
            <ul>
                <li>
                <label for="userName"> userName:</label>
                <input type="text" id="userName" name="userName" />
                </li>
                <li>
                <label for="password">Mot de passe :</label>
                <input type="text" id="password" name="password" />
                </li>
                <li>
                    <input type="submit" value="Envoyer le formulaire" />                
                </li>
            </ul>
            </form>
           
           </body>
        </html>
    </>);

}

