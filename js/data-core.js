// Country dataset. C(iso2, isoNumeric, name, region, subregion, capital, languages, currency, currencyCode, [lat,lng], facts, extra)
// extra: { alt: [other country names], capAlt: [other accepted capitals], capNote, curNote, mapNames: [names in map data] }
window.COUNTRIES = [];
const THE = new Set(["NL","GB","US","PH","BS","GM","MV","SC","AE","CF","DO","CG","CD","MH","SB","KM"]);
window.C = function (code, id, name, region, sub, capital, langs, currency, curCode, ll, facts, extra) {
  extra = extra || {};
  window.COUNTRIES.push({
    code, id, name, inName: THE.has(code) ? "the " + name : name, region, sub, capital, langs, currency, curCode, ll, facts,
    alt: extra.alt || [], capAlt: extra.capAlt || [], capNote: extra.capNote || "",
    curNote: extra.curNote || "", mapNames: extra.mapNames || []
  });
};
