// Capital locations and memory hooks: K(code, lat, lng, hook)
// Plus confusion data used to build harder answer choices.
window.CAPITALS = {};
window.K = function (code, lat, lng, hook) { window.CAPITALS[code] = { ll: [lat, lng], hook }; };

// ---- Europe
K("FR", 48.857, 2.352, "Picture a pair of Eiffel Towers: \"pair-is\" → Paris.");
K("DE", 52.52, 13.405, "Berlin's symbol is a bear. Picture a bear leaning on the Brandenburg Gate.");
K("NL", 52.37, 4.895, "Named after a dam on the River Amstel: Amstel + dam. The government sits in The Hague, but Amsterdam is the capital.");
K("BE", 50.85, 4.35, "Brussels sprouts are named after Belgium's capital.");
K("LU", 49.611, 6.13, "Easy one: Luxembourg's capital is Luxembourg City.");
K("CH", 46.948, 7.447, "Bern's emblem is a bear (Bär in German), and the city still keeps bears in its Bear Park. Not Zurich or Geneva!");
K("AT", 48.208, 16.373, "Vienna is Wien in German. Picture a Viennese waltz spinning across Austria.");
K("LI", 47.141, 9.521, "\"Va-DOOTS\": picture a tiny duet sung in a tiny country.");
K("MC", 43.738, 7.425, "A city-state: the capital is Monaco itself.");
K("GB", 51.507, -0.128, "Big Ben by the Thames: London.");
K("IE", 53.35, -6.26, "From the Irish \"Dubh Linn\", meaning \"black pool\".");
K("IS", 64.147, -21.94, "Reykjavík means \"smoky bay\", after the steam rising from its hot springs.");
K("NO", 59.913, 10.752, "Oslo sits at the head of the Oslofjord. Picture ships going \"oh, slow\" as the fjord narrows.");
K("SE", 59.329, 18.069, "Stock + holm (islet): a city built across 14 islands.");
K("FI", 60.17, 24.94, "Helsinki looks across the Gulf of Finland at Tallinn, about 80 km away.");
K("DK", 55.676, 12.568, "København means \"merchants' harbour\".");
K("ES", 40.417, -3.704, "Madrid sits almost exactly in the middle of Spain. Not Barcelona!");
K("PT", 38.722, -9.139, "Lisbon is the westernmost capital on mainland Europe, on the Atlantic.");
K("IT", 41.903, 12.496, "All roads lead to Rome.");
K("MT", 35.899, 14.514, "Named after Jean de Valette, the Knight who founded it.");
K("AD", 42.507, 1.521, "\"Andorra the Old\": la Vella means \"the old\" in Catalan.");
K("SM", 43.936, 12.447, "Same name as the country, perched on Mount Titano.");
K("VA", 41.902, 12.453, "The whole country is one city, and it sits inside Rome.");
K("GR", 37.984, 23.728, "Named after Athena, whose Parthenon crowns the Acropolis.");
K("CY", 35.185, 33.382, "Nicosia is split by a UN buffer zone, often called the last divided capital in Europe.");
K("PL", 52.23, 21.012, "Warsaw's symbol is a mermaid holding a sword. Not Kraków!");
K("CZ", 50.076, 14.438, "Prague (Praha), the city of a hundred spires and a famous astronomical clock.");
K("SK", 48.148, 17.107, "Bratislava borders both Austria and Hungary. Slovakia gets the B, Slovenia gets the L (Ljubljana).");
K("HU", 47.498, 19.04, "Two towns, Buda and Pest, on opposite banks of the Danube, joined in 1873.");
K("SI", 46.056, 14.506, "SloVENIa hides \"love\" if you squint, and Ljubljana sounds like \"ljubljena\", Slovene for \"beloved\".");
K("HR", 45.815, 15.982, "Za-GREB: picture a Croat grabbing a necktie (the cravat is named after Croats).");
K("BA", 43.856, 18.413, "Sarajevo, where Archduke Franz Ferdinand was shot in 1914, setting off World War I.");
K("RS", 44.787, 20.457, "Beograd means \"white city\".");
K("ME", 42.441, 19.263, "Podgorica means \"under the little hill\", fitting for Montenegro, the \"Black Mountain\".");
K("XK", 42.663, 21.166, "Think \"pristine\": a brand-new state, independent since 2008.");
K("AL", 41.327, 19.819, "Picture a tyrannosaurus (\"Tira-\") stomping through Albania's colourful capital.");
K("MK", 41.998, 21.425, "Skopje is Mother Teresa's birthplace.");
K("BG", 42.698, 23.322, "Sofia, named after the St Sofia church. \"Sophia\" means wisdom.");
K("RO", 44.426, 26.103, "\"Bucks rest\": picture deer resting in Bucharest.");
K("EE", 59.437, 24.754, "Picture a \"tall inn\" among Tallinn's medieval towers.");
K("LV", 56.949, 24.106, "Riga sits on the Gulf of Riga: the gulf and the capital share a name.");
K("LT", 54.687, 25.28, "Vilnius lies where the Vilnia river meets the Neris.");
K("BY", 53.9, 27.567, "Minsk sounds like \"mink\": picture a mink in a Belarusian forest.");
K("UA", 50.45, 30.523, "Kyiv sits on the Dnipro river. Legend says it was founded by Kyi.");
K("MD", 47.011, 28.863, "\"KEE-shee-now\": picture a key that unlocks Moldova.");
K("RU", 55.756, 37.617, "Moscow is named after the Moskva river, with the Kremlin at its heart. Not St Petersburg!");

