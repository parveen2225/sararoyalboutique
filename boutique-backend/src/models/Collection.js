const mongoose = require("mongoose");

const collectionSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    serviceId: {
      type: String,
      required: true,
      trim: true,
      default: "custom-designs",
      index: true,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Collection", collectionSchema);
