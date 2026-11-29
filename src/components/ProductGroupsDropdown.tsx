import { useState } from "react";
import { CheckCheck, ChevronDown, ListFilter, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ProductGroupsDropdownProps {
  options: readonly string[];
  selected: string[];
  onChange: (selected: string[]) => void;
}

export function ProductGroupsDropdown({ options, selected, onChange }: ProductGroupsDropdownProps) {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="h-10 w-full justify-between gap-3 bg-card sm:w-80 data-[state=open]:border-primary/50 data-[state=open]:bg-accent/50"
        >
          <span className="flex min-w-0 items-center gap-2">
            <ListFilter className="text-primary" />
            <span className="truncate">Grupos de produto</span>
          </span>
          <span className="flex shrink-0 items-center gap-2">
            <span className="text-xs tabular-nums text-muted-foreground">{selected.length}/{options.length}</span>
            <ChevronDown className={`motion-safe:transition-transform motion-safe:duration-200 ${open ? "rotate-180" : ""}`} />
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={8}
        className="w-[min(24rem,calc(100vw-2rem))] overflow-hidden rounded-lg p-0 shadow-lg data-[state=open]:duration-250 data-[state=closed]:duration-200 motion-reduce:animate-none!"
      >
        <div className="flex items-center justify-between gap-3 px-4 pt-3 pb-2">
          <DropdownMenuLabel className="p-0 text-xs">Grupos de produto</DropdownMenuLabel>
          <span role="status" className="text-xs tabular-nums text-muted-foreground">{selected.length} selecionados</span>
        </div>
        <div className="flex gap-2 px-3 pb-3">
          <Button type="button" variant="ghost" size="sm" className="flex-1 text-primary" disabled={selected.length === options.length} onClick={() => onChange([...options])}>
            <CheckCheck /> Marcar todos
          </Button>
          <Button type="button" variant="ghost" size="sm" className="flex-1 text-muted-foreground" disabled={selected.length === 0} onClick={() => onChange([])}>
            <X /> Desmarcar todos
          </Button>
        </div>
        <DropdownMenuSeparator className="m-0" />
        <div className="max-h-[min(20rem,45dvh)] overflow-y-auto overscroll-contain p-2">
          {options.map((option) => (
            <DropdownMenuCheckboxItem
              key={option}
              checked={selected.includes(option)}
              onSelect={(event) => event.preventDefault()}
              onCheckedChange={(checked) => onChange(checked ? [...selected, option] : selected.filter((item) => item !== option))}
              className="min-h-9 cursor-pointer rounded-md py-2 pr-3 pl-9 text-xs leading-relaxed data-[state=checked]:bg-accent/60 data-[state=checked]:text-accent-foreground [&>span]:size-4 [&>span]:rounded-[3px] [&>span]:border [&>span]:border-input data-[state=checked]:[&>span]:border-primary data-[state=checked]:[&>span]:bg-primary data-[state=checked]:[&>span]:text-primary-foreground motion-safe:[&>span]:transition-colors"
            >
              {option}
            </DropdownMenuCheckboxItem>
          ))}
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}