// ---- Asia
K("CN", 39.904, 116.407, "Beijing means \"northern capital\". Not Shanghai!");
K("JP", 35.676, 139.65, "Tokyo means \"eastern capital\". The letters of Kyoto, the old capital, rearrange to Tokyo.");
K("KR", 37.566, 126.978, "Seoul sounds like \"soul\": the heart and soul of South Korea.");
K("KP", 39.039, 125.762, "Pyongyang means \"flat land\".");
K("MN", 47.886, 106.906, "\"Red Hero\": the coldest capital city in the world.");
K("TW", 25.033, 121.565, "Taipei 101 was the world's tallest building from 2004 to 2010.");
K("VN", 21.028, 105.854, "Hà Nội means \"inside the rivers\". Not Ho Chi Minh City!");
K("TH", 13.756, 100.502, "Locals call it Krung Thep, \"City of Angels\".");
K("KH", 11.556, 104.928, "\"Penh's hill\": named after Lady Penh, who built a temple on a hill.");
K("LA", 17.975, 102.633, "Vientiane, the \"city of sandalwood\", sits on the Mekong facing Thailand.");
K("MM", 19.763, 96.079, "Naypyidaw (\"abode of kings\") was built in secret and replaced Yangon in 2005–06.");
K("MY", 3.139, 101.687, "Kuala Lumpur means \"muddy confluence\", where two rivers meet.");
K("SG", 1.352, 103.82, "A city-state: Singapore is its own capital. \"Singa\" means lion, so it's the Lion City.");
K("ID", -6.2, 106.846, "Jakarta is on Java: J for J. A new capital, Nusantara, is being built on Borneo.");
K("PH", 14.6, 120.984, "Think of a manila envelope: the paper is named after Manila hemp.");
K("BN", 4.903, 114.94, "\"Bandar\" means port: the Sultan's harbour town.");
K("TL", -8.556, 125.56, "Short and sweet: Dili, on the north coast of Timor.");
K("IN", 28.614, 77.209, "New Delhi was inaugurated as the capital in 1931. Mumbai is bigger but isn't the capital.");
K("PK", 33.684, 73.047, "Islamabad (\"city of Islam\") was purpose-built in the 1960s. Karachi is bigger.");
K("BD", 23.81, 90.413, "Dhaka is often called the rickshaw capital of the world.");
K("NP", 27.717, 85.324, "Kathmandu means \"wooden pavilion\", after a temple said to be built from a single tree.");
K("BT", 27.472, 89.639, "Thimphu is famous for having no traffic lights, just a police officer at the main junction.");
K("LK", 6.894, 79.902, "The official capital is a Colombo suburb with a long name. Colombo is the commercial capital.");
K("MV", 4.175, 73.509, "Malé is one of the most densely populated islands on Earth.");
K("AF", 34.555, 69.207, "Kabul sounds like \"cable\": picture cables strung between mountains.");
K("KZ", 51.169, 71.449, "Astana simply means \"capital\" in Kazakh. Not Almaty!");
K("UZ", 41.299, 69.24, "Tashkent means \"stone city\".");
K("TM", 37.96, 58.326, "Ashgabat holds a world record for the most white marble buildings.");
K("KG", 42.875, 74.6, "Bishkek is said to be named after a churn used to make kumis, fermented mare's milk.");
K("TJ", 38.56, 68.787, "Dushanbe means \"Monday\": it grew from a Monday market.");
K("GE", 41.716, 44.783, "Tbilisi comes from \"tbili\" (warm), after its hot springs.");
K("AM", 40.179, 44.499, "Yerevan has Mount Ararat on its skyline and was founded in 782 BC, before Rome.");
K("AZ", 40.409, 49.867, "Baku is the \"city of winds\", on the Caspian Sea.");
K("TR", 39.933, 32.86, "Not Istanbul! Atatürk made Ankara the capital in 1923.");
K("IR", 35.689, 51.389, "Tehran sits at the foot of the Alborz mountains.");
K("IQ", 33.315, 44.366, "Baghdad on the Tigris, setting of many Thousand and One Nights tales.");
K("SY", 33.513, 36.292, "Damascus is one of the oldest continuously inhabited cities in the world.");
K("LB", 33.894, 35.502, "Beirut's name comes from an old word for \"wells\".");
K("IL", 31.778, 35.235, "Jerusalem is holy to Judaism, Christianity and Islam. Its status is internationally disputed.");
K("PS", 31.903, 35.204, "Ramallah is the administrative seat. Palestinians claim East Jerusalem as their capital.");
K("JO", 31.954, 35.911, "Amman was called Philadelphia in Roman times.");
K("SA", 24.713, 46.675, "Riyadh means \"gardens\". Not Mecca or Jeddah!");
K("YE", 15.369, 44.191, "Sanaa's old city is famous for tower houses many storeys high.");
K("OM", 23.588, 58.383, "Muscat, like the grape, a port tucked between mountains and the Gulf of Oman.");
K("AE", 24.453, 54.377, "Not Dubai! Abu Dhabi is the capital.");
K("QA", 25.285, 51.531, "Doha is home to the Al Jazeera network.");
K("BH", 26.228, 50.586, "Manama comes from the Arabic for \"place of rest\".");
K("KW", 29.376, 47.977, "Easy one: Kuwait's capital is Kuwait City.");

