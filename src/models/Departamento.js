import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Departamento = sequelize.define('Departamento', {
    id: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    presupuestoAnual: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: 'Departamento'
});

export default Departamento;