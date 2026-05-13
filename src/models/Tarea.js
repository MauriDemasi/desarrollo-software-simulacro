import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Tarea = sequelize.define('Tarea', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    descripcion: {
        type: DataTypes.STRING,
        allowNull: false
    },
    prioridad: {
        type: DataTypes.STRING,
        allowNull: false
    },
    estado: {
        type: DataTypes.STRING,
        allowNull: false
    },
    //FK
    Id_Proyecto: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Id_Empleado: {
        type: DataTypes.STRING,
        allowNull: false
    },
});

export default Tarea;