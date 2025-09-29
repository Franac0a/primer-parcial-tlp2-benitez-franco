import { model, Schema } from "mongoose";

// TODO: completar relacion embebida y configurar el virtuals para el populate inverso con assets

const UserSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      minlength: 3,
      maxlength: 20,
    },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["secretary", "administrator"],
      default: "secretary",
    },
    deletedAt: { type: Date, default: null },

    // ! FALTA COMPLETAR ACA
    profile: {
      employee_number: { type: String, required: true, unique: true },
      first_name: { type: String, required: true, minlength: 2, maxlength: 50 },
      last_name: { type: String, required: true, minlength: 2, maxlength: 50 },
      phone: { type: String },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ! FALTA COMPLETAR ACA
UserSchema.virtual("assets", {
  ref: "Asset",
  localField: "_id",
  foreignField: "responsible",
});

export const UserModel = model("User", UserSchema);
