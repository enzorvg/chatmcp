import express, { Request, Response } from 'express';
import { HomeView } from './views/home';
import { ErrorPageView } from './views/error/error-page';
import { chatRouter } from './chat/chat.router';
import { ErrorDialogView } from './views/error/error-dialog';
import { MCPClients } from './services/mcp.clients';



const app = express();
const port = process.env.PORT;
app.use(express.static('public'));




app.get('/', (req: Request, res: Response) => {
    const pages = HomeView({title : "Bienvenue sur la page"})
    res.send(pages);
});

app.use("/chat", chatRouter);

app.get('/time', (req: Request, res: Response) => {
    const date = new Date;
    const seconds = date.getSeconds();
    const minutes = date.getMinutes();
    const hours = date.getHours() + 2;

    
    res.send( hours +':'+ minutes+ ':'+ seconds +'.');
});


app.use((err: Error, req: Request, res: Response, next: express.NextFunction) => {
  console.error(`ERREUR : ${err.message}`);
  
  if (req.headers['hx-request']) {
    const pages = ErrorDialogView({ title: 'Erreur', errordetail: err.message });
    res.send(pages);
  } else {
    res.status(500).send(ErrorPageView());
  }
});

async function startServer() {
  try {
    await MCPClients.connectAll();
    console.log('MCP CONNECTEE');

    app.listen(port, () => {
      console.log(`Serveur démarré : http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Échec de connexion aux serveurs MCP :', error);
    process.exit(1);
  }
}

startServer();