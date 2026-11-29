// shadcn/ui Tabs (new-york-v4), from github.com/shadcn-ui/ui at e62c9435fff729a175f38983dee73b2cb4f6a069,
// apps/v4/registry/new-york-v4/ui/tabs.tsx. Adapted as the accordion was: the Radix import path
// (@radix-ui/react-tabs 1.1.2), the "line" variant only (no class-variance-authority), and Vertex colours. The
// sliding underline (a motion layoutId) is drawn by the page (src/sections/Teams.tsx), not here.
'use client';

import * as React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';

function Tabs({ className, orientation = 'horizontal', ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      orientation={orientation}
      className={cn('group/tabs flex gap-2 data-[orientation=horizontal]:flex-col', className)}
      {...props}
    />
  );
}

function TabsList({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant="line"
      className={cn('group/tabs-list inline-flex w-fit items-center gap-1 bg-transparent text-[var(--ink-3)]', className)}
      {...props}
    />
  );
}

function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        'relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap px-3 py-3 text-[14.5px] font-medium text-[var(--ink-3)] transition-colors hover:text-[var(--ink)] disabled:pointer-events-none disabled:opacity-50 data-[state=active]:text-[var(--ink)]',
        className
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn('flex-1 outline-none', className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
