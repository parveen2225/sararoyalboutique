import { Router } from "express";
import {
  createCollection,
  deleteCollection,
  getCollection,
  listCollections,
  updateCollection,
} from "../controllers/collectionController";

const router = Router();

router.route("/").get(listCollections).post(createCollection);
router
  .route("/:id")
  .get(getCollection)
  .put(updateCollection)
  .patch(updateCollection)
  .delete(deleteCollection);

export default router;
