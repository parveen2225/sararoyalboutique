import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProduct extends Document {
  name: string;
  description: string;
  stitchingPrice: number;
  categoryId: string;
  imageUrl: string;
  imageName?: string;
  imageUrls: string[];
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    stitchingPrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    categoryId: {
      type: String,
      required: true,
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
    imageUrls: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true },
);

const Product: Model<IProduct> = mongoose.model<IProduct>("Product", productSchema);

export default Product;
