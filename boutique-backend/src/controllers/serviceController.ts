import { Request, Response } from "express";
import { ParamsDictionary } from "express-serve-static-core";
import Service from "../models/Service";
import asyncHandler from "../utils/asyncHandler";
import createSlug from "../utils/createSlug";

interface ServiceBody {
  id?: string;
  title?: string;
  description?: string;
  icon?: string;
  imageUrl?: string;
  imageName?: string;
  active?: boolean;
}

interface ServiceParams extends ParamsDictionary {
  id: string;
}

interface ServiceQuery {
  active?: string;
}

const listServices = asyncHandler(
  async (req: Request<object, object, object, ServiceQuery>, res: Response) => {
    const filter: Record<string, boolean> = {};
    if (req.query.active === "true") filter.active = true;
    if (req.query.active === "false") filter.active = false;

    const services = await Service.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ data: services });
  },
);

const getService = asyncHandler(
  async (req: Request<ServiceParams>, res: Response) => {
    const service = await Service.findOne({ id: req.params.id }).lean();
    if (!service) {
      res.status(404);
      throw new Error("Service not found");
    }
    res.json({ data: service });
  },
);

const createService = asyncHandler(
  async (req: Request<object, object, ServiceBody>, res: Response) => {
    const title = req.body.title?.trim();
    if (!title) {
      res.status(400);
      throw new Error("Service title is required");
    }

    const service = await Service.create({
      id: req.body.id?.trim() || createSlug(title),
      title,
      description: req.body.description,
      icon: req.body.icon,
      imageUrl: req.body.imageUrl,
      imageName: req.body.imageName,
      active: req.body.active ?? true,
    });

    res.status(201).json({ message: "Service created", data: service });
  },
);

const updateService = asyncHandler(
  async (req: Request<ServiceParams, object, ServiceBody>, res: Response) => {
    const service = await Service.findOneAndUpdate(
      { id: req.params.id },
      {
        title: req.body.title,
        description: req.body.description,
        icon: req.body.icon,
        imageUrl: req.body.imageUrl,
        imageName: req.body.imageName,
        active: req.body.active,
      },
      { new: true, runValidators: true },
    );

    if (!service) {
      res.status(404);
      throw new Error("Service not found");
    }

    res.json({ message: "Service updated", data: service });
  },
);

const deleteService = asyncHandler(
  async (req: Request<ServiceParams>, res: Response) => {
    const service = await Service.findOneAndDelete({ id: req.params.id });
    if (!service) {
      res.status(404);
      throw new Error("Service not found");
    }
    res.json({ message: "Service deleted", data: service });
  },
);

export { listServices, getService, createService, updateService, deleteService };