// ---- Africa
K("EG", 30.044, 31.236, "Cairo means \"the victorious\", and the Giza pyramids stand on its edge.");
K("LY", 32.887, 13.191, "Tripoli means \"three cities\".");
K("TN", 36.806, 10.181, "Take the \"ia\" off Tunisia to get Tunis. The ruins of Carthage are in its suburbs.");
K("DZ", 36.754, 3.059, "Algeria is named after its capital, Algiers.");
K("MA", 34.021, -6.841, "Not Casablanca or Marrakesh: Rabat.");
K("SD", 15.501, 32.56, "Khartoum is where the Blue Nile and the White Nile meet.");
K("MR", 18.079, -15.965, "Nouakchott grew from a small village into the capital when Mauritania became independent in 1960.");
K("SN", 14.716, -17.467, "Dakar sits on the westernmost point of mainland Africa.");
K("GM", 13.454, -16.579, "Banjul sits on an island at the mouth of the Gambia River.");
K("GW", 11.864, -15.598, "The capital is in the name: Guinea-Bissau → Bissau.");
K("GN", 9.641, -13.578, "Conakry sits on a narrow peninsula sticking into the Atlantic.");
K("SL", 8.484, -13.234, "Freetown was founded as a home for freed slaves.");
K("LR", 6.315, -10.807, "Named after US President James Monroe.");
K("CI", 6.827, -5.289, "Yamoussoukro was President Houphouët-Boigny's home town. Abidjan is the big city.");
K("GH", 5.603, -0.187, "Accra's name comes from a word for \"ants\", after the many anthills.");
K("TG", 6.131, 1.223, "Lomé sits right on the border with Ghana.");
K("BJ", 6.497, 2.605, "Porto-Novo means \"new port\" in Portuguese. Cotonou is bigger and is the seat of government.");
K("NG", 9.076, 7.398, "Abuja replaced Lagos in 1991. It was built in the middle so no region would dominate.");
K("NE", 13.512, 2.112, "Niger's capital, Niamey, sits on the Niger River.");
K("ML", 12.639, -8.003, "Bamako means \"crocodile river\", and its emblem shows crocodiles.");
K("BF", 12.371, -1.52, "Say it \"WAH-gah-DOO-goo\": fun to say, hard to forget.");
K("CV", 14.933, -23.513, "Praia means \"beach\" in Portuguese.");
K("CM", 3.848, 11.502, "Yaoundé is the capital. Douala is the bigger port city.");
K("TD", 12.134, 15.056, "N'Djamena means \"place of rest\".");
K("CF", 4.394, 18.558, "Bangui is on the Ubangi river. You can see \"bangi\" in \"Ubangi\".");
K("GQ", 3.75, 8.783, "Malabo is on Bioko island, not the mainland.");
K("GA", 0.416, 9.467, "Libreville means \"free town\" in French. It was settled by freed slaves.");
K("CG", -4.263, 15.242, "Brazzaville faces Kinshasa across the Congo River, the closest pair of capitals after Rome and Vatican City.");
K("CD", -4.441, 15.266, "Kinshasa faces Brazzaville across the river. It is one of Africa's biggest cities.");
K("ST", 0.336, 6.727, "São Tomé is on São Tomé island, named after St Thomas.");
K("ET", 9.03, 38.74, "Addis Ababa means \"new flower\" and is home to the African Union.");
K("ER", 15.322, 38.925, "Asmara is UNESCO-listed for its Italian modernist buildings.");
K("DJ", 11.588, 43.145, "Easy one: Djibouti's capital is Djibouti City.");
K("SO", 2.047, 45.318, "Mogadishu sits on the Indian Ocean coast.");
K("KE", -1.292, 36.822, "Nairobi comes from the Maasai for \"cool water\", and it has a national park inside the city.");
K("UG", 0.347, 32.582, "Kampala means \"hill of the impala\". Not Entebbe!");
K("RW", -1.944, 30.062, "Kigali is often called one of Africa's cleanest cities.");
K("BI", -3.428, 29.925, "Gitega replaced Bujumbura as the political capital in 2019.");
K("TZ", -6.163, 35.752, "Not Dar es Salaam! Dodoma is the official capital.");
K("SS", 4.859, 31.571, "Juba, on the White Nile, is the capital of the world's youngest country.");
K("AO", -8.839, 13.289, "Luanda is Angola's capital on the Atlantic coast.");
K("ZM", -15.388, 28.323, "Lusaka is named after a local chief, Lusaaka.");
K("MW", -13.963, 33.774, "Lilongwe is named after the Lilongwe River.");
K("MZ", -25.969, 32.573, "Maputo was called Lourenço Marques until 1976.");
K("ZW", -17.825, 31.033, "Harare was called Salisbury until 1982.");
K("BW", -24.629, 25.923, "Gaborone is named after Chief Gaborone and has been the capital since 1966.");
K("NA", -22.56, 17.083, "Windhoek means \"windy corner\" in Afrikaans.");
K("ZA", -25.746, 28.188, "Three capitals: Pretoria (government), Cape Town (parliament) and Bloemfontein (courts). Not Johannesburg!");
K("LS", -29.31, 27.478, "Maseru means \"red sandstones\".");
K("SZ", -26.305, 31.137, "Mbabane is the administrative capital. Lobamba is the royal one.");
K("MG", -18.879, 47.508, "Antananarivo, \"city of the thousand\" (warriors). Locals just say \"Tana\".");
K("KM", -11.704, 43.24, "Moroni sits below Mount Karthala, an active volcano.");
K("MU", -20.16, 57.501, "Port Louis is named after French King Louis XV.");
K("SC", -4.62, 55.455, "Victoria, one of the world's smallest capitals, is named after Queen Victoria.");

