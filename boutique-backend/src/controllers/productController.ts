import { Request, Response } from "express";
import { ParamsDictionary } from "express-serve-static-core";
import Product from "../models/Product";
import asyncHandler from "../utils/asyncHandler";
import { formatProduct, formatProducts } from "../utils/formatters";

interface ProductBody {
  name?: string;
  description?: string;
  stitchingPrice?: number;
  categoryId?: string;
  imageUrl?: string;
  imageName?: string;
  imageUrls?: string[];
}

interface ProductParams extends ParamsDictionary {
  id: string;
}

interface ProductQuery {
  categoryId?: string;
}

const listProducts = asyncHandler(
  async (req: Request<object, object, object, ProductQuery>, res: Response) => {
    const filter: Record<string, string> = {};
    if (req.query.categoryId) filter.categoryId = req.query.categoryId;
    const products = await Product.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ data: formatProducts(products) });
  },
);

const getProduct = asyncHandler(
  async (req: Request<ProductParams>, res: Response) => {
    const product = await Product.findById(req.params.id).lean();
    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }
    res.json({ data: formatProduct(product) });
  },
);

const createProduct = asyncHandler(
  async (req: Request<object, object, ProductBody>, res: Response) => {
    const name = req.body.name?.trim();
    if (!name) {
      res.status(400);
      throw new Error("Product name is required");
    }

    const categoryId = req.body.categoryId?.trim();
    if (!categoryId) {
      res.status(400);
      throw new Error("Category is required");
    }

    const imageUrls: string[] = Array.isArray(req.body.imageUrls)
      ? req.body.imageUrls.filter(Boolean)
      : req.body.imageUrl
      ? [req.body.imageUrl]
      : [];

    const product = await Product.create({
      name,
      description: req.body.description,
      stitchingPrice: req.body.stitchingPrice,
      categoryId,
      imageUrl: imageUrls[0] ?? req.body.imageUrl ?? "",
      imageName: req.body.imageName,
      imageUrls,
    });

    res.status(201).json({ message: "Product created", data: formatProduct(product) });
  },
);

const updateProduct = asyncHandler(
  async (req: Request<ProductParams, object, ProductBody>, res: Response) => {
    const imageUrls: string[] = Array.isArray(req.body.imageUrls)
      ? req.body.imageUrls.filter(Boolean)
      : req.body.imageUrl
      ? [req.body.imageUrl]
      : [];

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        description: req.body.description,
        stitchingPrice: req.body.stitchingPrice,
        categoryId: req.body.categoryId,
        imageUrl: imageUrls[0] ?? req.body.imageUrl ?? "",
        imageName: req.body.imageName,
        imageUrls,
      },
      { new: true, runValidators: true },
    );

    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }

    res.json({ message: "Product updated", data: formatProduct(product) });
  },
);

const deleteProduct = asyncHandler(
  async (req: Request<ProductParams>, res: Response) => {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error("Product not found");
    }
    res.json({ message: "Product deleted", data: formatProduct(product) });
  },
);

export { listProducts, getProduct, createProduct, updateProduct, deleteProduct };
