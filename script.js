// ===============================
// COUNTRY LIST WITH CODES
// ===============================
const countryData = {
  "United States": "us", "Canada": "ca", "Mexico": "mx",
  "Brazil": "br", "Argentina": "ar", "United Kingdom": "gb",
  "France": "fr", "Germany": "de", "Spain": "es", "Italy": "it",
  "Australia": "au", "New Zealand": "nz", "Japan": "jp",
  "China": "cn", "India": "in", "South Korea": "kr",
  "Russia": "ru", "Egypt": "eg", "South Africa": "za",
  "Saudi Arabia": "sa", "Turkey": "tr",

  // Medium level countries
  "Netherlands": "nl", "Belgium": "be", "Sweden": "se",
  "Norway": "no", "Finland": "fi", "Denmark": "dk",
  "Poland": "pl", "Ukraine": "ua", "Ireland": "ie",
  "Portugal": "pt", "Greece": "gr", "Switzerland": "ch",
  "Austria": "at", "Czech Republic": "cz", "Romania": "ro",
  "Hungary": "hu", "Chile": "cl", "Colombia": "co",
  "Peru": "pe", "Nigeria": "ng", "Kenya": "ke",
  "Israel": "il", "Pakistan": "pk", "Bangladesh": "bd",
  "Philippines": "ph", "Indonesia": "id", "Vietnam": "vn",
  "Thailand": "th",

  // The rest: Hard mode includes ALL
  "Afghanistan": "af", "Albania": "al", "Algeria": "dz", "Andorra": "ad",
  "Angola": "ao", "Antigua and Barbuda": "ag", "Armenia": "am",
  "Azerbaijan": "az", "Bahamas": "bs", "Bahrain": "bh", "Bangladesh": "bd",
  "Barbados": "bb", "Belarus": "by", "Belize": "bz", "Benin": "bj",
  "Bhutan": "bt", "Bolivia": "bo", "Bosnia and Herzegovina": "ba",
  "Botswana": "bw", "Brunei": "bn", "Bulgaria": "bg", "Burkina Faso": "bf",
  "Burundi": "bi", "Cabo Verde": "cv", "Cambodia": "kh", "Cameroon": "cm",
  "Central African Republic": "cf", "Chad": "td", "Comoros": "km",
  "Congo": "cg", "Costa Rica": "cr", "Croatia": "hr", "Cuba": "cu",
  "Cyprus": "cy", "Djibouti": "dj", "Dominica": "dm",
  "Dominican Republic": "do", "Ecuador": "ec", "El Salvador": "sv",
  "Equatorial Guinea": "gq", "Eritrea": "er", "Estonia": "ee",
  "Eswatini": "sz", "Ethiopia": "et", "Fiji": "fj", "Gabon": "ga",
  "Gambia": "gm", "Georgia": "ge", "Ghana": "gh", "Grenada": "gd",
  "Guatemala": "gt", "Guinea": "gn", "Guinea-Bissau": "gw",
  "Guyana": "gy", "Haiti": "ht", "Honduras": "hn", "Iceland": "is",
  "Iran": "ir", "Iraq": "iq", "Jamaica": "jm", "Jordan": "jo",
  "Kazakhstan": "kz", "Kiribati": "ki", "Kuwait": "kw", "Kyrgyzstan": "kg",
  "Laos": "la", "Latvia": "lv", "Lebanon": "lb", "Lesotho": "ls",
  "Liberia": "lr", "Libya": "ly", "Liechtenstein": "li", "Lithuania": "lt",
  "Luxembourg": "lu", "Madagascar": "mg", "Malawi": "mw",
  "Malaysia": "my", "Maldives": "mv", "Mali": "ml", "Malta": "mt",
  "Marshall Islands": "mh", "Mauritania": "mr", "Mauritius": "mu",
  "Micronesia": "fm", "Moldova": "md", "Monaco": "mc", "Mongolia": "mn",
  "Montenegro": "me", "Morocco": "ma", "Mozambique": "mz",
  "Myanmar": "mm", "Namibia": "na", "Nauru": "nr", "Nepal": "np",
  "Nicaragua": "ni", "Niger": "ne", "North Korea": "kp",
  "North Macedonia": "mk", "Oman": "om", "Palau": "pw", "Panama": "pa",
  "Papua New Guinea": "pg", "Paraguay": "py", "Qatar": "qa",
  "Rwanda": "rw", "Saint Kitts and Nevis": "kn", "Saint Lucia": "lc",
  "Saint Vincent and the Grenadines": "vc", "Samoa": "ws",
  "San Marino": "sm", "Sao Tome and Principe": "st",
  "Senegal": "sn", "Serbia": "rs", "Seychelles": "sc",
  "Sierra Leone": "sl", "Singapore": "sg", "Slovakia": "sk",
  "Slovenia": "si", "Solomon Islands": "sb", "Somalia": "so",
  "South Sudan": "ss", "Sri Lanka": "lk", "Sudan": "sd", "Suriname": "sr",
  "Switzerland": "ch", "Syria": "sy", "Taiwan": "tw", "Tajikistan": "tj",
  "Tanzania": "tz", "Timor-Leste": "tl", "Togo": "tg", "Tonga": "to",
  "Trinidad and Tobago": "tt", "Tunisia": "tn", "Turkmenistan": "tm",
  "Tuvalu": "tv", "Uganda": "ug", "United Arab Emirates": "ae",
  "Uruguay": "uy", "Uzbekistan": "uz", "Vanuatu": "vu",
  "Vatican City": "va", "Venezuela": "ve", "Yemen": "ye",
  "Zambia": "zm", "Zimbabwe": "zw"
};