// ---- Americas
K("US", 38.907, -77.037, "Named after George Washington, and not part of any state. Not New York!");
K("CA", 45.421, -75.697, "Ottawa was picked by Queen Victoria as a compromise between Toronto and Montreal.");
K("MX", 19.433, -99.133, "Mexico City is built on the Aztec capital Tenochtitlan, on a drained lake.");
K("GT", 14.634, -90.506, "Easy one: Guatemala's capital is Guatemala City.");
K("BZ", 17.251, -88.759, "Belmopan was built inland after a 1961 hurricane wrecked Belize City.");
K("HN", 14.072, -87.192, "Tegucigalpa is a mouthful, so locals call it \"Tegus\".");
K("SV", 13.692, -89.218, "El Salvador → San Salvador: \"Holy Saviour\".");
K("NI", 12.115, -86.236, "Managua sits on the shore of Lake Managua.");
K("CR", 9.928, -84.091, "San José sits in Costa Rica's Central Valley, surrounded by volcanoes.");
K("PA", 8.982, -79.519, "Same name as the country: Panama City, at the Pacific end of the canal.");
K("CU", 23.113, -82.366, "Havana is famous for its 1950s American cars.");
K("JM", 17.971, -76.793, "Kingston is home to the Bob Marley Museum. Kingston has no \"w\", unlike Kingstown (St Vincent).");
K("HT", 18.594, -72.307, "\"Port of the Prince\", named after a French ship called Le Prince.");
K("DO", 18.486, -69.931, "Santo Domingo, founded in 1496, is the oldest European city in the Americas.");
K("BS", 25.044, -77.35, "Nassau is named after King William III of Orange-Nassau.");
K("BB", 13.097, -59.616, "Bridgetown is named after an old Indigenous bridge found by the first settlers.");
K("TT", 10.66, -61.508, "Port of Spain: a reminder that Trinidad was once Spanish.");
K("GD", 12.056, -61.75, "St George's wraps around a horseshoe-shaped harbour.");
K("LC", 14.01, -60.987, "Castries is named after a French marshal, the Marquis de Castries.");
K("VC", 13.16, -61.225, "Kingstown, with a \"w\". Don't mix it up with Kingston (Jamaica)!");
K("AG", 17.12, -61.845, "St John's is on the island of Antigua.");
K("DM", 15.301, -61.388, "Roseau means \"reed\" in French.");
K("KN", 17.302, -62.717, "Basseterre means \"low land\" in French.");
K("CO", 4.711, -74.072, "Bogotá sits about 2,600 m up in the Andes.");
K("VE", 10.481, -66.904, "Caracas is the birthplace of Simón Bolívar.");
K("GY", 6.801, -58.155, "Georgetown is named after King George III.");
K("SR", 5.852, -55.204, "Paramaribo's wooden Dutch colonial centre is UNESCO-listed.");
K("EC", -0.18, -78.468, "Quito sits just south of the equator, high in the Andes. Not Guayaquil!");
K("PE", -12.046, -77.043, "Lima, the \"City of Kings\", was founded by Pizarro in 1535. Not Cusco!");
K("BR", -15.794, -47.882, "Brasília was built from scratch in 1960 in the shape of an aeroplane. Not Rio!");
K("BO", -19.043, -65.26, "Sucre is the constitutional capital. La Paz is the seat of government.");
K("PY", -25.264, -57.576, "Asunción is known as the \"mother of cities\" because many colonial towns were founded from it.");
K("CL", -33.449, -70.669, "Santiago is ringed by the snowy Andes.");
K("AR", -34.604, -58.382, "Buenos Aires means \"good airs\", or fair winds.");
K("UY", -34.901, -56.164, "Legend says a sailor shouted \"Monte vide eu!\" (\"I see a mountain!\").");

