import Habilidad from "./Habilidad.js";
import Departamento from "./Departamento.js";
import Empleado from "./Empleado.js";
import Proyecto from "./Proyecto.js";
import Tarea from "./Tarea.js";
import Empleado_has_Habilidad from "./Empleado_has_Habilidad.js";
import Empleado_has_Proyecto from "./Empleado_has_Proyecto.js";

// 1. Departamento y Empleado (1 a N)
Departamento.hasMany(Empleado, { foreignKey: 'departamentoId' });
Empleado.belongsTo(Departamento, { foreignKey: 'departamentoId' });

// 2. Empleado y Proyecto (N a M)
Empleado.belongsToMany(Proyecto, { through: Empleado_has_Proyecto, foreignKey: 'Id_Empleado' });
Proyecto.belongsToMany(Empleado, { through: Empleado_has_Proyecto, foreignKey: 'Id_Proyecto' });

// 3. Proyecto y Tarea (1 a N)
Proyecto.hasMany(Tarea, { foreignKey: 'Id_Proyecto' });
Tarea.belongsTo(Proyecto, { foreignKey: 'Id_Proyecto' });

// 4. Empleado y Tarea (1 a N)
Empleado.hasMany(Tarea, { foreignKey: 'Id_Empleado' });
Tarea.belongsTo(Empleado, { foreignKey: 'Id_Empleado' });

// 5. Empleado y Habilidad (N a M)
Empleado.belongsToMany(Habilidad, { through: Empleado_has_Habilidad, foreignKey: 'Id_Empleado' });
Habilidad.belongsToMany(Empleado, { through: Empleado_has_Habilidad, foreignKey: 'Id_Habilidad' });

export {
  Departamento,
  Empleado,
  Proyecto,
  Tarea,
  Habilidad,
  Empleado_has_Proyecto,
  Empleado_has_Habilidad
};
