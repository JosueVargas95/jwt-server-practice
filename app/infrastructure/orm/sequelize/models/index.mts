import { IAJobModel } from "./iajob.model.mjs";
import { InvestmentModel } from "./investment.model.mjs";
import { OpportunityModel } from "./opportunity.model.mjs";
import { TransactionModel } from "./transaction.model.mjs";
import { WalletModel } from "./wallet.model.mjs";
import { UserModel } from "./user.model.mjs";
import { TokenModel } from "./token.model.mjs";

UserModel.hasOne(WalletModel, { foreignKey: "userId" });
WalletModel.belongsTo(UserModel, { foreignKey: "userId" });

UserModel.hasMany(InvestmentModel, { foreignKey: "userId" });
InvestmentModel.belongsTo(UserModel, { foreignKey: "userId" });

OpportunityModel.hasMany(InvestmentModel, { foreignKey: "opportunityId" });
InvestmentModel.belongsTo(OpportunityModel, { foreignKey: "opportunityId" });

WalletModel.hasMany(TransactionModel, { foreignKey: "walletId" });
TransactionModel.belongsTo(WalletModel, { foreignKey: "walletId" });

OpportunityModel.hasMany(IAJobModel, { foreignKey: "opportunityId" });
IAJobModel.belongsTo(OpportunityModel, { foreignKey: "opportunityId" });

UserModel.hasOne(TokenModel, { foreignKey: "userId" });
TokenModel.belongsTo(UserModel, { foreignKey: "userId" });

export const Models = {
  UserModel,
  IAJobModel,
  InvestmentModel,
  OpportunityModel,
  TransactionModel,
  WalletModel,
  TokenModel,
};
