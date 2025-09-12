export function ErrorPageView():JSX.Element {
    return (<>
        {'<!DOCTYPE html>'}
        <html lang="fr">
        <head>
            <meta charset="utf-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"/>
            <link rel="stylesheet" href="/css/pico.min.css"></link>
            <img src="/images/bot.png" alt="bot"/>
            <script type="text/javascript" src ="https://iut-info.univ-reims.fr/users/nourrit/chatmcp/js/htmx.js" />
        </head>
        <body>
            <h1>Oups la page rechercher n'existe pas !</h1>
        </body>
        </html>
    </>);
}
