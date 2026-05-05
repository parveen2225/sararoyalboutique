import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

import Collection from "../models/Collection";
import Product from "../models/Product";
import Service from "../models/Service";
import User from "../models/User";
import seedData from "../../data/db.json";

dotenv.config();


const runSeed = async (): Promise<void> => {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing. Add it to .env before running seed.");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  await Promise.all([
    Collection.deleteMany({}),
    Product.deleteMany({}),
    Service.deleteMany({}),
    User.deleteMany({}),
  ]);

  const users = await Promise.all(
    seedData.users.map(async (user) => ({
      name: user.name,
      email: user.email,
      password: await bcrypt.hash(user.password, 10),
      role: (user.role || "admin") as "admin" | "user",
    })),
  );

  await Promise.all([
    Collection.insertMany(seedData.collections),
    Product.insertMany(
      seedData.products.map((product) => ({
        name: product.name,
        description: product.description,
        stitchingPrice: product.stitchingPrice,
        categoryId: product.categoryId,
        imageUrl: product.imageUrl,
        imageName: product.imageName,
      })),
    ),
    Service.insertMany(seedData.services),
    User.insertMany(users),
  ]);

  console.log("MongoDB seed completed");
};

runSeed()
  .catch((error: Error) => {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
