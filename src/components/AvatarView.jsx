import React from "react";

export default function AvatarView({ avatar, alt = "Avatar", className = "", fallback = "🎨" }) {
  const value = avatar || fallback;
  const isImage = typeof value === "string" && (value.startsWith("/") || value.startsWith("data:image"));

  if (isImage) {
    return (
      <span className={`avatar-view-v2053 ${className}`}>
        <img src={value} alt={alt} draggable="false" />
      </span>
    );
  }

  return <span className={`avatar-view-v2053 ${className}`}>{value}</span>;
}
