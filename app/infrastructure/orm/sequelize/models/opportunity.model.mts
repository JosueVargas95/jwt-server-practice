import { sequelize } from "../../config.mjs";
import { IOpportunityModel } from "../interfaces/opportunity.interface.mjs";

import { DataTypes, Model } from "sequelize";

export class OpportunityModel
  extends Model<IOpportunityModel>
  implements IOpportunityModel
{
  declare id: string;
  declare name: string;
  declare description: string;
  declare totalAmount: bigint;
  declare availableAmount: bigint;
  declare analysisText: string;
  declare status: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

OpportunityModel.init(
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
    description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    totalAmount: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    availableAmount: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    analysisText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("open", "funded", "closed", "cancelled"),
      defaultValue: "open",
    },
  },
  {
    sequelize,
    tableName: "Opportunities",
    modelName: "Opportunities",
    timestamps: true,
  }
);
