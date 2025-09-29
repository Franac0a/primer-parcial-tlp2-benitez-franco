import { body } from "express-validator";
import { UserModel } from "../../models/mongoose/user.model.js";

export const createUserValidation = [
  body("username")
    .isLength({ min: 3, max: 20 })
    .withMessage("El nombre de usuario debe tener entre 3 y 20 caracteres.")
    .isAlphanumeric()
    .withMessage("El nombre de usuario debe ser alfanumérico.")
    .custom(async (value) => {
      const existing = await UserModel.findOne({ username: value });
      if (existing) {
        throw new Error("El nombre de usuario ya está en uso.");
      }
    }),

  body("email")
    .isEmail()
    .withMessage("Debe proporcionar un email válido.")
    .custom(async (value) => {
      const existing = await UserModel.findOne({ email: value });
      if (existing) {
        throw new Error("El email ya está registrado.");
      }
    }),

  body("password")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres.")
    .matches(/[A-Z]/)
    .withMessage("La contraseña debe contener al menos una letra mayúscula.")
    .matches(/[a-z]/)
    .withMessage("La contraseña debe contener al menos una letra minúscula.")
    .matches(/\d/)
    .withMessage("La contraseña debe contener al menos un número."),

  body("role")
    .isIn(["secretary", "administrator"])
    .withMessage("El rol debe ser 'secretary' o 'administrator'."),

  body("profile.employee_number")
    .withMessage("El número de empleado debe tener el formato AA1234.")
    .custom(async (value) => {
      const existing = await UserModel.findOne({
        "profile.employee_number": value,
      });
      if (existing) {
        throw new Error("El número de empleado ya está registrado.");
      }
    }),

  body("profile.first_name")
    .isLength({ min: 2, max: 50 })
    .withMessage("El nombre debe tener entre 2 y 50 caracteres.")
    .withMessage("El nombre solo puede contener letras."),

  body("profile.last_name")
    .isLength({ min: 2, max: 50 })
    .withMessage("El apellido debe tener entre 2 y 50 caracteres.")
    .withMessage("El apellido solo puede contener letras."),

  body("profile.phone")
    .optional()
    .withMessage("El teléfono debe tener un formato válido."),
];
