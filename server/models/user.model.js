// 用户模型
import bcrypt from 'bcrypt'

const UserModel = (sequelize, Sequelize) => {
  const User = sequelize.define('User', {
    id: {
      type: Sequelize.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    username: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true,
        len: [3, 50]
      }
    },
    password: {
      type: Sequelize.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [6, 100]
      }
    },
    fullName: {
      type: Sequelize.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    email: {
      type: Sequelize.STRING(100),
      allowNull: true,
      validate: {
        isEmail: true
      }
    },
    // 新增字段
    avatarUrl: {
      type: Sequelize.TEXT,
      allowNull: true
    },
    signature: {
      type: Sequelize.TEXT,
      allowNull: true
    },
    dailyTargetQuestions: {
      type: Sequelize.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    dailyTargetMinutes: {
      type: Sequelize.INTEGER,
      allowNull: true,
      defaultValue: 0
    },
    role: {
      type: Sequelize.STRING(20),
      allowNull: false,
      defaultValue: 'student'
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
    tableName: 'users',
    timestamps: true
  })

  // 在保存用户前加密密码
  User.beforeCreate(async (user) => {
    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(user.password, salt)
  })

  User.beforeUpdate(async (user) => {
    // 只有当密码被修改时才重新加密
    if (user.changed('password')) {
      const salt = await bcrypt.genSalt(10)
      user.password = await bcrypt.hash(user.password, salt)
    }
  })

  // 验证密码的方法
  User.prototype.validPassword = async function(password) {
    return await bcrypt.compare(password, this.password)
  }

  // 隐藏密码字段，不返回给前端
  User.prototype.toJSON = function() {
    const values = Object.assign({}, this.get())
    delete values.password
    return values
  }

  return User
}

export default UserModel