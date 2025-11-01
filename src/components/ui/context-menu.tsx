// components/ContextMenuTAMV.tsx
import * as React from "react";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import { playSound } from "@/lib/sound"; // Helper para sonidos
import { useRipple } from "@/lib/ripple"; // Ripple effect hook

import { cn } from "@/lib/utils";

// === ROOT and GROUPS ===
export const ContextMenu = ContextMenuPrimitive.Root;
export const ContextMenuTrigger = ContextMenuPrimitive.Trigger;
export const ContextMenuGroup = ContextMenuPrimitive.Group;
export const ContextMenuPortal = ContextMenuPrimitive.Portal;
export const ContextMenuSub = ContextMenuPrimitive.Sub;
export const ContextMenuRadioGroup = ContextMenuPrimitive.RadioGroup;

/** === SUB TRIGGER === */
export const ContextMenuSubTrigger = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubTrigger>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubTrigger> & {
    icon?: React.ReactNode;
    inset?: boolean;
    onSelectSound?: string;
  }
>(({ className, inset, icon, children, onSelectSound, ...props }, ref) => {
  const { ref: rippleRef, createRipple } = useRipple();
  return (
    <ContextMenuPrimitive.SubTrigger
      ref={(el) => { (ref as any).current = el; rippleRef.current = el; }}
      className={cn(
        "flex cursor-pointer select-none items-center rounded-lg px-3 py-2 text-base font-medium transition-colors duration-200 overflow-hidden",
        "data-[state=open]:bg-cyan-800/15 data-[state=open]:text-cyan-300 hover:bg-cyan-700/10 hover:text-cyan-300",
        inset && "pl-10", className
      )}
      onMouseDown={e => { createRipple(e); playSound(onSelectSound || "click"); }}
      {...props}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
      <span className="ml-auto opacity-50">{/* Add Chevron if desired */}</span>
    </ContextMenuPrimitive.SubTrigger>
  );
});
ContextMenuSubTrigger.displayName = "ContextMenuSubTrigger";

/** === SUB CONTENT === */
export const ContextMenuSubContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.SubContent>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubContent>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.SubContent
    ref={ref}
    className={cn(
      "z-[100] min-w-[10rem] glass-effect backdrop-blur-lg border border-cyan-300/20 rounded-xl shadow-xl py-2 px-1",
      "bg-gradient-to-br from-background/90 via-black/80 to-cyan-600/10 text-cyan-50",
      className
    )}
    {...props}
  />
));
ContextMenuSubContent.displayName = "ContextMenuSubContent";

/** === CONTENT === */
export const ContextMenuContent = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Content>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Portal>
    <ContextMenuPrimitive.Content
      ref={ref}
      className={cn(
        "z-[99] min-w-[12rem] glass-effect backdrop-blur-xl border border-cyan-400/20 rounded-2xl shadow-2xl py-3 px-2",
        "bg-gradient-to-b from-background via-cyan-300/10 to-black/60 text-cyan-100",
        "animate-dropdown-fade",
        className
      )}
      {...props}
    />
  </ContextMenuPrimitive.Portal>
));
ContextMenuContent.displayName = "ContextMenuContent";

/** === ITEM === */
export const ContextMenuItem = React.forwardRef<
  HTMLDivElement,
  {
    icon?: React.ReactNode;
    danger?: boolean;
    shortcut?: React.ReactNode;
    preview?: React.ReactNode;
    onSelectSound?: string;
  } & React.ComponentPropsWithoutRef<"div">
>(
  ({ className, icon, children, danger, shortcut, preview, onSelectSound = 'click', ...props }, ref) => {
    const { ref: rippleRef, createRipple } = useRipple();
    return (
      <div
        ref={(el) => { (ref as any).current = el; rippleRef.current = el; }}
        className={cn(
          "relative flex items-center rounded-lg px-3 py-2 text-base font-medium cursor-pointer select-none transition-colors duration-200 overflow-hidden",
          "focus:bg-cyan-900/30 hover:bg-cyan-800/20 outline-none focus:ring-2 focus:ring-cyan-400",
          danger && "text-red-500 focus:text-white focus:bg-red-800/40",
          className
        )}
        tabIndex={0}
        onMouseDown={e => { createRipple(e); playSound(onSelectSound); }}
        {...props}
      >
        {icon && <span className="mr-2">{icon}</span>}
        <span>{children}</span>
        {shortcut && <ContextMenuShortcut>{shortcut}</ContextMenuShortcut>}
        {preview && (
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10">
            {preview}
          </div>
        )}
      </div>
    );
  }
);
ContextMenuItem.displayName = "ContextMenuItem";

