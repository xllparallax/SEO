interface AvatarProps {
  image: string | null | undefined;
  size?: number;
}

export function Avatar({ image, size = 10 }: AvatarProps) {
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
}
