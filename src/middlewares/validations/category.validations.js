import { body } from "express-validator";
import { CategoryModel } from "../../models/mongoose/category.model.js";

export const createCategoryValidation = [
  body("name")
    .isLength({ min: 3, max: 100 })
    .withMessage("El nombre debe tener entre 3 y 100 caracteres.")
    .custom(async (value) => {
      const nombreExistente = await CategoryModel.findOne({ name: value });
      if (nombreExistente) {
        throw new Error("Ya existe una categoría con ese nombre.");
      }
    }),

  body("description")
    .optional()
    .isLength({ max: 500 })
    .withMessage("La descripción no puede superar los 500 caracteres."),
];
