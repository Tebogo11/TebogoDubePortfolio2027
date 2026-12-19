type PagePromptProps = {
  path: string;
  command: string;
  line: string;
};

const PagePrompt = ({ path, command, line }: PagePromptProps) => {
  return (
    <header className="flex flex-col gap-2">
      <h1 className="p-0 text-[15px] font-normal text-aqua md:text-[17px]">
        {path}${" "}
        <span className="text-primary">{command}</span>
      </h1>
      <p className="max-w-none text-[15px] text-accent md:text-[17px]">{line}</p>
    </header>
  );
};

export default PagePrompt;
