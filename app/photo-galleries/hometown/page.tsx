import type { Metadata } from "next";
import GalleryView from "../GalleryView";
import { hometown } from "../galleries";

export const metadata: Metadata = {
  title: "Hometown | Photo Galleries | Zhang Pathology",
};

export default function Page() {
  return <GalleryView gallery={hometown} />;
}
