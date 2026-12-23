import type { Metadata } from "next";
import GalleryView from "../GalleryView";
import { shandong } from "../galleries";

export const metadata: Metadata = {
  title: "Shandong Medical University | Photo Galleries | Zhang Pathology",
};

export default function Page() {
  return <GalleryView gallery={shandong} />;
}
