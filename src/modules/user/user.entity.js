const { Schema, model } = require("mongoose");
const mongoosePaginate = require("mongoose-paginate-v2");

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      minlength: 3,
      maxlength: 255,
      trim: true,
      // match: /^[a-zA-Z0-9_-]+$/,
    },
    firstName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 255,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      minlength: 3,
      maxlength: 255,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      maxlength: 255,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      unique: true,
      maxlength: 255,
    },
    role: {
      type: String,
      required: true,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  {
    timestamps: true,
  },
);

userSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.secondName}`;
});

userSchema.plugin(mongoosePaginate);
const userModel = model("User", userSchema);

module.exports = userModel;
