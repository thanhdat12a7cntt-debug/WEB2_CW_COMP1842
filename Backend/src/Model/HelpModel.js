import mongoose from "mongoose";

const helpSchema = new mongoose.Schema(
  {
    Key: {
      type: String,
      required: true,
    },
    Value: {
      type: String,
      required: true,
    },
    Category: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const Help = mongoose.model("Help", helpSchema);

export default Help;