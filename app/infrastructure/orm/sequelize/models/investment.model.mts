import { sequelize } from "../../config.mjs";
import { UserModel } from "./user.model.mjs";
import { OpportunityModel } from "./opportunity.model.mjs";
import { IInvestmentModel } from "../interfaces/investment.interface.mjs";

import { DataTypes, Model } from "sequelize";

export class InvestmentModel
  extends Model<IInvestmentModel>
  implements IInvestmentModel
{
  declare id: string;
  declare userId: string;
  declare opportunityId: string;
  declare amountCents: bigint;
  declare status: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

InvestmentModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: UserModel, key: "id" },
    },
    opportunityId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: OpportunityModel, key: "id" },
    },
    amountCents: {
      type: DataTypes.BIGINT,
      allowNull: false,
      validate: {
        min: 1,
      },
    },
    status: {
      type: DataTypes.ENUM("pending", "confirmed", "rejected", "cancelled"),
      defaultValue: "confirmed",
    },
  },
  {
    sequelize,
    modelName: "Investments",
    tableName: "Investments",
    timestamps: true,
  }
);
