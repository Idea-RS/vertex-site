// shadcn/ui Navigation Menu (new-york-v4), from github.com/shadcn-ui/ui at e62c9435fff729a175f38983dee73b2cb4f6a069,
// apps/v4/registry/new-york-v4/ui/navigation-menu.tsx. Adapted as the accordion was: the Radix import path
// (@radix-ui/react-navigation-menu 1.2.3), the chevron drawn inline (no lucide-react), the trigger style as a plain
// string (no class-variance-authority), Vertex colours, and the open/close motion in site.css (vx-nav-in/out, 180 ms)
// instead of tw-animate-css. The viewport sits under the whole pill bar (its nearest positioned parent), centred.
import * as React from 'react';
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';
import { cn } from '@/lib/utils';

function NavigationMenu({
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & { viewport?: boolean }) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      data-viewport={viewport}
      className={cn('group/navigation-menu flex max-w-max flex-1 items-center justify-center', className)}
      {...props}
    >
      {children}
      {viewport && <NavigationMenuViewport />}
    </NavigationMenuPrimitive.Root>
  );
}

function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn('group flex flex-1 list-none items-center justify-center gap-1', className)}
      {...props}
    />
  );
}

function NavigationMenuItem({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" className={cn('relative', className)} {...props} />;
}

const navigationMenuTriggerStyle = () => 'navlink group inline-flex items-center gap-1 data-[state=open]:bg-[rgba(20,18,16,.06)] data-[state=open]:text-[var(--ink)]';

function NavigationMenuTrigger({ className, children, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(navigationMenuTriggerStyle(), 'group', className)}
      {...props}
    >
      {children}{' '}
      <svg aria-hidden="true" width="10" height="10" viewBox="0 0 10 10" className="relative top-[1px] transition duration-300 group-data-[state=open]:rotate-180">
        <path d="M2 3.5 5 6.5 8 3.5" style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 }} />
      </svg>
    </NavigationMenuPrimitive.Trigger>
  );
}

function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn('left-0 top-0 w-full p-2 md:absolute md:w-auto', className)}
      {...props}
    />
  );
}

function NavigationMenuViewport({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
  return (
    <div className={cn('absolute inset-x-0 top-full isolate z-50 flex justify-center')}>
      <NavigationMenuPrimitive.Viewport
        data-slot="navigation-menu-viewport"
        className={cn(
          'vx-nav-viewport relative mt-2 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden border border-[var(--line)] bg-[rgba(238,234,227,0.96)] shadow-[0_24px_48px_-28px_rgba(20,18,16,0.45)] backdrop-blur-[18px] md:w-[var(--radix-navigation-menu-viewport-width)]',
          className
        )}
        {...props}
      />
    </div>
  );
}

function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return <NavigationMenuPrimitive.Link data-slot="navigation-menu-link" className={cn(className)} {...props} />;
}

function NavigationMenuIndicator({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
  return (
    <NavigationMenuPrimitive.Indicator
      data-slot="navigation-menu-indicator"
      className={cn('top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden', className)}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 bg-[var(--line)]" />
    </NavigationMenuPrimitive.Indicator>
  );
}

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  navigationMenuTriggerStyle,
};
