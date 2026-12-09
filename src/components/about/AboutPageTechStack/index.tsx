import {
  HiCodeBracket,
  HiEllipsisHorizontal,
  HiPaintBrush,
} from "react-icons/hi2";
import {
  TbBrandGit,
  TbBrandReact,
  TbBrandStorybook,
  TbBrandTailwind,
  TbBrandTypescript,
  TbTestPipe,
} from "react-icons/tb";

import type { AboutTechItem } from "@/data/about-page";
import { cn } from "@/lib/utils";

const ICONS: Record<
  string,
  React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>
> = {
  "react-next": TbBrandReact,
  typescript: TbBrandTypescript,
  "ui-ux": HiPaintBrush,
  tailwind: TbBrandTailwind,
  storybook: TbBrandStorybook,
  testing: TbTestPipe,
  git: TbBrandGit,
  more: HiEllipsisHorizontal,
};

function TechIcon({ id }: { id: string }) {
  const Icon = ICONS[id] ?? HiCodeBracket;

  return <Icon className="size-4" aria-hidden />;
}

export function AboutPageTechStack({
  items,
  className,
}: {
  items: AboutTechItem[];
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "flex h-full flex-col justify-center gap-5 border-t border-beige pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-petrol-blue">
            <TechIcon id={item.id} />
          </span>
          <span className="text-sm font-medium text-black">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
