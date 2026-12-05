"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { Skeleton } from "./ui/skeleton";

type LoadingImageProps = Pick<
  ImageProps,
  "alt" | "sizes" | "className" | "loading" | "preload"
> & { src?: string | null };

function PhotoPlaceholder({ failed = false }: { failed?: boolean }) {
  return (
    <div className="absolute inset-0 grid place-items-center bg-slate-100 p-3 text-center text-sm font-medium text-slate-600">
      {failed ? "Foto gagal dimuat" : "Foto belum tersedia"}
    </div>
  );
}

function Photo({ src, ...props }: LoadingImageProps & { src: string }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">(
    "loading",
  );

  if (status === "failed") return <PhotoPlaceholder failed />;

  return (
    <>
      {status === "loading" && (
        <Skeleton aria-hidden="true" className="absolute inset-0" />
      )}
      <Image
        {...props}
        src={src}
        fill
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("failed")}
      />
    </>
  );
}

export function LoadingImage({ src, ...props }: LoadingImageProps) {
  const url = src?.trim();

  return url ? <Photo key={url} src={url} {...props} /> : <PhotoPlaceholder />;
}
