import { Fragment } from "react";
import { cn } from "@/lib/utils";
import type { WorkItem } from "@/lib/work";
import ImageSlider from "./ImageSlider";

const copyClass = "p-0 text-[14px] leading-[1.45] text-accent md:text-[15px]";

const WorkCard = ({
  item,
  divided = false,
}: {
  item: WorkItem;
  divided?: boolean;
}) => {
  return (
    <article
      className={cn(
        "flex flex-col gap-5 font-consolas md:flex-row md:items-start md:gap-8",
        divided && "mt-8 border-t border-white/10 pt-8",
      )}
    >
      <ImageSlider images={item.images} />

      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <h3 className="min-w-0 p-0 text-[16px] font-bold leading-snug text-primary md:text-[18px]">
            {item.title}
          </h3>
          {item.dates ? (
            <p className="shrink-0 p-0 text-[13px] leading-none text-accent/75 md:text-[14px]">
              {item.dates}
            </p>
          ) : null}
        </div>

        {item.links.length > 0 ? (
          <p className={cn(copyClass, "mt-3")}>
            Links:{" "}
            {item.links.map((href, linkIndex) => (
              <Fragment key={href}>
                {linkIndex > 0 ? " | " : null}
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-aqua underline decoration-aqua/40 underline-offset-2 hover:decoration-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
                >
                  {href}
                </a>
              </Fragment>
            ))}
          </p>
        ) : null}

        <p className={cn(copyClass, item.links.length > 0 ? "mt-1.5" : "mt-3")}>
          Summary: {item.summary}
        </p>

        <ul className="mt-3 flex flex-col gap-2 font-consolas">
          {item.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex gap-2.5 text-[14px] leading-[1.45] text-accent md:text-[15px]"
            >
              <span
                aria-hidden="true"
                className="mt-[0.45em] size-1.5 shrink-0 bg-primary"
              />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default WorkCard;
