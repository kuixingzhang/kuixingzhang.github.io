import type { Metadata } from "next";
import GalleryView from "../GalleryView";
import { ucla } from "../galleries";

export const metadata: Metadata = {
  title: "University of California, Los Angeles | Photo Galleries | Zhang Pathology",
};

export default function Page() {
  return <GalleryView gallery={ucla} />;
}
