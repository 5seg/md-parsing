import { createHighlighter } from "shiki";

export const highlight = async (html: string, langs: string[]) => {
  const hightlighter = await createHighlighter({
    themes: ["dark-plus"],
    langs: langs,
  });
  let lang: string;
  const rewriter = new HTMLRewriter().on("pre code", {
    element(elem) {
      lang = elem.getAttribute("class")!;
    },
    text(text) {
      const code = text.text;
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
