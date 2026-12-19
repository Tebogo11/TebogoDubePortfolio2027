import HTMLHeroItem from "@/app/ui/home/HTMLHeroItem";
import ProfileSummary from "@/app/ui/home/ProfileSummary";
import PagePrompt from "@/app/ui/generic/pagePrompt";
import Link from "next/link";
import { MoveRight } from "lucide-react";
export default function Home() {
  return (
    <div className="flex h-full w-full max-w-none flex-col items-center justify-between gap-10 py-3">
      <div className="flex w-full flex-col gap-10">
        <PagePrompt
          path="C:/tebogo"
          command="cat ./index.html"
          line="Websites and mobile apps."
        />
        <div className="flex h-full w-full flex-col items-center justify-start gap-10 md:pl-5">
          <div className="w-full max-w-none">
            <HTMLHeroItem />
          </div>
          <div className="w-full max-w-none">
            <ProfileSummary />
          </div>
        </div>
      </div>
      <div className="w-full max-w-none flex justify-end items-center pb-5 pr-5">
        <Link href="/projects">
          <button className="bg-primary text-white hover:bg-primary/90 px-6 py-2 flex flex-row items-center justify-center gap-2">
            Projects
            <MoveRight />
          </button>
        </Link>
      </div>
    </div>
  );
}
