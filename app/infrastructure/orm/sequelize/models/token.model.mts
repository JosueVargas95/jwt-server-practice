import { sequelize } from "../../config.mjs";
import { ITokenModel } from "../interfaces/token.model.mjs";

import { DataTypes, Model } from "sequelize";

export class TokenModel extends Model<ITokenModel> implements ITokenModel {
  declare id: string;
  declare userId: string;
  declare token: string;
  declare expiresAt: number;
}

TokenModel.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
    },
    token: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "Tokens",
    modelName: "Tokens",
    timestamps: true,
  }
);
