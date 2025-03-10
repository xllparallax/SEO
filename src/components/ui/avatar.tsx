import React from "react";

interface AvatarProps {
  image: string | null | undefined;
  size?: number;
}

const Avatar: React.FC<AvatarProps> = ({ image, size = 10 }) => {
  // const getInitials = (fullName: string) => {
  //   const words = fullName.split(" ");
  //   return words
  //     .map((w) => w[0].toUpperCase())
  //     .join("")
  //     .slice(0, 2);
  // };

  return (
    <>
      {image && (
        <div
          className={`w-${size} h-${size} bg-gradient-to-r  flex items-center justify-center text-white font-bold text-sm `}
        >
          <img src={image} alt="" className="w-full h-full rounded-full " />
        </div>
      )}
    </>
  );
};

export default Avatar;
