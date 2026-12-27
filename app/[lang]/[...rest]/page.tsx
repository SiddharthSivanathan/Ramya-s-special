import { notFound } from "next/navigation";
/** Sends unknown addresses to the branded 404. */
export default function Missing() { notFound(); }
