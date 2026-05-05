import { Document } from "mongoose";

type FormattedProduct = { id: string; [key: string]: unknown };

const formatProduct = (product: Document | Record<string, unknown>): FormattedProduct => {
  const item = (product as Document).toObject
    ? (product as Document).toObject<Record<string, unknown>>()
    : (product as Record<string, unknown>);

  return {
    ...item,
    id:
      (item.id as string) ||
      (item._id as { toString(): string } | undefined)?.toString() ||
      "",
  };
};

const formatProducts = (
  products: (Document | Record<string, unknown>)[],
): FormattedProduct[] => products.map(formatProduct);

export { formatProduct, formatProducts };
