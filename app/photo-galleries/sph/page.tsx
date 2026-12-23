import type { Metadata } from "next";
import GalleryView from "../GalleryView";
import { sph } from "../galleries";

export const metadata: Metadata = {
  title: "Shandong Provincial Hospital | Photo Galleries | Zhang Pathology",
};

export default function Page() {
  return <GalleryView gallery={sph} />;
}
