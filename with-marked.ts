import { Marked } from "marked";
import markedShiki from "marked-shiki";
import { bundledLanguages, createHighlighter } from "shiki";

const isParsable = (lang: string) =>
  Object.keys(bundledLanguages).includes(lang);

const extractLang = (str: string) => {
  const regex = /^```([A-Za-z0-9#+-]+)/gm;
  let languages = [];
  let match;

  while ((match = regex.exec(str)) !== null) {
    if (isParsable(match[1]!)) languages.push(match[1]!);
  }

  return languages;
};

const content = await Bun.file("./sample.md").text();

const highlighter = await createHighlighter({
  langs: extractLang(content),
  themes: ["dark-plus"],
});

const html = await new Marked()
  .use(
    markedShiki({
      highlight(code, l) {
        const lang = isParsable(l) ? l : "text";
        return highlighter.codeToHtml(code, {
          lang,
          theme: "dark-plus",
        });
      },
    }),
  )
  .parse(content);

Bun.write("./out-marked.html", html);
