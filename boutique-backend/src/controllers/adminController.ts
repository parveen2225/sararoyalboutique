import { Request, Response } from "express";
import Collection from "../models/Collection";
import Product from "../models/Product";
import Service from "../models/Service";
import asyncHandler from "../utils/asyncHandler";
import { formatProducts } from "../utils/formatters";

interface AdminStateBody {
  collections?: unknown[];
  products?: Array<{
    name?: string;
    description?: string;
    stitchingPrice?: number;
    categoryId?: string;
    imageUrl?: string;
    imageName?: string;
  }>;
  services?: unknown[];
}

const getAdminState = asyncHandler(async (_req: Request, res: Response) => {
  const [collections, products, services] = await Promise.all([
    Collection.find().sort({ createdAt: 1 }).lean(),
    Product.find().sort({ createdAt: -1 }).lean(),
    Service.find().sort({ createdAt: -1 }).lean(),
  ]);

  res.json({ data: { collections, products: formatProducts(products), services } });
});

const replaceAdminState = asyncHandler(
  async (req: Request<object, object, AdminStateBody>, res: Response) => {
    const collections = Array.isArray(req.body.collections) ? req.body.collections : [];
    const products = Array.isArray(req.body.products) ? req.body.products : [];
    const services = Array.isArray(req.body.services) ? req.body.services : [];

    await Promise.all([
      Collection.deleteMany({}),
      Product.deleteMany({}),
      Service.deleteMany({}),
    ]);

    await Promise.all([
      collections.length ? Collection.insertMany(collections) : Promise.resolve(),
      products.length
        ? Product.insertMany(
            products.map((product) => ({
              name: product.name,
              description: product.description,
              stitchingPrice: product.stitchingPrice,
              categoryId: product.categoryId,
              imageUrl: product.imageUrl,
              imageName: product.imageName,
            })),
          )
        : Promise.resolve(),
      services.length ? Service.insertMany(services) : Promise.resolve(),
    ]);

    const [nextCollections, nextProducts, nextServices] = await Promise.all([
      Collection.find().sort({ createdAt: 1 }).lean(),
      Product.find().sort({ createdAt: -1 }).lean(),
      Service.find().sort({ createdAt: -1 }).lean(),
    ]);

    res.json({
      message: "State updated",
      data: {
        collections: nextCollections,
        products: formatProducts(nextProducts),
        services: nextServices,
      },
    });
  },
);

export { getAdminState, replaceAdminState };
