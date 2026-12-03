import "dotenv/config";
import mongoose from "mongoose";
import { seedDatabase } from "./seed-data.js";

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const result = await seedDatabase();
  console.log(result.skipped ? "Catalog already present." : `Seeded ${result.inserted} new problems.`);
} catch (error) {
  console.error("Could not seed the DSA tracker database:", error);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
