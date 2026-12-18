import { useRef, useState, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { CollapsibleSection } from '@/src/components/CollapsibleSection';
import { useOutsideCollapse } from '@/src/lib/useOutsideCollapse';

export type SingleOpenAccordionItem = {
  id: string;
  title: string;
  summary?: string;
  icon?: LucideIcon;
  flaticon?: string;
  rightHint?: string;
  className?: string;
  contentClassName?: string;
  hidden?: boolean;
  content: ReactNode | (() => ReactNode);
};

export type SingleOpenAccordionGroupProps = {
  items: ReadonlyArray<SingleOpenAccordionItem>;
  openId?: string | null;
  defaultOpenId?: string | null;
  onOpenChange?: (nextId: string | null) => void;
  closeOnOutsideClick?: boolean;
  className?: string;
};

export function SingleOpenAccordionGroup({
  items,
  openId,
  defaultOpenId = null,
  onOpenChange,
  closeOnOutsideClick = true,
  className = 'space-y-3',
}: SingleOpenAccordionGroupProps) {
  const groupRef = useRef<HTMLDivElement>(null);
  const [internalOpenId, setInternalOpenId] = useState<string | null>(defaultOpenId);
  const isControlled = openId !== undefined;
  const activeId = isControlled ? openId : internalOpenId;

  const setActiveId = (nextId: string | null) => {
    if (!isControlled) {
      setInternalOpenId(nextId);
    }
    onOpenChange?.(nextId);
  };

  useOutsideCollapse(
    groupRef,
    closeOnOutsideClick && activeId !== null,
    () => setActiveId(null),
  );

  const handleToggle = (id: string) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <div ref={groupRef} className={className}>
      {items
        .filter((item) => !item.hidden)
        .map((item) => {
          const isOpen = activeId === item.id;
          return (
            <CollapsibleSection
              key={item.id}
              title={item.title}
              summary={item.summary}
              icon={item.icon}
              flaticon={item.flaticon}
              open={isOpen}
              onToggle={() => handleToggle(item.id)}
              rightHint={item.rightHint ?? (isOpen ? 'Hide' : 'Open')}
              className={item.className}
              contentClassName={item.contentClassName}
            >
              {item.content}
            </CollapsibleSection>
          );
        })}
    </div>
  );
}
