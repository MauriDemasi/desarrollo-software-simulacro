import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Empleado_has_Proyecto = sequelize.define('Empleado_has_Proyecto', {
    //PK
    id: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    rol: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cantHorasSemanales: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    //FK
    Id_Empleado: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Id_Proyecto: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

export default Empleado_has_Proyecto;
