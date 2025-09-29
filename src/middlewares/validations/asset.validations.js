import { body } from "express-validator";
import { UserModel } from "../../models/mongoose/user.model.js";
import { CategoryModel } from "../../models/mongoose/category.model.js";
import { AssetModel } from "../../models/mongoose/asset.model.js";

export const createAssetValidation = [
  body("inventoryNumber")
    .withMessage(
      "El número de inventario debe tener un formato válido (letras, números, guiones)."
    )
    .custom(async (value) => {
      const existing = await AssetModel.findOne({ inventoryNumber: value });
      if (existing) {
        throw new Error("Ya existe un recurso con ese número de inventario.");
      }
    }),

  body("description")
    .isLength({ min: 10, max: 500 })
    .withMessage("La descripción debe tener entre 10 y 500 caracteres."),

  body("brand")
    .isLength({ min: 2, max: 100 })
    .withMessage("La marca debe tener entre 2 y 100 caracteres."),

  body("model")
    .isLength({ min: 2, max: 100 })
    .withMessage("El modelo debe tener entre 2 y 100 caracteres."),

  body("status")
    .isIn(["good", "regular", "bad", "out_of_service"])
    .withMessage(
      "El estado debe ser uno de: good, regular, bad, out_of_service."
    ),

  body("acquisitionDate")
    .isISO8601()
    .withMessage("La fecha de adquisición debe ser válida.")
    .custom((value) => {
      if (new Date(value) > new Date()) {
        throw new Error("La fecha de adquisición no puede ser futura.");
      }
      return true;
    }),

  body("acquisitionValue")
    .isFloat({ min: 0 })
    .withMessage("El valor de adquisición debe ser un número positivo."),

  body("responsible")
    .notEmpty()
    .withMessage("Debe especificar un responsable.")
    .custom(async (value) => {
      const user = await UserModel.findOne({ _id: value, deletedAt: null });
      if (!user) {
        throw new Error("El responsable no existe o ha sido eliminado.");
      }
    }),

  body("categories")
    .isArray()
    .withMessage("Las categorías deben estar en un array.")
    .custom(async (value) => {
      const found = await CategoryModel.find({ _id: { $in: value } });
      if (found.length !== value.length) {
        throw new Error("Una o más categorías no existen.");
      }
    }),
];
