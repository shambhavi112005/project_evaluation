const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Student = sequelize.define('Student', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    registerNumber: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true,
        field: 'register_number'
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    groupNumber: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'group_number'
    },
    project: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    contact: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    members: {
        type: DataTypes.JSON, // MySQL supports JSON data type
        allowNull: true,
        defaultValue: []
    },
    status: {
        type: DataTypes.ENUM('Not Started', 'Started', 'In Progress', 'Completed'),
        defaultValue: 'Not Started'
    },
    progress: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0,
            max: 100
        }
    },
    domain: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    className: {
        type: DataTypes.STRING(50),
        allowNull: false,
        field: 'class_name'
    },
    domainMarks: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        field: 'domain_marks',
        validate: {
            min: 0,
            max: 20
        }
    },
    individualMarks: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        field: 'individual_marks',
        validate: {
            min: 0,
            max: 20
        }
    },
    remarks: {
        type: DataTypes.TEXT,
        defaultValue: ''
    }
}, {
    tableName: 'students',
    timestamps: true, // Creates createdAt and updatedAt columns
    indexes: [
        {
            unique: true,
            fields: ['register_number']
        },
        {
            fields: ['group_number']
        },
        {
            fields: ['class_name']
        }
    ]
});

module.exports = Student;