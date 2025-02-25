import React from "react";

interface AvatarProps {
  name?: string;
  size?: number;
}

const Avatar: React.FC<AvatarProps> = ({ name = "Usuario", size = 8 }) => {
  const getInitials = (fullName: string) => {
    const words = fullName.split(" ");
    return words
      .map((w) => w[0].toUpperCase())
      .join("")
      .slice(0, 2);
  };

  return (
    <div
      className={`w-${size} h-${size} rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm`}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
