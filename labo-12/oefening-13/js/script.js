let text = "Dit is een test. Deze tekst kan lang worden";
let margin = 8;

console.log(`
/${"-".repeat(text.length + margin)}\\
|${" ".repeat(margin / 2)}${text}${" ".repeat(margin / 2)}|
\\${"-".repeat(text.length + margin)}/
`);
