import express from 'express';
import { createEntry, getEntries, updateEntry, deleteEntry } from '../controllers/entry.controllers.js';
import isAuth from '../middlewares/isAuth.js';

const entryRouter = express.Router();

entryRouter.post('/', isAuth, createEntry);
entryRouter.get('/', isAuth, getEntries);
entryRouter.put('/:id', isAuth, updateEntry);
entryRouter.delete('/:id', isAuth, deleteEntry);

export default entryRouter;
