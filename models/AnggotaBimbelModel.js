const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const AnggotaBimbel = sequelize.define('AnggotaBimbel', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nama: {
        type: DataTypes.STRING,
        allowNull: false
    },
    alamat: {
        type: DataTypes.STRING,
        allowNull: false
    },
    noTelepon: {
        type: DataTypes.STRING,
        allowNull: false
    },
    tingkatPendidikan: {
        type: DataTypes.STRING,
        allowNull: false
    },
    programBimbel: {
        type: DataTypes.STRING,
        allowNull: false
    },
    tanggalDaftar: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
    }
}, {
    tableName: 'anggota_bimbel',
    timestamps: false
});

module.exports = AnggotaBimbel;