import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICollection extends Document {
  id: string;
  name: string;
  serviceId: string;
  createdAt: Date;
  updatedAt: Date;
}

const collectionSchema = new Schema<ICollection>(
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

const Collection: Model<ICollection> = mongoose.model<ICollection>(
  "Collection",
  collectionSchema,
);

export default Collection;
