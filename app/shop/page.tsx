import { Suspense } from "react";
import Header from "@/components/Header";
import ShopPageContent from "@/components/ShopPageContent";
import Contact from "@/components/Contact";

export default function ShopPage() {
  return (
    <>
      <Header />
      <Suspense fallback={null}>
        <ShopPageContent />
      </Suspense>
      <Contact />
    </>
  );
}
