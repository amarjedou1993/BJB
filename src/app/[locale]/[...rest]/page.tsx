import { notFound } from "next/navigation";

// Every address that reaches here is unknown and shows the 404 page, so there is nothing to
// check for instant navigation (without this, `pnpm dev` reports it could not validate it).
export const instant = false;

export default function CatchAll() {
  notFound();
}
