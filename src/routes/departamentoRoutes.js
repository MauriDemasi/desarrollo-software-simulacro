import { Router } from 'express';
import { Departamento } from '../models/index.js';

export const DepartamentoRoutes = Router();

DepartamentoRoutes.get('/', async (req, res) => {
    try {
        res.json(await Departamento.findAll());
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});

DepartamentoRoutes.get('/:id', async (req, res) => {
    try {
        res.json(await Departamento.findByPk(req.params.id));
    }
    catch (e) { res.status(500).json({ error: e.message }); }
});

DepartamentoRoutes.post('/', async (req, res) => {
    try { res.status(201).json(await Departamento.create(req.body)); } catch (e) { res.status(500).json({ error: e.message }); }
});

DepartamentoRoutes.put('/:id', async (req, res) => {
    try {
        await Departamento.update(req.body, { where: { id: req.params.id } });
        res.json({ message: 'Actualizado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

DepartamentoRoutes.delete('/:id', async (req, res) => {
    try {
        await Departamento.destroy({ where: { id: req.params.id } });
        res.json({ message: 'Eliminado' });
    } catch (e) { res.status(500).json({ error: e.message }); }
});
