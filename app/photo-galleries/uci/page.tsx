import type { Metadata } from "next";
import GalleryView from "../GalleryView";
import { uci } from "../galleries";

export const metadata: Metadata = {
  title: "University of California, Irvine | Photo Galleries | Zhang Pathology",
};

export default function Page() {
  return <GalleryView gallery={uci} />;
}
