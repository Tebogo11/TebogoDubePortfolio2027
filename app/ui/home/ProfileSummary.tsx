import Highlight from "../generic/Highlights";

const ProfileSummary = () => {
  return (
    <div className="w-full">
      <h2 className="text-aqua text-[15px] md:text-[17px]">
        C:/tebogo/who-am-i$ <span className="text-primary">node app.js</span>
      </h2>
      <p className="text-accent text-[15px] md:text-[17px] mb-4 w-full max-w-none tracking-[-0.05em]">
        Hello, I’m a <Highlight>Full Stack Developer</Highlight> with four years
        of experience. I’ve spent that time developing my{" "}
        <Highlight>JavaScript</Highlight> skills, using frameworks like{" "}
        <Highlight>React</Highlight> and <Highlight>React Native</Highlight> to
        build interfaces for the <Highlight>web</Highlight> and{" "}
        <Highlight>mobile</Highlight>. As my projects have evolved, I’ve
        introduced tools like <Highlight>React Query</Highlight>,{" "}
        <Highlight>Zustand</Highlight> and <Highlight>pnpm</Highlight> into my
        workflow. More recently, I’ve expanded my web development toolkit by
        working with <Highlight>Next.js</Highlight> on several projects.
      </p>

      <p className="text-accent text-[15px] md:text-[17px] w-full max-w-none tracking-[-0.05em]">
        Beyond web and mobile apps, I’ve also built{" "}
        <Highlight>browser extensions</Highlight>,{" "}
        <Highlight>Microsoft Office add-ins</Highlight> and a{" "}
        <Highlight>developer tools library</Highlight>.
      </p>
    </div>
  );
};

export default ProfileSummary;
