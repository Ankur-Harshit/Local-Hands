import electrician from "/images/electrician.jpg";
import plumber from "/images/plumber.jpg";
import driver from "/images/driver.jpg";
import painter from "/images/painter.jpg";
import cook from "/images/cook.jpg";
import cleaner from "/images/cleaner.jpg";
import maid from "/images/maid.jpg";
import defaultJob from "/images/logo1.jpg";

const jobImages = {
  electrician,
  plumber,
  driver,
  painter,
  cook,
  cleaner,
  maid,
};

export const getJobImage = (jobTitle = "") => {
  const lowerTitle = jobTitle.toLowerCase();
  for (const key in jobImages) {
    if (lowerTitle.includes(key)) {
      return jobImages[key];
    }
  }
  return defaultJob;
};
