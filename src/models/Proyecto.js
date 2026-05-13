import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Proyecto = sequelize.define('Proyecto', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    codigoProyecto: {
        type: DataTypes.STRING,
        allowNull: false
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    fechaInicio: {
        type: DataTypes.DATE,
        allowNull: false
    },
    fechaFin: {
        type: DataTypes.DATE,
        allowNull: false
    }
});

export default Proyecto;
    