export default function eleventy11tyPluginCurrencyShortcode(eleventyConfig, options = {}) {
    const {
        shortcodeName = 'currency',
        className = 'currency-convert'
    } = options;

    eleventyConfig.addShortcode(shortcodeName, function(fromValue, fromSymbol, toValue, toSymbol) {
        return `<span class="${className}" title="${fromValue} ${fromSymbol} ≈ ${toSymbol}${toValue}">${fromValue} ${fromSymbol} (~${toSymbol}${toValue})</span>`;
    });
}