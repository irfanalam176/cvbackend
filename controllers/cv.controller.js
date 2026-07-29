import path from "path";
import fs from "fs";

// ✅ Create uploads folder automatically if it doesn't exist
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

export const createCV = async (req, res) => {
  
  
  const uploadedPhotoPath = req.files?.[0]?.path || null;
  const uploadedPhotoMime = req.files?.[0]?.mimetype || "image/jpeg";
  try {
    const { templateKey, formData: formDataRaw } = req.body;
    const formData = JSON.parse(formDataRaw);
    
    if (!templateKey || !formData) {
      deletePhoto(uploadedPhotoPath);
      return res.status(400).json({ error: "Invalid request data" });
    }

    const ejsPath = path.join(process.cwd(), "views", `${templateKey}.ejs`);
    if (!fs.existsSync(ejsPath)) {
      deletePhoto(uploadedPhotoPath);
      return res.status(404).json({ error: "Template not found" });
    }

    const personalInfo = formData["Personal Information"]?.[0] || {};

    // ✅ Read the saved file from disk and convert to base64 data URI
    // This allows the image to be embedded directly into the HTML
 // ✅ ADD THIS
const BASE_URL = process.env.BASE_URL || 'https://cv.studiosiapps.com';
if (uploadedPhotoPath) {
  const filename = path.basename(uploadedPhotoPath);
  personalInfo.photoUrl = `${BASE_URL}/uploads/${filename}`;
  personalInfo.photoDataUri = personalInfo.photoUrl;
  console.log("✅ Photo URL set:", personalInfo.photoUrl);
}

    const templateData = {
      personalInfo,
      professionalSummary: formData["Professional Summary"]?.[0] || {},
      careerObjective: formData["Career Objective"]?.[0] || {},
      skills: formData["Skills"] || [],
      workExperience: formData["Work Experience"] || [],
      projects: formData["Projects"] || [],
      education: formData["Education"] || [],
      certifications: formData["Certifications"] || [],
      languages: formData["Languages"] || [],
      references: formData["References"] || [],
      achievements: formData["Achievements"] || [],
      interests: formData["Interests"] || [],
      volunteerExperience: formData["Volunteer Experience"] || [],
      publications: formData["Publications"] || [],
      jobPreferences: formData["Job Preferences"]?.[0] || {},
      internships: formData["Internships"] || [],
    };

    res.render(templateKey, templateData, async (err, html) => {

      if (err) {
        console.error("EJS Render Error:", err);
        return res.status(500).json({ error: "EJS render failed", details: err.message });
      }

      // Set proper headers for WebView to render HTML
      res.set({
        "Content-Type": "text/html",
      });

      // Send the rendered HTML directly
      
      res.json({html:html});
    });

  } catch (error) {
    console.error("Create CV Error:", error);
    deletePhoto(uploadedPhotoPath);
    res.status(500).json({ message: "Failed to generate CV. Please try again later." });
  }
};

const deletePhoto = (filePath) => {
  if (filePath && fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
      console.log("✅ Photo deleted:", filePath);
    } catch (err) {
      console.error("❌ Failed to delete photo:", err.message);
    }
  }
};

