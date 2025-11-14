import express, { Application, Request, Response } from 'express';

const app: Application = express();
const port: number = 3000;

app.use(express.json());

interface User {
    id: number;
    brand: string;
    model: string;
    year: number;
    available: boolean;
}

let Users: User[] = [];

app.get('/users', (req: Request, res: Response) => {
    res.json(Users);
});

app.get('/users/:id', (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const user = Users.find(u => u.id === id);

    if (user) {
        res.json(user);
    } else {
        res.status(404).json({ error: 'Usuario no encontrado' });
    }
});

app.post('/users', (req: Request<{}, {}, User>, res: Response) => {
    const newUser: User = {
        ...req.body,
        id: Users.length + 1
    };

    Users.push(newUser);
    res.status(201).json(newUser);
});

app.put('/users/:id', (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const index = Users.findIndex(u => u.id === id);

    if (index !== -1) {
        
        const { id: _ , ...rest } = req.body;

        Users[index] = {
            ...Users[index],   
            ...rest,           
            id                 
        };

        res.json(Users[index]);
    } else {
        res.status(404).json({ error: 'Usuario no encontrado' });
    }
});

app.patch('/users/:id', (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const user = Users.find(u => u.id === id);

    if (user) {
        if (req.body.id) delete req.body.id;

        Object.assign(user, req.body);
        res.json(user);
    } else {
        res.status(404).json({ error: 'Usuario no encontrado' });
    }
});

app.delete('/users/:id', (req: Request<{ id: string }>, res: Response) => {
    const id = parseInt(req.params.id);
    const exists = Users.some(u => u.id === id);

    if (!exists) {
        return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    Users = Users.filter(u => u.id !== id);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});

export default app;
