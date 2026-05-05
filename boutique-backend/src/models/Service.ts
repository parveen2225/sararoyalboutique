import mongoose, { Schema, Document, Model } from "mongoose";

export interface IService extends Document {
  id: string;
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
  imageName?: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const serviceSchema = new Schema<IService>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    icon: {
      type: String,
      default: "",
      trim: true,
    },
    imageUrl: {
      type: String,
      default: "",
      trim: true,
    },
    imageName: {
      type: String,
      trim: true,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

const Service: Model<IService> = mongoose.model<IService>("Service", serviceSchema);

export default Service;
