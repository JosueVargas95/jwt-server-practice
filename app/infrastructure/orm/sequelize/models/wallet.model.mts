import { UserModel } from "./user.model.mjs";
import { sequelize } from "../../config.mjs";

import { DataTypes, Model } from "sequelize";
import { IWalletModel } from "../interfaces/wallet.interface.mjs";

export class WalletModel extends Model<IWalletModel> implements IWalletModel {
  declare id: string;
  declare userId: string;
  declare balance: bigint;
  declare currency: string;
}

WalletModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      unique: true,
      allowNull: false,
      references: {
        model: UserModel,
        key: "id",
      },
    },
    balance: {
      type: DataTypes.BIGINT,
      allowNull: false,
      defaultValue: 100000,
    },
    currency: {
      type: DataTypes.STRING(3),
      allowNull: false,
      defaultValue: "MXN",
    },
  },
  {
    sequelize,
    tableName: "Wallets",
    modelName: "Wallets",
    timestamps: true,
  }
);
