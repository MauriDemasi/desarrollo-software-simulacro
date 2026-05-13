import { Router } from 'express';
import { Habilidad } from '../models/index.js';

export const HabilidadRoutes = Router();

HabilidadRoutes.get('/', async (req, res) => {
    try { res.json(await Habilidad.findAll()); } catch (e) { res.status(500).json({ error: e.message }); }
});

HabilidadRoutes.get('/:id', async (req, res) => {
    try { res.json(await Habilidad.findByPk(req.params.id)); } catch (e) { res.status(500).json({ error: e.message }); }
});

HabilidadRoutes.post('/', async (req, res) => {
    try { res.status(201).json(await Habilidad.create(req.body)); } catch (e) { res.status(500).json({ error: e.message }); }
});

HabilidadRoutes.put('/:id', async (req, res) => {
    try { 
        await Habilidad.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

HabilidadRoutes.delete('/:id', async (req, res) => {
    try { 
        await Habilidad.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});
