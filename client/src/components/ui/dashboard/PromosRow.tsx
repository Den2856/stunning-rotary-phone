import { useEffect, useState } from "react";
import axios from "axios";
import PromoCombinedCard from "./PromoCombinedCard";
import PromoBannerCard from "./PromoBannerCard";

export type Promo = {
  _id: string;
  key: string;
  type: "text" | "brand" | "banner";
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string;
  order: number;
};

export default function PromosRow() {
  const [items, setItems] = useState<Promo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await axios.get<Promo[]>("/api/dashboard/promos");
        if (mounted) setItems(data);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="mt-4 px-3 grid grid-cols-1 gap-4 xl:grid-cols-2 xl:auto-rows-[minmax(240px,auto)] items-stretch">
        <div className="h-[240px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />
        <div className="h-[240px] rounded-2xl border border-outline-default/20 bg-white/5 animate-pulse" />
      </div>
    );
  }

  const text  = items.find((i) => i.type === "text");
  const brand = items.find((i) => i.type === "brand");
  const banner = items.find((i) => i.type === "banner");

  return (
    <div className="mt-4 px-3 grid grid-cols-1 gap-4 xl:grid-cols-2 xl:auto-rows-[minmax(240px,auto)] items-stretch">
      <PromoCombinedCard text={text} brand={brand} />
      {banner && <PromoBannerCard item={banner} />}
    </div>
  );
}
