import mongoose from "mongoose";

const companyTagSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    reportedCount: { type: Number, min: 0, default: null },
    sourceUrl: { type: String, required: true }
  },
  { _id: false }
);

const problemGuideSchema = new mongoose.Schema(
  {
    description: { type: String, default: "" },
    sampleInput: { type: String, default: "" },
    sampleOutput: { type: String, default: "" },
    constraints: { type: [String], default: [] },
    notes: { type: [String], default: [] },
    timeComplexity: { type: String, default: "" },
    spaceComplexity: { type: String, default: "" }
  },
  { _id: false }
);

const problemSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    patternId: { type: String, required: true, index: true },
    structure: { type: String, required: true },
    structureOrder: { type: Number, required: true },
    pattern: { type: String, required: true },
    patternOrder: { type: Number, required: true },
    priority: { type: String, enum: ["M", "S", "A"], required: true },
    name: { type: String, required: true },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], required: true },
    guide: { type: problemGuideSchema, default: null },
    companies: { type: [companyTagSchema], default: [] },
    problemOrder: { type: Number, required: true },
    completed: { type: Boolean, default: false },
    progressStatus: {
      type: String,
      enum: ["not_started", "self_solved", "hint_used", "solution_viewed"],
      default: "not_started"
    }
  },
  { versionKey: false }
);

problemSchema.index({ structureOrder: 1, patternOrder: 1, problemOrder: 1 });

export default mongoose.model("Problem", problemSchema);