// ---- Oceania
K("AU", -35.281, 149.13, "Not Sydney! Canberra was purpose-built as a compromise between Sydney and Melbourne.");
K("NZ", -41.286, 174.776, "Not Auckland! Wellington is the southernmost capital of any sovereign state.");
K("PG", -9.443, 147.18, "Port Moresby is named after Captain John Moresby.");
K("FJ", -18.141, 178.442, "Suva is on Viti Levu, the biggest island.");
K("SB", -9.445, 159.972, "Honiara is on Guadalcanal, site of a major World War II battle.");
K("VU", -17.734, 168.322, "Port Vila is on the island of Efate.");
K("WS", -13.851, -171.751, "Apia is where Robert Louis Stevenson spent his last years.");
K("TO", -21.139, -175.204, "Nukuʻalofa means \"abode of love\".");
K("KI", 1.329, 172.979, "South Tarawa is a thin strip of land on Tarawa atoll.");
K("TV", -8.521, 179.198, "Funafuti: a \"fun\" atoll in Tuvalu.");
K("NR", -0.547, 166.921, "Nauru has no official capital. Yaren is the de facto one.");
K("PW", 7.5, 134.624, "Ngerulmud replaced Koror in 2006 and is one of the least populated capitals.");
K("FM", 6.917, 158.159, "Palikir is on the island of Pohnpei.");
K("MH", 7.09, 171.38, "Majuro is a long, thin ring-shaped atoll.");

