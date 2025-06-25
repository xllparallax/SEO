import { TimeDisplay } from "../../routes/_authenticated/(root)";

interface Props {
  title: string;
  description: string;
  bgBlur: string;
  button?: React.ReactNode;
}

export function Banner({ title, description, bgBlur, button }: Props) {
  return (
    <header className="relative flex flex-col w-full items-start mb-5 md:mt-6 gap-4 md:gap-8">
      <div
        className={`absolute -top-48 -right-28 w-72 h-72 rounded-full ${bgBlur === "blue" ? "bg-blue-200/70 dark:bg-blue-700/10" : bgBlur === "green" && "bg-blue-200/70"} blur-3xl`}
      />
      <div className="absolute top-0 -right-16 w-32 h-32 rounded-full bg-purple-200/70 dark:bg-purple-700/20 blur-3xl" />
      <TimeDisplay />
      <div className="flex items-end justify-start w-full gap-4">
        <div className="flex flex-col">
          <p className="font-semibold text-2xl md:text-3xl dark:text-white">
            {title}
          </p>
          <p className="flex items-end gap-7 font-semibold text-2xl md:text-3xl">
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              {description}
            </span>
          </p>
        </div>
        {button}
      </div>
    </header>
  );
}
