import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../config.mjs";
import { IUserModel } from "../interfaces/user.interface.mjs";
import { roles } from "../../../../domain/enums/roles.enum.mjs";

export class UserModel
  extends Model<IUserModel, Optional<IUserModel, "role">>
  implements IUserModel
{
  declare id: string;
  declare name: string;
  declare email: string;
  declare password: string;
  declare role: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

UserModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: roles.USER,
    },
  },
  {
    sequelize,
    tableName: "Users",
    modelName: "Users",
    timestamps: true,
  }
);
