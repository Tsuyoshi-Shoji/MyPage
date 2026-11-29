"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type WorkImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export function WorkImage({ src, alt, width, height }: WorkImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <a
        className="selected-work__image-link"
        href={src}
        aria-label={`${alt}を拡大表示`}
        onClick={(event) => {
          if (!dialogRef.current || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          setOpen(true);
          dialogRef.current.showModal();
        }}
      >
        <Image
          className="selected-work__image"
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 759px) 88vw, (max-width: 1100px) 52vw, 25vw"
        />
      </a>
      <dialog
        className="work-image-dialog"
        ref={dialogRef}
        aria-label={`${alt}の拡大表示`}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button className="work-image-dialog__close" type="button" onClick={() => dialogRef.current?.close()}>
          閉じる <span aria-hidden="true">×</span>
        </button>
        {open && (
          <Image
            className="work-image-dialog__image"
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes="100vw"
            loading="eager"
          />
        )}
      </dialog>
    </>
  );
}
