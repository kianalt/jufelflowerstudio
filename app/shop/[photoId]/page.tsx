import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Contact from "@/components/Contact";
import ShopPageDetail from "@/components/ShopPageDetail";
import { photosById } from "@/lib/photos";

export default async function PhotoDetailPage({
  params,
}: {
  params: Promise<{ photoId: string }>;
}) {
  const { photoId } = await params;
  const photo = photosById[photoId];
  if (!photo) notFound();

  return (
    <>
      <Header />
      <ShopPageDetail photo={photo} />
      <Contact />
    </>
  );
}
