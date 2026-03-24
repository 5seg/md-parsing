import type { markdown } from "bun";
import { highlight } from "./utils/highlighter";

const md = await Bun.file("./sample.md").text();

const simple = Bun.markdown.html(md);
await Bun.write("./out.html", simple);

let langs: string[] = [];
const renderCallbacks: markdown.RenderCallbacks = {
  heading: (children, { level }) => `<h${level}>${children}</h${level}>`,
  paragraph: (children) => `<p>${children}</p>`,
  strong: (children) => `<strong>${children}</strong>`,
  emphasis: (children) => `<em>${children}</em>`,
  codespan: (children) => `<code>${children}</code>`,
  code: (children, meta) => {
    const lang = meta?.language ?? "text";
    if (!langs.includes(lang)) langs.push(lang);
    return `<pre><code class="shiki ${lang}">${Bun.escapeHTML(children)}</code></pre>`;
  },
  link: (children, { href, title }) =>
    title
      ? `<a href="${href}" title="${title}">${children}</a>`
      : `<a href="${href}">${children}</a>`,
  image: (children, { src, title }) =>
    title
      ? `<img src="${src}" alt="${children}" title="${title}" />`
      : `<img src="${src}" alt="${children}" />`,
  list: (children, { ordered, start }) =>
    ordered ? `<ol start="${start}">${children}</ol>` : `<ul>${children}</ul>`,
  listItem: (children) => `<li>${children}</li>`,
  blockquote: (children) => `<blockquote>${children}</blockquote>`,
  hr: () => `<hr />`,
  strikethrough: (children) => `<del>${children}</del>`,
  table: (children) => `<table>${children}</table>`,
  thead: (children) => `<thead>${children}</thead>`,
  tbody: (children) => `<tbody>${children}</tbody>`,
  tr: (children) => `<tr>${children}</tr>`,
  th: (children) => `<th>${children}</th>`,
  td: (children) => `<td>${children}</td>`,
};

const customized = await highlight(
  Bun.markdown.render(md, renderCallbacks),
  langs,
);

await Bun.write("./out-customized.html", customized);
