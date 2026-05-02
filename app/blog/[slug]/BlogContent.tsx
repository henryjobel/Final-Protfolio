"use client";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function BlogContent({ content }: { content: string }) {
  return (
    <div className="prose prose-invert prose-lg max-w-none
      prose-headings:text-[#e4ded7] prose-headings:font-bold
      prose-p:text-[#e4ded7]/80 prose-p:leading-relaxed
      prose-a:text-[#e4ded7] prose-a:underline prose-a:underline-offset-2
      prose-code:text-[#e4ded7] prose-code:bg-[#1a1d27] prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
      prose-pre:bg-[#1a1d27] prose-pre:border prose-pre:border-[#2a2d3a] prose-pre:rounded-xl
      prose-blockquote:border-l-4 prose-blockquote:border-[#e4ded7]/30 prose-blockquote:text-[#e4ded7]/60
      prose-strong:text-[#e4ded7]
      prose-li:text-[#e4ded7]/80
      prose-hr:border-[#2a2d3a]
      prose-img:rounded-xl
    ">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