/** === CHECKBOX ITEM === */
export const ContextMenuCheckboxItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem> & { icon?: React.ReactNode; onSelectSound?: string }
>(({ className, children, checked, icon, onSelectSound = "notify", ...props }, ref) => {
  const { ref: rippleRef, createRipple } = useRipple();
  return (
    <ContextMenuPrimitive.CheckboxItem
      ref={(el) => { (ref as any).current = el; rippleRef.current = el; }}
      className={cn(
        "relative flex items-center rounded-lg py-2 pl-10 pr-3 text-base font-medium outline-none transition-colors duration-150 overflow-hidden",
        "focus:bg-cyan-900/15 focus:text-cyan-300 hover:bg-cyan-700/15 hover:text-cyan-100 disabled:opacity-50",
        className
      )}
      checked={checked}
      onMouseDown={e => { createRipple(e); playSound(onSelectSound); }}
      {...props}
    >
      <span className="absolute left-3 flex h-4 w-4 items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          {icon || <div className="w-3.5 h-3.5 bg-cyan-400 rounded-full" />}
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      <span>{children}</span>
    </ContextMenuPrimitive.CheckboxItem>
  );
});
ContextMenuCheckboxItem.displayName = "ContextMenuCheckboxItem";

/** === RADIO ITEM === */
export const ContextMenuRadioItem = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem> & { icon?: React.ReactNode; onSelectSound?: string }
>(({ className, children, icon, onSelectSound = "notify", ...props }, ref) => {
  const { ref: rippleRef, createRipple } = useRipple();
  return (
    <ContextMenuPrimitive.RadioItem
      ref={(el) => { (ref as any).current = el; rippleRef.current = el; }}
      className={cn(
        "relative flex items-center rounded-lg py-2 pl-10 pr-3 text-base font-medium outline-none transition-colors duration-150 overflow-hidden",
        "focus:bg-cyan-700/15 focus:text-cyan-300 hover:bg-cyan-700/15 hover:text-cyan-100 disabled:opacity-50",
        className
      )}
      onMouseDown={e => { createRipple(e); playSound(onSelectSound); }}
      {...props}
    >
      <span className="absolute left-3 flex h-4 w-4 items-center justify-center">
        <ContextMenuPrimitive.ItemIndicator>
          {icon || <div className="w-2 h-2 bg-cyan-400 rounded-full" />}
        </ContextMenuPrimitive.ItemIndicator>
      </span>
      <span>{children}</span>
    </ContextMenuPrimitive.RadioItem>
  );
});
ContextMenuRadioItem.displayName = "ContextMenuRadioItem";

export const ContextMenuLabel = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Label> & { inset?: boolean }
>(({ className, inset, ...props }, ref) => (
  <ContextMenuPrimitive.Label
    ref={ref}
    className={cn("px-3 py-2 text-xs font-bold text-cyan-300 tracking-widest uppercase", inset && "pl-10", className)}
    {...props}
  />
));
ContextMenuLabel.displayName = "ContextMenuLabel";

export const ContextMenuSeparator = React.forwardRef<
  React.ElementRef<typeof ContextMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Separator ref={ref} className={cn("my-2 h-px bg-cyan-200/15", className)} {...props} />
));
ContextMenuSeparator.displayName = "ContextMenuSeparator";

export const ContextMenuShortcut = ({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) =>
  <span className={cn("ml-auto pl-4 text-xs tracking-[0.2em] text-cyan-400 opacity-80", className)} {...props} />;

export {
  // Exports for custom usage
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuCheckboxItem,
  ContextMenuRadioItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuGroup,
  ContextMenuPortal,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuRadioGroup,
};

/** CSS para ripple effect (en tailwind.config, global.css o module.css)
.tamv-ripple {
  position: absolute;
  border-radius: 100%;
  background: rgba(40,230,250,0.18);
  pointer-events: none;
  animation: tamv-ripple-animate 0.6s linear;
  z-index: 2;
}
@keyframes tamv-ripple-animate {
  0% { transform: scale(0); opacity: 0.5; }
  100% { transform: scale(2.5); opacity: 0; }
}
*/
