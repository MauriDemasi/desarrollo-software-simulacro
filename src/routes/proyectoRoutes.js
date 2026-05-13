import { Router } from 'express';
import { Proyecto } from '../models/index.js';

export const ProyectoRoutes = Router();

ProyectoRoutes.get('/', async (req, res) => {
    try { res.json(await Proyecto.findAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});

ProyectoRoutes.get('/:id', async (req, res) => {
    try { res.json(await Proyecto.findByPk(req.params.id)); } catch (e) { res.status(500).json({ error: e.message }); }
});

ProyectoRoutes.post('/', async (req, res) => {
    try { res.status(201).json(await Proyecto.create(req.body)); } catch (e) { res.status(500).json({ error: e.message }); }
});

ProyectoRoutes.put('/:id', async (req, res) => {
    try { 
        await Proyecto.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

ProyectoRoutes.delete('/:id', async (req, res) => {
    try { 
        await Proyecto.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});
