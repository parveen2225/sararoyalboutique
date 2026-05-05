import dotenv from "dotenv";
import connectDb from "./config/db";

dotenv.config();

import app from "./app";

const PORT: number = Number(process.env.PORT || 5000);

const startServer = async (): Promise<void> => {
  await connectDb();

  app.listen(PORT, () => {
    console.log(`Boutique backend running at http://localhost:${PORT}`);
  });
};

startServer().catch((error: Error) => {
  console.error("Failed to start backend:", error.message);
  process.exit(1);
});
