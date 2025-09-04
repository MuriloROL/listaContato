import express from 'express';
import { readFile, writeFile } from 'fs/promises';
import { getContacts, createContact, deleteContact } from '../../services/contact.js';

const dataSource = './src/data/list.txt';

const router = express.Router();


router.post('/contact', async (req : any, res : any) => {
    const { name } = req.body;

    if (!name || name.length < 2) {
        return res.status(400).json({ error: 'Name need 4 or more characters' });
    }
    
    await createContact(name);

    res.status(201).json({ message: `Contact ${name} added successfully` });
});

router.get('/contacts', async (req : any, res : any) => {
    let list = await getContacts(dataSource, 'utf-8');

    res.status(200).json({ contacts: list });
});

router.delete('/contact', async (req : any, res : any) => {
    const { name } = req.query;

    if (!name ) {
        return res.status(400).json({ error: 'need name to exclude' });
    }

    await deleteContact(name as string);
   
    res.status(200).json({ message: `Contact ${name} deleted successfully` });
});

export default router;