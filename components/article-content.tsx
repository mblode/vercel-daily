import Image from "next/image";
import type { ContentBlock } from "@/lib/types";

export function ArticleContent({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-6 text-base leading-7 text-neutral-800">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return <p key={index}>{block.text}</p>;
          case "heading":
            return block.level === 2 ? (
              <h2
                key={index}
                className="pt-4 text-2xl font-semibold tracking-tight text-neutral-950"
              >
                {block.text}
              </h2>
            ) : (
              <h3
                key={index}
                className="pt-2 text-xl font-semibold tracking-tight text-neutral-950"
              >
                {block.text}
              </h3>
            );
          case "blockquote":
            return (
              <blockquote
                key={index}
                className="border-l-2 border-neutral-900 pl-4 italic text-neutral-700"
              >
                {block.text}
              </blockquote>
            );
          case "unordered-list":
            return (
              <ul key={index} className="list-disc space-y-2 pl-6">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ul>
            );
          case "ordered-list":
            return (
              <ol key={index} className="list-decimal space-y-2 pl-6">
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex}>{item}</li>
                ))}
              </ol>
            );
          case "image":
            return (
              <figure key={index} className="my-6 overflow-hidden rounded-xl border border-neutral-200">
                <div className="relative aspect-[16/9] w-full bg-neutral-100">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    sizes="(min-width: 768px) 768px, 100vw"
                    className="object-cover"
                  />
                </div>
                {block.caption ? (
                  <figcaption className="bg-neutral-50 px-4 py-2.5 text-xs text-neutral-600">
                    {block.caption}
                  </figcaption>
                ) : null}
              </figure>
            );
        }
      })}
    </div>
  );
}
