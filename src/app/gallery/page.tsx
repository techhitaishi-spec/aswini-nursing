import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { PageTop } from "@/components/ui";
import { photoGroups, photos } from "@/data/photos";

export const metadata: Metadata = { title: "Gallery", description: "Photos of lamp lighting, classes, community work and college life at Aswini College of Nursing, Guntur.", alternates: { canonical: "/gallery" } };

export default function GalleryPage() {
  return (
    <>
      <PageTop crumb={[{ label: "Gallery" }]} title="Gallery" text="Ceremonies, classes, community service and college life." photo="lamp/ceremony-lawn" focus="50% 82%" />
      <section className="gallery"><div className="wrap"><Gallery photos={photos.filter((p) => p.cat)} groups={photoGroups} /></div></section>
    </>
  );
}
