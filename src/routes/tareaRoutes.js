import { Router } from 'express';
import { Tarea } from '../models/index.js';

export const TareaRoutes = Router();

TareaRoutes.get('/', async (req, res) => {
    try { res.json(await Tarea.findAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});

TareaRoutes.get('/:id', async (req, res) => {
    try { res.json(await Tarea.findByPk(req.params.id)); } catch (e) { res.status(500).json({ error: e.message }); }
});

TareaRoutes.post('/', async (req, res) => {
    try { res.status(201).json(await Tarea.create(req.body)); } catch (e) { res.status(500).json({ error: e.message }); }
});

TareaRoutes.put('/:id', async (req, res) => {
    try { 
        await Tarea.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

TareaRoutes.delete('/:id', async (req, res) => {
    try { 
        await Tarea.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});
