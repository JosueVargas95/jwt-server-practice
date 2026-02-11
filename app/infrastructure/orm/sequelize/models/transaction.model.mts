import { sequelize } from "../../config.mjs";
import { ITransactionModel } from "../interfaces/transaction.interface.mjs";
import { WalletModel } from "./wallet.model.mjs";

import { DataTypes, Model } from "sequelize";

export class TransactionModel
  extends Model<ITransactionModel>
  implements ITransactionModel
{
  declare id: string;
  declare walletId: string;
  declare userId: string;
  declare amount: bigint;
  declare balanceAfter: bigint;
  declare type: string;
  declare referenceEntity: string;
  declare referenceId: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

TransactionModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    walletId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: WalletModel, key: "id" },
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    amount: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    balanceAfter: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM(
        "initial_balance",
        "invest",
        "refund",
        "withdraw",
        "adjustment"
      ),
      allowNull: false,
    },
    referenceEntity: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    referenceId: {
      type: DataTypes.UUID,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Transactions",
    tableName: "Transactions",
    timestamps: true,
    updatedAt: false,
  }
);
