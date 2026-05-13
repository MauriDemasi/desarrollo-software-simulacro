import { Router } from 'express';
import { Empleado } from '../models/index.js';

export const EmpleadoRoutes = Router();

EmpleadoRoutes.get('/', async (req, res) => {
    try { res.json(await Empleado.findAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});

EmpleadoRoutes.get('/:id', async (req, res) => {
    try { res.json(await Empleado.findByPk(req.params.id)); } catch (e) { res.status(500).json({ error: e.message }); }
});

EmpleadoRoutes.post('/', async (req, res) => {
    try { res.status(201).json(await Empleado.create(req.body)); } catch (e) { res.status(500).json({ error: e.message }); }
});

EmpleadoRoutes.put('/:id', async (req, res) => {
    try { 
        await Empleado.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

EmpleadoRoutes.delete('/:id', async (req, res) => {
    try { 
        await Empleado.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});
