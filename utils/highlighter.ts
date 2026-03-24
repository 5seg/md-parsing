import { createHighlighter } from "shiki";

export const highlight = async (html: string, langs: string[]) => {
  const hightlighter = await createHighlighter({
    themes: ["dark-plus"],
    langs: langs,
  });
  let lang: string;
  const rewriter = new HTMLRewriter().on("code.shiki", {
    element(elem) {
      lang = elem.getAttribute("class")!.split(" ")[1]!;
    },
    text(text) {
      const code = text.text
        .replaceAll("&quot", '"')
        .replaceAll("&amp;", "&")
        .replaceAll("&#x27;", "`")
        .replaceAll("&lt;", "<")
        .replaceAll("&gt;", ">");
      text.replace(
        (() =>
          hightlighter.codeToHtml(code, {
            theme: "dark-plus",
            lang: lang,
          }))(),
        { html: true },
      );
    },
  });
  return rewriter.transform(html);
};
