import { Request, Response } from "express";
import { ParamsDictionary } from "express-serve-static-core";
import Collection from "../models/Collection";
import Product from "../models/Product";
import asyncHandler from "../utils/asyncHandler";
import createSlug from "../utils/createSlug";

interface CollectionBody {
  name?: string;
  id?: string;
  serviceId?: string;
}

interface CollectionParams extends ParamsDictionary {
  id: string;
}

interface CollectionQuery {
  serviceId?: string;
}

const listCollections = asyncHandler(
  async (req: Request<object, object, object, CollectionQuery>, res: Response) => {
    const filter: Record<string, string> = {};
    if (req.query.serviceId) filter.serviceId = req.query.serviceId;
    const collections = await Collection.find(filter).sort({ createdAt: 1 }).lean();
    res.json({ data: collections });
  },
);

const getCollection = asyncHandler(
  async (req: Request<CollectionParams>, res: Response) => {
    const collection = await Collection.findOne({ id: req.params.id }).lean();
    if (!collection) {
      res.status(404);
      throw new Error("Collection not found");
    }
    res.json({ data: collection });
  },
);

const createCollection = asyncHandler(
  async (req: Request<object, object, CollectionBody>, res: Response) => {
    const name = req.body.name?.trim();
    if (!name) {
      res.status(400);
      throw new Error("Collection name is required");
    }

    const serviceId = req.body.serviceId?.trim();
    if (!serviceId) {
      res.status(400);
      throw new Error("Service is required");
    }

    const id = req.body.id?.trim() || createSlug(name);
    const collection = await Collection.create({ id, name, serviceId });

    res.status(201).json({ message: "Collection created", data: collection });
  },
);

const updateCollection = asyncHandler(
  async (req: Request<CollectionParams, object, CollectionBody>, res: Response) => {
    const name = req.body.name?.trim();
    if (!name) {
      res.status(400);
      throw new Error("Collection name is required");
    }

    const next: Record<string, string> = { name };
    if (typeof req.body.serviceId === "string" && req.body.serviceId.trim()) {
      next.serviceId = req.body.serviceId.trim();
    }

    const collection = await Collection.findOneAndUpdate(
      { id: req.params.id },
      next,
      { new: true, runValidators: true },
    );

    if (!collection) {
      res.status(404);
      throw new Error("Collection not found");
    }

    res.json({ message: "Collection updated", data: collection });
  },
);

const deleteCollection = asyncHandler(
  async (req: Request<CollectionParams>, res: Response) => {
    const linkedProducts = await Product.exists({ categoryId: req.params.id });
    if (linkedProducts) {
      res.status(409);
      throw new Error("Delete products in this collection first");
    }

    const collection = await Collection.findOneAndDelete({ id: req.params.id });
    if (!collection) {
      res.status(404);
      throw new Error("Collection not found");
    }

    res.json({ message: "Collection deleted", data: collection });
  },
);

export {
  listCollections,
  getCollection,
  createCollection,
  updateCollection,
  deleteCollection,
};
