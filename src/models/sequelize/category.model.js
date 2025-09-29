import { DataTypes } from "sequelize";
import { AssetCategoryModel } from "./asset_category.model.js";

export const CategoryModel = sequelize.define("Category", {
  name: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  description: { type: DataTypes.TEXT, allowNull: true },
});

CategoryModel.hasMany(AssetCategoryModel, {
  foreignKey: "category_id",
  onDelete: "CASCADE",
});
