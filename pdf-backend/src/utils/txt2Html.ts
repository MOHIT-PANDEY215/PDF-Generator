type TxtOptions = {
  fontSize: number;
  lineHeight: number;
  pageSize: "A4" | "Letter";
  margin: string;
};

export function txtToHtml(
  text: string,
  options?:TxtOptions
) {
  const {
    fontSize = 14,
    lineHeight = 1.6,
    margin = "20px",
  } = options || {}

  // Escape HTML to prevent injection
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")

  const htmlBody = escaped
    .split("\n")
    .map(line => line.trim() === "" ? "<br />" : `<div>${line}</div>`)
    .join("")

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body {
      font-size: ${fontSize}px;
      line-height: ${lineHeight};
      padding: 4px;
      margin: ${margin};
      font-family: Arial, sans-serif;
      white-space: normal;
      box-sizing: border-box;
    }
  </style>
</head>
<body>
  ${htmlBody}
</body>
</html>
`
}
