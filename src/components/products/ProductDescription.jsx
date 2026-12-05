// Agar backend se HTML escaped aaye (&lt;p&gt;...) to use wapas real HTML banata hai
function decodeEntities(html) {
  if (!/&lt;|&gt;/.test(html) || /<[a-z][\s\S]*>/i.test(html)) return html;

  return html
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#039;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

// Script / iframe / inline event handlers hata deta hai, baaki HTML + inline styles jaise ke taise
function sanitizeHtml(html) {
  return html
    .replace(/<(script|style|iframe|object|embed)[\s\S]*?<\/\1>/gi, "")
    .replace(/<(script|iframe|object|embed)[^>]*\/?>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*(["'])\s*javascript:[^"']*\2/gi, '$1="#"');
}

export default function ProductDescription({ product }) {
  const raw = typeof product?.description === "string" ? product.description.trim() : "";
  const isHtml = /<[a-z][\s\S]*>|&lt;[a-z]/i.test(raw);
  const html = isHtml ? sanitizeHtml(decodeEntities(raw)) : "";

  return (
    <div className="max-w-5xl">
      <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
        Description
      </h2>

      <div className="mt-6">
        {!raw ? (
          <p className="text-sm leading-7 text-[#525252]">
            Description will be available soon.
          </p>
        ) : isHtml ? (
          <div
            className="product-description-html"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <p className="whitespace-pre-line text-sm leading-7 text-[#525252]">
            {raw}
          </p>
        )}
      </div>
    </div>
  );
}
