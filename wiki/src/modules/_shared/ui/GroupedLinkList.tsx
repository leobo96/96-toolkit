// Grouped link list: one canonical shape for every wiki index list.
//
// Renders flat items via LinkList, or grouped items each inside an IndexSection.
// Applies the wiki standard row classes (entryTitleCompact title,
// phone:w-sidebar title layout, text-text-secondary description, mono meta)
// unless a caller overrides them. Hrefs are passed fully formed by call
// sites (the basePath()/lang prefixing varies per page), so this component
// owns presentation only, not URL construction.
import type { ReactNode } from "react";
import { type Role } from "@leobo96/design-system/src/components/Typography/Typography";
import { LinkList } from "@leobo96/design-system/src/components/LinkList";
import { IndexSection } from "@leobo96/design-system/src/components/IndexSection";

export type WikiLinkItem = {
  href: string;
  label: ReactNode | string;
  description?: ReactNode | string;
  meta?: ReactNode | string;
  titlePreset?: Role;
  titleClassName?: string;
  descriptionClassName?: string;
  metaClassName?: string;
};

export type WikiLinkGroup = {
  id: string;
  title: string;
  items: WikiLinkItem[];
};

export function GroupedLinkList({
  groups,
  items,
  variant = "default",
  className,
  titlePreset,
  titleClassName = "phone:w-sidebar",
  descriptionClassName = "text-text-secondary",
  metaClassName = "font-mono text-13 text-text-secondary",
}: {
  groups?: WikiLinkGroup[];
  items?: WikiLinkItem[];
  variant?: "default" | "card" | "tight";
  className?: string;
  titlePreset?: Role;
  titleClassName?: string;
  descriptionClassName?: string;
  metaClassName?: string;
}) {
  const apply = (item: WikiLinkItem) => ({
    ...item,
    titlePreset: item.titlePreset ?? titlePreset,
    titleClassName: item.titleClassName ?? titleClassName,
    descriptionClassName: item.descriptionClassName ?? descriptionClassName,
    metaClassName: item.metaClassName ?? metaClassName,
  });
  const renderItems = (list: WikiLinkItem[]) => (
    <LinkList items={list.map(apply)} variant={variant} className={className} />
  );
  if (groups) {
    return (
      <>
        {groups.map((g) => (
          <IndexSection key={g.id} id={g.id} title={g.title}>
            {renderItems(g.items)}
          </IndexSection>
        ))}
      </>
    );
  }
  return renderItems(items ?? []);
}
