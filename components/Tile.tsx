import Image from "next/image";

import React, { useState, useMemo } from "react";
import { GridItem, TILE_SIZE } from "../types";
import { getAspectRatio, getDeterministicTitle } from "../lib/imageService";
import FloatingElement from "./FloatingElement";

interface TileProps {
  item: GridItem;
  style: React.CSSProperties;
  key?: React.Key;
}

export default function Tile({ item, style }: TileProps) {
  const { visuals } = item;

  const { placeholderUrl, dimensions } = useMemo(() => {
    const ratio = getAspectRatio(item.gridX, item.gridY);

    let dimString = "12 x 12";
    switch (ratio) {
      case "3:4":
        dimString = "12 x 16";
        break;
      case "4:3":
        dimString = "16 x 12";
        break;
      case "16:9":
        dimString = "16 x 9";
        break;
      case "9:16":
        dimString = "9 x 16";
        break;
      default:
        dimString = "12 x 12";
    }

    const totalImages = 20;
    const imageIndex =
      (Math.abs(item.gridX * 7 + item.gridY * 13) % totalImages) + 1;

    return {
      placeholderUrl: `/images/${imageIndex}.jpg`,
      dimensions: dimString,
    };
  }, [item.gridX, item.gridY]);

  const [imageSrc] = useState<string>(placeholderUrl);
  const [title] = useState<string>(() =>
    getDeterministicTitle(item.gridX, item.gridY)
  );

  const handleRemix = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("Image is deterministic based on coordinates.");
  };

  return (
    <div
      style={{
        ...style,
        width: `${TILE_SIZE}px`,
        height: `${TILE_SIZE}px`,
        zIndex: visuals.zIndex,
      }}
      className="absolute flex items-center justify-center pointer-events-auto"
    >
      <FloatingElement depth={visuals.depth} className="w-full h-full">
        <div className="w-full h-full flex flex-col border border-neutral-800 bg-black p-4 transition-colors duration-300 hover:border-neutral-600">
          <div
            className="flex-1 relative flex items-center justify-center overflow-hidden cursor-pointer group mb-4"
            onClick={handleRemix}
            title="Click to remix"
          >
            <Image
              src={imageSrc}
              alt={title}
              width={500}
              height={500}
              className="max-w-full max-h-full object-contain transition-all duration-700 opacity-100 grayscale-0 group-hover:opacity-90"
              draggable={false}
              loading="lazy"
            />
          </div>

          <div className="w-full text-left">
            <h3 className="text-white text-sm font-bold leading-tight tracking-wide mb-1 opacity-90 truncate">
              {title}
            </h3>

            <div className="flex flex-col gap-0.5 text-[10px] text-stone-500 font-mono tracking-wider uppercase opacity-80">
              <p>{dimensions} inch C type hand print</p>
              <p className="truncate">
                Edition of 1 Plus and additional artist Proof
              </p>
              <p>2024</p>
            </div>
          </div>
        </div>
      </FloatingElement>
    </div>
  );
}
