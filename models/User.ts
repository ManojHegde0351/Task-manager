import { Schema, model, models } from "mongoose"

const UserSchema = new Schema(
  {
    name: { type: String, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true },
)

export type IUser = {
  _id: string
  name?: string
  email: string
  passwordHash: string
}

export const User = models.User || model("User", UserSchema)
