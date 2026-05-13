import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Habilidad = sequelize.define('Habilidad', {
  id: { 
    type: DataTypes.STRING, 
    primaryKey: true 
  },
  nombreHabilidad: { 
    type: DataTypes.STRING,
    validate: { min: 0 } 
  },
  
});

export default Habilidad;
