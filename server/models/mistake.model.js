// 错题模型

const MistakeModel = (sequelize, Sequelize) => {
  const Mistake = sequelize.define('Mistake', {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE'
    },
    knowledgePoint: {
      type: Sequelize.STRING(255),
      allowNull: false
    },
    questionContent: {
      type: Sequelize.TEXT,
      allowNull: false
    },
    questionType: {
      type: Sequelize.STRING(50),
      allowNull: false,
      validate: {
        isIn: [['multipleChoice', 'shortAnswer']]
      }
    },
    options: {
      type: Sequelize.JSON,
      allowNull: true,
      defaultValue: null
    },
    correctAnswer: {
      type: Sequelize.TEXT,
      allowNull: false
    },
    userAnswer: {
      type: Sequelize.TEXT,
      allowNull: true
    },
    explanation: {
      type: Sequelize.TEXT,
      allowNull: true
    },
    createdAt: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    },
    updatedAt: {
      type: Sequelize.DATE,
      allowNull: false,
      defaultValue: Sequelize.NOW
    }
  }, {
    tableName: 'mistakes',
    timestamps: true
  })

  // 定义关系
  Mistake.associate = (models) => {
    Mistake.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'user'
    })
  }

  return Mistake
}

export default MistakeModel