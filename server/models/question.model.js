// 题目模型

const QuestionModel = (sequelize, Sequelize) => {
  const Question = sequelize.define('Question', {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    },
    knowledgePoint: {
      type: Sequelize.STRING(255),
      allowNull: false
    },
    content: {
      type: Sequelize.TEXT,
      allowNull: false
    },
    type: {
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
    explanation: {
      type: Sequelize.TEXT,
      allowNull: true
    },
    difficulty: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: 'medium',
      validate: {
        isIn: [['easy', 'medium', 'hard']]
      }
    },
    isGenerated: {
      type: Sequelize.BOOLEAN,
      allowNull: false,
      defaultValue: true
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
    tableName: 'questions',
    timestamps: true
  })

  // 定义关系
  Question.associate = (models) => {
    Question.belongsTo(models.User, {
      foreignKey: 'userId',
      as: 'user'
    })
  }

  return Question
}

export default QuestionModel