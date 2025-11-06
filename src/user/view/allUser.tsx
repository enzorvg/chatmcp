import { User } from "../user";


export function AllUserView(props: { users: User[] }):JSX.Element {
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
           <ul>
            {props.users.map((user) => (
               <li>{user.userName}</li>
            ))}
           </ul>
           </body>
        </html>
    </>);

}

