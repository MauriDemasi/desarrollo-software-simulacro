import { Router } from 'express';
import { Empleado_has_Habilidad } from '../models/index.js';

export const Empleado_has_HabilidadRoutes = Router();

Empleado_has_HabilidadRoutes.get('/', async (req, res) => {
    try { res.json(await Empleado_has_Habilidad.findAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});

Empleado_has_HabilidadRoutes.get('/:id', async (req, res) => {
    try { res.json(await Empleado_has_Habilidad.findByPk(req.params.id)); } catch (e) { res.status(500).json({ error: e.message }); }
});

Empleado_has_HabilidadRoutes.post('/', async (req, res) => {
    try { res.status(201).json(await Empleado_has_Habilidad.create(req.body)); } catch (e) { res.status(500).json({ error: e.message }); }
});

Empleado_has_HabilidadRoutes.put('/:id', async (req, res) => {
    try { 
        await Empleado_has_Habilidad.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

Empleado_has_HabilidadRoutes.delete('/:id', async (req, res) => {
    try { 
        await Empleado_has_Habilidad.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});
