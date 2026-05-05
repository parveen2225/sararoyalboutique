import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProduct,
  listProducts,
  updateProduct,
} from "../controllers/productController";

const router = Router();

router.route("/").get(listProducts).post(createProduct);
router
  .route("/:id")
  .get(getProduct)
  .put(updateProduct)
  .patch(updateProduct)
  .delete(deleteProduct);

export default router;
