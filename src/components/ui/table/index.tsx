import type { ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

function Table({ className, ...props }: ComponentPropsWithRef<"table">) {
  return <table className={cn("min-w-full", className)} {...props} />;
}

function TableHeader(props: ComponentPropsWithRef<"thead">) {
  return <thead {...props} />;
}

function TableBody(props: ComponentPropsWithRef<"tbody">) {
  return <tbody {...props} />;
}

function TableRow(props: ComponentPropsWithRef<"tr">) {
  return <tr {...props} />;
}

interface TableCellProps extends ComponentPropsWithRef<"td"> {
  /** Render a column header (<th>) instead of a data cell (<td>). */
  isHeader?: boolean;
}

function TableCell({ isHeader = false, ...props }: TableCellProps) {
  return isHeader ? <th scope="col" {...props} /> : <td {...props} />;
}

export { Table, TableHeader, TableBody, TableRow, TableCell };
