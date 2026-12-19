"use client";

import { useMemo, useState, type KeyboardEvent } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import PagePrompt from "@/app/ui/generic/pagePrompt";
import { skillGroups, skills, type SkillGroup } from "@/lib/skills";
import { cn } from "@/lib/utils";

const lineById = new Map(
  skills.map((skill, index) => [skill.id, String(index + 1).padStart(2, "0")]),
);

const filters: { id: SkillGroup | "all"; label: string }[] = [
  { id: "all", label: "all" },
  ...skillGroups.map((group) => ({ id: group.id, label: group.label })),
];

const SkillTerminal = () => {
  const [filter, setFilter] = useState<SkillGroup | "all">("all");
  const [activeId, setActiveId] = useState(skills[0]?.id ?? "");

  const visible = useMemo(
    () => skills.filter((skill) => filter === "all" || skill.group === filter),
    [filter],
  );

  const active = visible.find((skill) => skill.id === activeId) ?? visible[0];

  const siblings = active
    ? skills.filter(
        (skill) => skill.group === active.group && skill.id !== active.id,
      )
    : [];

  function onListKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (!active) return;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    event.preventDefault();
    const index = visible.findIndex((skill) => skill.id === active.id);
    const next = visible[index + (event.key === "ArrowDown" ? 1 : -1)] ?? null;
    if (!next) return;

    setActiveId(next.id);
    document.getElementById(`skill-${next.id}`)?.focus();
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-hidden">
        <PagePrompt
          path="C:/tebogo/skills"
          command="cat ./stack"
          line="Hover a line to read it."
        />

        <div
          className="flex flex-wrap gap-2"
          role="toolbar"
          aria-label="Filter skills"
        >
          {filters.map((item) => {
            const on = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(item.id)}
                className={cn(
                  "border px-3 py-1 text-[13px] font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua",
                  on
                    ? "border-aqua bg-aqua text-secondary"
                    : "border-accent/25 bg-transparent text-accent hover:border-aqua",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-4 overflow-hidden md:grid md:grid-cols-[minmax(0,1.45fr)_minmax(16rem,0.8fr)] md:grid-rows-[minmax(0,1fr)] md:items-stretch">
          <div
            className="order-2 min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-y-contain bg-secondary md:order-1 md:h-full"
            role="group"
            aria-label="Skill files"
            onKeyDown={onListKeyDown}
          >
            <AnimatePresence initial={false}>
              {skillGroups.flatMap((group) => {
                const items = visible.filter(
                  (skill) => skill.group === group.id,
                );
                if (items.length === 0) return [];

                return [
                  <motion.p
                    key={`${group.id}-label`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="max-w-none px-3 pt-3 text-[13px] text-primary"
                  >
                    {group.label}/
                  </motion.p>,
                  ...items.map((skill) => {
                    const isActive = active?.id === skill.id;

                    return (
                      <motion.button
                        id={`skill-${skill.id}`}
                        key={skill.id}
                        type="button"
                        aria-controls="skill-output"
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.22 }}
                        onMouseEnter={() => setActiveId(skill.id)}
                        onFocus={() => setActiveId(skill.id)}
                        className={cn(
                          "relative flex w-full items-baseline gap-3 px-3 py-2 text-left text-[15px] font-normal text-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-aqua",
                          isActive && "bg-white/5 text-aqua",
                        )}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="skill-caret"
                            aria-hidden
                            className="absolute bottom-0 left-0 top-0 w-[2px] bg-aqua"
                            transition={{
                              type: "spring",
                              stiffness: 520,
                              damping: 38,
                            }}
                          />
                        ) : null}
                        <span className="w-6 shrink-0 text-[13px] text-accent/40">
                          {lineById.get(skill.id)}
                        </span>
                        <span className="min-w-0 flex-1 text-inherit">
                          {skill.name}
                        </span>
                      </motion.button>
                    );
                  }),
                ];
              })}
            </AnimatePresence>
          </div>

          <div
            id="skill-output"
            className="order-1 flex max-h-[42%] min-h-0 min-w-0 shrink-0 flex-col gap-3 overflow-y-auto bg-secondary p-4 md:order-2 md:h-full md:max-h-none"
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              {active ? (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.18 }}
                  className="flex flex-col gap-3"
                >
                  <p className="max-w-none text-[13px] text-aqua">
                    {">"} node ./skills/{active.id}
                  </p>
                  <motion.p
                    className="max-w-none text-[15px] text-accent"
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={{ clipPath: "inset(0 0% 0 0)" }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                  >
                    {active.note}
                    <motion.span
                      aria-hidden
                      className="ml-1 inline-block h-[0.9em] w-[0.55ch] bg-aqua align-[-1px]"
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{
                        duration: 1.05,
                        repeat: Infinity,
                        times: [0, 0.5, 1],
                      }}
                    />
                  </motion.p>
                  {siblings.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      <p className="max-w-none text-[13px] text-accent/50">
                        same folder
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {siblings.map((skill) => (
                          <button
                            key={skill.id}
                            type="button"
                            onClick={() => setActiveId(skill.id)}
                            className="border border-accent/20 px-2 py-1 text-[13px] font-normal text-accent hover:border-aqua hover:text-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aqua"
                          >
                            {skill.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </motion.div>
              ) : (
                <p className="text-accent/60">No files in this folder.</p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
};

export default SkillTerminal;
