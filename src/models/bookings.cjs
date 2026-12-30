'use strict';
const {
  Model
} = require('sequelize');
const utilsObj = require('../utils/common/index.js');
const commonObj=utilsObj.default?? utilsObj;
const {INITIATED, PENDING, CONFIRMED, CANCELLED} = commonObj.Booking;
module.exports = (sequelize, DataTypes) => {
  class Bookings extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      
    }
  }
  Bookings.init({
    flightId: {
      type:DataTypes.INTEGER,
      allowNull: false,
    },
    userId:{
      type:DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type:DataTypes.ENUM,
      values: [INITIATED, PENDING, CONFIRMED, CANCELLED],
      defaultValue: INITIATED,
      allowNull: false,
    },
    noOfSeats: {
      type:DataTypes.INTEGER,
      allowNull: false,
    },
    totalCost: {
      type:DataTypes.INTEGER,
      allowNull: false,
    }
  }, {
    sequelize,
    modelName: 'Bookings',
  });
  return Bookings;
};