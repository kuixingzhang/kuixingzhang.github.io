import type { Metadata } from "next";
import GalleryView from "../GalleryView";
import { postTraining } from "../galleries";

export const metadata: Metadata = {
  title: "Post-training | Photo Galleries | Zhang Pathology",
};

export default function Page() {
  return <GalleryView gallery={postTraining} />;
}
