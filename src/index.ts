import express, { Request, Response } from 'express';
import { HomeView } from './views/home';
import { ErrorPageView } from './views/error/error-page';
import { chatRouter } from './chat/chat.router';
import { ErrorDialogView } from './views/error/error-dialog';
import { MCPClients } from './services/mcp.clients';
import { UserRouter } from './user/user.router';
import session from 'express-session';
import { connectionRequired } from './user/user.middleware';
import { valkeyStore } from './services/valkey';
import { discussRouter } from './discuss/discuss.router';
import { DiscussServer } from './discuss/discuss.server';
import { createServer } from 'http';



const app = express();
const httpServer = createServer(app);

const sessionMiddleware = session({
    secret: 'cc46091749e55f33fe4046b9c8855a13',
    saveUninitialized: false,
    resave: false,
    store: valkeyStore
});

app.use(sessionMiddleware);
DiscussServer.create(httpServer, sessionMiddleware);


const port = process.argv[2] ?? process.env.PORT;
app.use(express.static('public'));






app.get('/', (req: Request, res: Response) => {
    const pages = HomeView({title : "Bienvenue sur la page"})
    res.send(pages);
});

app.use("/chat", connectionRequired, chatRouter);

app.use('/user', UserRouter);

app.use('/discuss', discussRouter)

app.get('/time', connectionRequired, (req: Request, res: Response) => {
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
    res.send(ErrorPageView({ title: 'Erreur', errordetail: err.message }));
  }
});

async function startServer() {
  try {
    await MCPClients.connectAll();
    console.log('MCP CONNECTEE');

    httpServer.listen(port, () => {
      console.log(`Serveur démarré : http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Échec de connexion aux serveurs MCP :', error);
    process.exit(1);
  }
}

startServer();