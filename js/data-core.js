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

// Mystery Country hints. H(code, demonyms "a|b", [hint1, hint2, hint3]) — most obscure first.
// Hints never name the country, its capital or its people; demonyms are used to check that and to blank them in auto hints.
window.HINTS = {};
window.H = function (code, demonyms, hints) { window.HINTS[code] = { demonyms: demonyms.split("|"), hints }; };
