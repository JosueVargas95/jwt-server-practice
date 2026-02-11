import { sequelize } from "../../config.mjs";
import { IIAJobModel } from "../interfaces/iajob.interface.mjs";
import { OpportunityModel } from "./opportunity.model.mjs";

import { DataTypes, Model } from "sequelize";

export class IAJobModel extends Model<IIAJobModel> implements IIAJobModel {
  declare id: string;
  declare opportunityId: string;
  declare prompt: string;
  declare resultText: string;
  declare status: string;
  declare attempts: number;
  declare error: string;
  declare createdAt: Date;
  declare updatedAt: Date;
}

IAJobModel.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    opportunityId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: OpportunityModel, key: "id" },
    },
    prompt: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    resultText: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("queued", "processing", "done", "failed"),
      allowNull: false,
      defaultValue: "queued",
    },
    attempts: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    error: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "IAJobs",
    tableName: "IAJobs",
    timestamps: true,
  }
);
