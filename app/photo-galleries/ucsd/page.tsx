import type { Metadata } from "next";
import GalleryView from "../GalleryView";
import { ucsd } from "../galleries";

export const metadata: Metadata = {
  title: "University of California, San Diego | Photo Galleries | Zhang Pathology",
};

export default function Page() {
  return <GalleryView gallery={ucsd} />;
}
