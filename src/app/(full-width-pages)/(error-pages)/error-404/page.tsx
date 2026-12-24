import type { Metadata } from "next";
import NotFound from "@/app/not-found";

export const metadata: Metadata = {
  title: "404 Error",
};

/** Preview of the page that unknown URLs show. */
export default function Error404() {
  return <NotFound />;
}