// Convert to array
let allCountries = Object.keys(countryData).map(name => ({
  name,
  flag: `https://flagcdn.com/${countryData[name]}.svg`
}));

// Difficulty lists
const EASY_COUNTRIES = [
  "United States","Canada","Mexico","Brazil","Argentina","United Kingdom",
  "France","Germany","Spain","Italy","Australia","New Zealand",
  "Japan","China","India","South Korea","Russia","Egypt",
  "South Africa","Saudi Arabia","Turkey"
]; // 21 easiest flags

const MEDIUM_COUNTRIES = [
  ...EASY_COUNTRIES,
  "Netherlands","Belgium","Sweden","Norway","Finland","Denmark",
  "Poland","Ukraine","Ireland","Portugal","Greece","Switzerland",
  "Austria","Czech Republic","Romania","Hungary","Chile","Colombia",
  "Peru","Nigeria","Kenya","Israel","Pakistan","Bangladesh",
  "Philippines","Indonesia","Vietnam","Thailand"
]; // ~50–60 common flags


let filteredCountries = [...allCountries];
let correctCountry = null;

// DOM
const flagImg = document.getElementById("flag");
const optionsDiv = document.getElementById("options");
const statusText = document.getElementById("status");
const difficultySelect = document.getElementById("difficultySelect");

const clickSound = document.getElementById("clickSound");
const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");

// =========================
// DIFFICULTY FUNCTION
// =========================
function applyDifficulty() {
  let difficulty = difficultySelect.value;

  if (difficulty === "easy") {
    filteredCountries = allCountries.filter(c => EASY_COUNTRIES.includes(c.name));
  }

  else if (difficulty === "medium") {
    filteredCountries = allCountries.filter(c => MEDIUM_COUNTRIES.includes(c.name));
  }

  else {
    filteredCountries = [...allCountries]; // HARD MODE = ALL 195
  }
}

// =========================
// LOAD QUESTION
// =========================
function loadQuestion() {
  statusText.textContent = "";
  optionsDiv.innerHTML = "";

  correctCountry = filteredCountries[Math.floor(Math.random() * filteredCountries.length)];

  flagImg.src = correctCountry.flag;

  let wrong = filteredCountries
    .filter(c => c.name !== correctCountry.name)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  let options = [...wrong, correctCountry].sort(() => Math.random() - 0.5);

  options.forEach(opt => {
    let btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt.name;

    btn.onclick = () => handleAnswer(opt.name);

    optionsDiv.appendChild(btn);
  });
}

// =========================
function handleAnswer(chosen) {
  clickSound.play();

  if (chosen === correctCountry.name) {
    statusText.textContent = "✅ Correct!";
    statusText.style.color = "#10b981";
    correctSound.play();
  } else {
    statusText.textContent = "❌ Wrong!";
    statusText.style.color = "#ef4444";
    wrongSound.play();
  }

  setTimeout(loadQuestion, 1200);
}

difficultySelect.onchange = () => {
  applyDifficulty();
  loadQuestion();
};

applyDifficulty();
loadQuestion();
