interface Props {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export function BannerTitle({ title, description, icon }: Props) {
  return (
    <div className="relative flex flex-col items-start justify-end h-40 w-full px-6 py-10 gap-3 bg-indigo-500 rounded-xl">
      <p className="text-3xl font-bold text-white">{title}</p>
      <span className="text-sm text-white font-semibold tracking-wide">
        {description}
      </span>
      <div className="absolute right-7 text-white opacity-40">{icon}</div>
    </div>
  );
}
