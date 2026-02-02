import { DataTypes } from "sequelize";
import { seq } from "../connection.js";

export const userModel = seq.define("user", {
    u_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true
    }
    ,
    u_name: {
        type: DataTypes.STRING,
        allowNull: false,
              field: "u_name"

    }
    ,
    u_email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        },
              field: "u_email"

    }, u_password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            checkPasswordLength(value) {
                if (value.length <= 6) {
                    throw new Error("Password must be longer than 6 characters");
                }
            }
        },
              field: "u_password"

    },
    u_role: {
        type: DataTypes.ENUM('admin', 'user'),
        allowNull: false,
              field: "u_role"

    }
}
    , {
        hooks: {
            beforeCreate(user) {
                user.checkNameLength();
            }
        }
    }
)
userModel.prototype.checkNameLength = function () {
    if (this.u_name.length <= 2) {
        throw new Error("Name must be more than 2 characters");
    }
};  
