import { Router } from 'express';
import { Empleado_has_Proyecto } from '../models/index.js';

export const Empleado_has_ProyectoRoutes = Router();

Empleado_has_ProyectoRoutes.get('/', async (req, res) => {
    try { res.json(await Empleado_has_Proyecto.findAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});

Empleado_has_ProyectoRoutes.get('/:id', async (req, res) => {
    try { res.json(await Empleado_has_Proyecto.findByPk(req.params.id)); } catch (e) { res.status(500).json({ error: e.message }); }
});

Empleado_has_ProyectoRoutes.post('/', async (req, res) => {
    try { res.status(201).json(await Empleado_has_Proyecto.create(req.body)); } catch (e) { res.status(500).json({ error: e.message }); }
});

Empleado_has_ProyectoRoutes.put('/:id', async (req, res) => {
    try { 
        await Empleado_has_Proyecto.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

Empleado_has_ProyectoRoutes.delete('/:id', async (req, res) => {
    try { 
        await Empleado_has_Proyecto.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});
