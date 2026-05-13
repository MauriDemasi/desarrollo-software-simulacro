import { Router } from 'express';
import { DepartamentoRoutes } from './departamentoRoutes.js';
import { EmpleadoRoutes } from './empleadoRoutes.js';
import { ProyectoRoutes } from './proyectoRoutes.js';
import { TareaRoutes } from './tareaRoutes.js';
import { HabilidadRoutes } from './habilidadRoutes.js';
import { Empleado_has_ProyectoRoutes } from './empleado_has_ProyectoRoutes.js';
import { Empleado_has_HabilidadRoutes } from './empleado_has_HabilidadRoutes.js';

const router = Router();

router.use('/departamentos', DepartamentoRoutes);
router.use('/empleados', EmpleadoRoutes);
router.use('/proyectos', ProyectoRoutes);
router.use('/tareas', TareaRoutes);
router.use('/habilidades', HabilidadRoutes);
router.use('/empleados-proyectos', Empleado_has_ProyectoRoutes);
router.use('/empleados-habilidades', Empleado_has_HabilidadRoutes);

export default router;
