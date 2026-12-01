import React from "react";

const resumeId = "1XUhsNVgy5san4k8XyCzLKPVwpuGm7Zkv";
const previewUrl = `https://drive.google.com/file/d/${resumeId}/view?usp=sharing`;

export default function ResumeLink({ children, onClick, ...props }) {
  const openAndDownload = () => {
    if (onClick) onClick();
    const link = document.createElement("a");
    link.href = `${process.env.PUBLIC_URL}/resume.pdf`;
    link.download = "Deepak_Pandey_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return <a {...props} href={previewUrl} target="_blank" rel="noopener noreferrer" onClick={openAndDownload}>{children}</a>;
}
