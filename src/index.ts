import express, { NextFunction, Request, Response } from 'express';
import { HomeView } from './views/home';
import { ErrorPageView } from './views/error/error-page';





const app = express();
const port = process.env.PORT;
app.use(express.static('public'));
app.get('/', (req: Request, res: Response) => {
    const pages = HomeView({title : "Bienvenue sur la page"})
    res.send(pages);
});

app.get('/chat', (req: Request, res: Response) => {
    const date = new Date;
    const seconds = date.getSeconds();
    const minutes = date.getMinutes();
    const hours = date.getHours() + 2;

    
    res.send('Bonjour. Il est '+ hours +':'+ minutes+ ':'+ seconds +'.');
});


app.get('/time', (req: Request, res: Response) => {
    const date = new Date;
    const seconds = date.getSeconds();
    const minutes = date.getMinutes();
    const hours = date.getHours() + 2;

    
    res.send( hours +':'+ minutes+ ':'+ seconds +'.');
});


app.get('/erreur' ,(req: Request, res: Response) => {
    throw Error ("Probleme")
});
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log(`ERREUR : ${err.message}`);
    const pages = ErrorPageView();
    res.send(pages);
});

app.listen(port, () => {
    console.log(`Serveur local démarré : http://localhost:${port}`);
});