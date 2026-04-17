const patterns = {
    h1Pattern: /^\s*# (?!#)/,
    h2Pattern: /^\s*## (?!#)/,
    h3Pattern: /^\s*### (?!#)/,
    boldTextPattern: /\*\*(.+?)\*\*|__(.+?)__/,
    italicTextPattern: /(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)|(?<!_)_(?!_)(.+?)(?<!_)_(?!_)/,
    imgPattern: /!\[(.*?)\]\((.*?)\)/,
    aPattern: /\[(.*?)\]\((.*?)\)/,
    blockquotePattern: /^\s*>\s+(.*)$/
};

function inLineParser(line) {
    const { boldTextPattern, italicTextPattern, imgPattern, aPattern } = patterns;
    let processedLine = line;

    processedLine = processedLine.replace(imgPattern, (match, alt, src) => {
        return `<img alt="${alt}" src="${src}">`;
    });
    processedLine = processedLine.replace(aPattern, (match, linkText, url) => {
        return `<a href="${url}">${linkText}</a>`;
    });
    processedLine = processedLine.replace(boldTextPattern, (match, g1, g2) => {
        return `<strong>${inLineParser(g1 || g2)}</strong>`;
    });
    processedLine = processedLine.replace(italicTextPattern, (match, g1, g2) => {
        return `<em>${inLineParser(g1 || g2)}</em>`;
    });

    return processedLine;
}

function getHeadingContent(line, level) {
    const prefix = " ".repeat(0) + "#".repeat(level) + " ";
    const idx = line.indexOf("# ");
    return line.substring(idx + 2);
}

function convertMarkdownHelper(text) {
    const lines = text.split("\n");
    let htmlElement = "";
    const { h1Pattern, h2Pattern, h3Pattern, blockquotePattern } = patterns;

    for (let line of lines) {
        if (h3Pattern.test(line)) {
            const idx = line.indexOf("### ");
            const content = line.substring(idx + 4);
            htmlElement += `<h3>${inLineParser(content)}</h3>`;
        } else if (h2Pattern.test(line)) {
            const idx = line.indexOf("## ");
            const content = line.substring(idx + 3);
            htmlElement += `<h2>${inLineParser(content)}</h2>`;
        } else if (h1Pattern.test(line)) {
            const idx = line.indexOf("# ");
            const content = line.substring(idx + 2);
            htmlElement += `<h1>${inLineParser(content)}</h1>`;
        } else if (blockquotePattern.test(line)) {
            const content = line.match(blockquotePattern)[1];
            htmlElement += `<blockquote>${inLineParser(content)}</blockquote>`;
        } else {
            const processed = inLineParser(line);
            if (processed.trim() !== "") htmlElement += processed;
        }
    }

    return htmlElement.trim();
}

const markdown = document.getElementById("markdown-input");
const rawHTML = document.getElementById("html-output");
const previewHTML = document.getElementById("preview");

function convertMarkdown() {
    const convertedText = convertMarkdownHelper(markdown.value);
    rawHTML.innerText = convertedText;
    previewHTML.innerHTML = convertedText;
    return convertedText;
}

markdown.addEventListener("input", () => {
    convertMarkdown();
});