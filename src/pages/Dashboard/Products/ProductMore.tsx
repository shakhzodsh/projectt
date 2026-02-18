import { useParams } from "react-router-dom";
import { useState } from "react";
import { Star, SquarePen } from "lucide-react";
import type { ProductType } from "@/types";

const ProductMore = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductType>();

  return (
    <div className="min-h-screen bg-[#070A1A] text-white">
      <div className="sticky top-0 z-20 border-b border-white/10 bg-linear-to-r from-[#0B123B] via-[#0A0F20] to-[#040E2C]">
        <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <div className="text-lg font-semibold tracking-tight line-clamp-1">
            <div className="flex items-center gap-3">
              <button className="bg-linear-to-r from-rose-500 to-violet-500 type=button">
                <Trash2 />
              </button>
              <button type="button" className="flex items-center gap-4">
                <SquarePen />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 overflow-hidden">
              <div className="relative aspect-[4/3] bg-white/5">
                <img
                  src={product?.image}
                  alt={product?.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />

                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-black/40 px-3 py-1 text-xs ring-1 ring-white/10">
                      ID: {product?.id}
                    </span>
                    <span className="rounded-full bg-black/40 px-3 py-1 text-xs ring-1 ring-white/10">
                      ${product?.price}
                    </span>
                    <span className="rounded-full bg-violet-500/20 px-3 py-1 text-xs ring-1 ring-violet-400/25">
                      {product?.category?.name}
                    </span>
                  </div>
                </div>
              </div>

              {/* description card */}
              <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="mt-1 text-xl font-semibold leading-snug">
                      {product?.title}
                    </h2>
                  </div>
                  <span className="rounded-2xl bg-slate-950/40 px-3 py-2 text-xs ring-1 ring-white/10">
                    Product slug
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  {product?.description}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-5 space-y-6">
            {/* quick stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-slate-950/40 ring-1 ring-white/10 p-5">
                <p className="text-[11px] uppercase tracking-wider text-white/50">
                  Price
                </p>
                <p className="mt-2 text-2xl font-semibold">${product?.price}</p>
                <p className="mt-1 text-xs text-white/50">Current listing</p>
              </div>

              <div className="rounded-3xl bg-violet-500/10 ring-1 ring-violet-400/20 p-5">
                <p className="text-[11px] uppercase tracking-wider text-violet-300/75">
                  Category
                </p>
                <p className="mt-2 text-lg font-semibold">
                  {product?.category?.name}
                </p>
                <p className="mt-1 text-xs text-violet-300/75">
                  {product?.category?.slug}
                </p>
              </div>
            </div>

            {/* category card */}
            <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 overflow-hidden">
              <div className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/60">Category details</p>
                  <p className="mt-1 font-semibold">
                    {product?.category?.name}
                  </p>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs ring-1 ring-white/10">
                  ID: {product?.category?.id}
                </span>
              </div>

              <div className="px-5 pb-5">
                <div className="aspect-video rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/10">
                  <img
                    src={
                      product?.category?.image || "https://placehold.co/600x400"
                    }
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* meta */}
            <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-6">
              <h3 className="text-sm font-semibold">Meta</h3>

              <div className="mt-4 grid gap-3">
                <div className="rounded-2xl bg-slate-950/40 p-4 ring-1 ring-white/10">
                  <p className="text-[11px] uppercase tracking-wider text-white/50">
                    Created
                  </p>
                  <p className="mt-1 text-sm text-white/85">
                    {product?.creationAt}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-950/40 p-4 ring-1 ring-white/10">
                  <p className="text-[11px] uppercase tracking-wider text-white/50">
                    Updated
                  </p>
                  <p className="mt-1 text-sm text-white/85">
                    {product?.updatedAt}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductMore;
