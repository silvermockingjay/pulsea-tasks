interface InfoContainerProps {
  title: string;
  info: string | number;
}

export function InfoContainer({ title, info }: InfoContainerProps) {
  return (
    <div className="flex flex-col justify-center items-start w-full p-4 font-sans bg-zinc-200 border border-transparent rounded-xl">
      <p className="text-zinc-500">{title}</p>
      <p className="text-black text-lg">{info}</p>
    </div>
  );
}
