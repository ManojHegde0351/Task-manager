import { Schema, model, models } from "mongoose"

const TaskSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true, required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    completed: { type: Boolean, default: false, index: true },
  },
  { timestamps: true },
)

export type ITask = {
  _id: string
  userId: string
  title: string
  description?: string
  completed: boolean
}

export const Task = models.Task || model("Task", TaskSchema)
