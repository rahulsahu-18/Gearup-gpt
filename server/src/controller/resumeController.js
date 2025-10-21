import fs from "node:fs";
import cloudinary from "../config/cloudinary.config.js";
import resumeModal from "../modals/resumeSchema.js";

const parseSafe = (val) => {
  if (!val) return undefined;
  try {
    return JSON.parse(val);
  } catch (err) {
    return undefined;
  }
};


const getMyAllResume = async (req, res) => {
  const userId = req.user.id;
  try {
    const allResume = await resumeModal.find({ userId });
    res.status(200).json({
      success: true,
      allResume,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "error while get all resume for user",
    });
  }
};

const setAResume = async (req, res) => {
  const userId = req.user?.id;
  if (!userId) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const image = {}
  // Optional image upload
  if (req.file) {
    console.debug('Received file in setAResume:', req.file && { path: req.file.path, originalname: req.file.originalname, mimetype: req.file.mimetype, size: req.file.size });
    const filePath = req.file.path;
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        folder: "resumesImage",
        resource_type: "image",
      });

      console.debug('Cloudinary upload result:', result);
      // Delete local file
      fs.unlink(filePath, (err) => {
        if (err) console.error("Failed to delete local file:", err);
      });

      image.secure_url = result.secure_url;
      image.public_id = result.public_id;

    } catch (error) {
      console.error("Cloudinary upload error:", error);
      return res.status(500).json({ success: false, message: "Failed to upload image" });
    }
  }
  const personalInfo = parseSafe(req.body.personalInfo) || {};
  const education = parseSafe(req.body.education) || [];
  const experience = parseSafe(req.body.experience) || [];
  const certifications = parseSafe(req.body.certifications) || [];
  const skills = parseSafe(req.body.skills) || [];
  const hobby = parseSafe(req.body.hobby) || [];
  const projects = parseSafe(req.body.projects) || [];
  const template = req.body.template || 'modern';
  const workExperience = parseSafe(req.body.workExperience) || [];

  const resume = {
    userId,
    personalInfo,
    education,
    experience,
    skills,
    image,
    hobby,
    workExperience,
    certifications,
    projects,
    template,
  };

  try {
    const newResume = await resumeModal.create(resume);
    return res.status(200).json({
      success: true,
      message: "Resume saved successfully",
      data: newResume,
    });
  } catch (error) {
    if (req.file && image?.public_id) {
      try {
        await cloudinary.uploader.destroy(image.public_id);
      } catch (destroyErr) {
        console.error("Failed to destroy uploaded image after DB error:", destroyErr);
      }
    }
    console.error("DB save error:", error);
    return res.status(500).json({
      success: false,
      message: "Error occurred during saving the resume",
      error: error.message,
    });
  }
};

const updateAResume = async (req, res) => {
  const { id } = req.params;
  const body = req.body;
  const userId = req.user.id;

  let existingResume;
  let image = {}; 

  try {
    // find resume
    existingResume = await resumeModal.findOne({ _id: id, userId });
    if (!existingResume) {
      return res
        .status(404)
        .json({ success: false, message: "Resume not found or not yours" });
    }

    if (req.file) {
      const filePath = req.file.path;

      const oldPublicId = existingResume?.image?.public_id || existingResume?.image?.public_Id;
      if (oldPublicId) {
        try {
          await cloudinary.uploader.destroy(oldPublicId,{ invalidate: true });
          console.debug('Deleted old cloudinary image:', oldPublicId);
        } catch (err) {
          console.error('Failed to destroy old image before upload:', err);
        }
      }

      const result = await cloudinary.uploader.upload(filePath, {
        folder: "resumesImage",
        resource_type: "image",
      });

      console.debug('Cloudinary upload result (update):', result);

      fs.unlink(filePath, (err) => {
        if (err) console.error("Failed to delete local file:", err);
      });

      image = {
        secure_url: result.secure_url,
        public_id: result.public_id,
      };
    }

   
    const updateFields = Object.fromEntries(
      Object.entries(body).map(([key, value]) => {
        try {
          return [key, typeof value === "string" ? JSON.parse(value) : value];
        } catch {
          return [key, value];
        }
      })
    );

    if (Object.keys(image).length > 0) {
      updateFields.image = image;
    }

    
    const updatedResume = await resumeModal.findOneAndUpdate(
      { _id: id, userId },
      { $set: updateFields },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Resume updated successfully",
      resume: updatedResume,
    });
  } catch (error) {
    if (req.file && image?.public_id) {
      await cloudinary.uploader.destroy(image.public_id);
    }
    return res
      .status(500)
      .json({ success: false, message: error.message, errstack: error.stack });
  }
};


const deleteAResume = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;
let resume;
  try {
     resume = await resumeModal.findOne({ _id: id, userId: userId });
    if (!resume) {
      return res.status(404).json({
        success: false,
        message: "Resume not found",
      });
    }

    const publicId = resume.image?.public_id || resume.image?.public_Id;
    if (publicId) {
      try {
        await cloudinary.uploader.destroy(publicId,{ invalidate: true });
      } catch (err) {
        console.error("Failed to destroy resume image:", err);
      }
    }

    await resumeModal.findOneAndDelete({ _id: id, userId: userId });

    res.status(200).json({
      success: true,
      message: "Resume & image deleted successfully ✅",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export { getMyAllResume, setAResume, updateAResume, deleteAResume };
