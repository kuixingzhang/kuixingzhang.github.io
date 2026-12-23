import type { Metadata } from "next";
import GalleryView from "../GalleryView";
import { sjtu } from "../galleries";

export const metadata: Metadata = {
  title: "Shanghai Jiaotong University | Photo Galleries | Zhang Pathology",
};

export default function Page() {
  return <GalleryView gallery={sjtu} />;
}