// ---- Confusion data
// Flags that look alike.
window.FLAG_LOOKALIKES = [
  ["TD", "RO", "AD", "MD"], ["ID", "MC", "PL", "SG"], ["IE", "CI", "IT"], ["NL", "LU", "PY", "HR", "FR"],
  ["AU", "NZ"], ["NO", "IS", "DK", "FI", "SE"], ["SN", "ML", "GN", "CM"], ["VE", "CO", "EC"],
  ["SI", "SK", "RU", "RS"], ["HN", "NI", "SV", "GT"], ["JO", "PS", "SD", "KW", "AE"], ["EG", "IQ", "SY", "YE"],
  ["BO", "GH", "LT", "ET"], ["NE", "IN", "CI"], ["AT", "LV", "LB"], ["MY", "US", "LR"], ["BE", "DE"],
  ["QA", "BH"], ["CL", "CU"], ["CZ", "PH"], ["AL", "ME"], ["HU", "IT", "BG", "TJ"], ["TN", "TR"],
  ["DZ", "PK"], ["KE", "SS"], ["UY", "GR", "AR"],
];
// Countries whose names people mix up.
window.NAME_LOOKALIKES = [
  ["SK", "SI"], ["AT", "AU"], ["SE", "CH"], ["CG", "CD"], ["GN", "GW", "GQ", "PG"], ["NE", "NG"],
  ["IR", "IQ"], ["DM", "DO"], ["GM", "ZM"], ["SR", "GY"], ["LV", "LT", "EE"], ["ML", "MW"],
  ["MR", "MU"], ["ME", "MK"], ["SD", "SS"], ["KP", "KR"], ["IS", "IE"], ["KN", "VC", "LC"],
];
// Famous cities that people mistake for the capital.
window.CAPITAL_DECOYS = {
  AU: ["Sydney", "Melbourne"], CA: ["Toronto", "Montreal", "Vancouver"], TR: ["Istanbul"], BR: ["Rio de Janeiro", "São Paulo"],
  US: ["New York"], CH: ["Zurich", "Geneva"], NZ: ["Auckland"], NG: ["Lagos"], PK: ["Karachi", "Lahore"],
  MA: ["Casablanca", "Marrakesh"], VN: ["Ho Chi Minh City"], IN: ["Mumbai"], CN: ["Shanghai", "Hong Kong"],
  BO: ["Santa Cruz"], CI: ["Bouaké"], TZ: ["Dar es Salaam", "Zanzibar City"], KZ: ["Almaty"], MM: ["Yangon"],
  CM: ["Douala"], ZA: ["Johannesburg", "Durban"], AE: ["Dubai"], IT: ["Milan"], DE: ["Munich", "Frankfurt"],
  ES: ["Barcelona"], SA: ["Jeddah", "Mecca"], IL: ["Tel Aviv"], EG: ["Alexandria"], EC: ["Guayaquil"],
  MW: ["Blantyre"], GQ: ["Bata"], SY: ["Aleppo"], KR: ["Busan"], JP: ["Osaka", "Kyoto"], RU: ["Saint Petersburg"],
  UA: ["Kharkiv", "Odesa"], PL: ["Kraków"], MX: ["Guadalajara"], CO: ["Medellín"], VE: ["Maracaibo"],
  PH: ["Quezon City", "Cebu City"], ID: ["Surabaya"], NL: ["The Hague", "Rotterdam"], BE: ["Antwerp"], GH: ["Kumasi"],
  KE: ["Mombasa"], ZW: ["Bulawayo"], UG: ["Entebbe"], LY: ["Benghazi"], DZ: ["Oran"], IQ: ["Basra"],
  IR: ["Isfahan"], AF: ["Kandahar"], UZ: ["Samarkand"], TH: ["Chiang Mai"], MY: ["Putrajaya"], KH: ["Siem Reap"],
  LA: ["Luang Prabang"], NP: ["Pokhara"], PE: ["Cusco"], CL: ["Valparaíso"], AR: ["Córdoba"], HN: ["San Pedro Sula"],
  BZ: ["Belize City"], JM: ["Montego Bay"], DO: ["Santiago de los Caballeros"], HT: ["Cap-Haïtien"], CU: ["Santiago de Cuba"],
  GB: ["Manchester", "Edinburgh"], IE: ["Cork"], NO: ["Bergen"], SE: ["Gothenburg"], FI: ["Turku"], DK: ["Aarhus"],
  PT: ["Porto"], GR: ["Thessaloniki"], CZ: ["Brno"], RS: ["Novi Sad"], HR: ["Split"], BA: ["Mostar"], BG: ["Plovdiv"],
  AT: ["Salzburg"], FR: ["Marseille", "Lyon"], GT: ["Antigua Guatemala"], ET: ["Dire Dawa"], SN: ["Saint-Louis"],
};
