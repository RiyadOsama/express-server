const { Schema, model } = require("mongoose");

const todoSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    description: String,
    isCompleted: Boolean,
  },
  { timestamps: true }
);

const todoModel = model("Todo", todoSchema);

module.exports = todoModel;
