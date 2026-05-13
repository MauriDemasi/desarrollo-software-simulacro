import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Empleado = sequelize.define('Empleado', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    legajo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    apellido: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    fechaIngreso: {
        type: DataTypes.DATE,
        allowNull: false
    },
    //FK
    departamentoId: {
        type: DataTypes.STRING,
        allowNull: false
    },
});

export default Empleado;