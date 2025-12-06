// src/ProfileContext.js
import React, { createContext, useContext, useEffect, useState } from "react";

const ProfileContext = createContext();

export const useProfile = () => useContext(ProfileContext);

export const ProfileProvider = ({ children }) => {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("jp_profile");
    return saved ? JSON.parse(saved) : null;
  });

  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("jp_applications");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (profile) {
      localStorage.setItem("jp_profile", JSON.stringify(profile));
    }
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("jp_applications", JSON.stringify(applications));
  }, [applications]);

  const applyToJob = (job) => {
    if (!profile) {
      alert("Please complete your profile first!");
      return;
    }

    const alreadyApplied = applications.some(
      (app) => app.jobId === job.id
    );
    if (alreadyApplied) {
      alert("You already applied to this job!");
      return;
    }

    const newApp = {
      jobId: job.id,
      jobTitle: job.title,
      company: job.company,
      location: job.location,
      appliedAt: new Date().toISOString(),
      profileSnapshot: profile,
    };

    setApplications((prev) => [...prev, newApp]);
    alert("Application submitted!");
  };

  return (
    <ProfileContext.Provider
      value={{ profile, setProfile, applications, applyToJob }}
    >
      {children}
    </ProfileContext.Provider>
  );
};