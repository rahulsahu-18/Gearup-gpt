import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    personalInfo: {
      fullName: { type: String},
      phoneNo: { type: String },
      gender: {
        type: String,
        enum: ["Male", "Female", "Other", "Prefer not to say"],
      },
      age: { type: Number },
      address: { type: String },
      city: { type: String },
      state: { type: String },
      pincode: { type: String },
      idProof: {
        type: {
          type: String, // eg adhar or voterId
        },
        number: { type: String },
      },
      languages: [String],
    },
    image:{
        type: Object,
      },
    education: [
      {
        school: String,
        degree: String,
        startDate: Date,
        endDate: Date,
        grade: String,
        description: String,
      },
    ],
    skills: [String],
    hobby: [String],
    workExperience: [
      {
        jobTitle: String,
        company: String,
        location: String,
        startDate: String,
        endDate: String,
        currentlyWorking: { type: Boolean, default: false },
        description: String,
      },
    ],
    certifications: [
      {
        title: String,
        issuer: String,
        issueDate: Date,
        credentialUrl: String,
      },
    ],

    template: { type: String, default: "modern" },
  },
  { timestamps: true }
);

const resumeModal = mongoose.model("resume", resumeSchema);

export default resumeModal;
