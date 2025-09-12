import express, { Request, Response } from 'express';
import { HomeView } from './views/home';

const app = express();
const port = process.env.PORT;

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

app.listen(port, () => {
    console.log(`Serveur local démarré : http://localhost:${port}`);
});