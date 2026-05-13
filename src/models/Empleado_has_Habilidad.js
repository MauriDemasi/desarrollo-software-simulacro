import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Empleado_has_Habilidad = sequelize.define('Empleado_has_Habilidad', {
    //PK
    id: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    nivelDominio: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Id_Empleado: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Id_Habilidad: {
        type: DataTypes.STRING,
        allowNull: false
    },
});

export default Empleado_has_Habilidad;