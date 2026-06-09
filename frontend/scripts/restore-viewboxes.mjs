import fs from "fs";
import path from "path";

const DIR = new URL("../public/elements/", import.meta.url).pathname;

const originals = {
  "beard-01.svg": "0 0 46.75 22.58",
  "beard-02.svg": "0 0 77.74 45.17",
  "beard-03.svg": "0 0 49.25 25.76",
  "beard-04.svg": "0 0 40.05 18.37",
  "beard-05.svg": "0 0 32.89 12.27",
  "eye-01.svg":   "0 0 227.29 59.78",
  "eye-03.svg":   "0 0 126.46 114.99",
  "eye-04.svg":   "0 0 195.33 70.42",
  "eye-05.svg":   "0 0 184.97 113.88",
  "eye-06.svg":   "0 0 188.84 97.56",
  "hair-01.svg":  "0 0 400.47 179.61",
  "hair-02.svg":  "0 0 377.66 210.19",
  "hair-03.svg":  "0 0 394.98 310.93",
  "hair-04.svg":  "0 0 374.85 309.79",
  "hair-05.svg":  "0 0 377.01 325.43",
  "hair-06.svg":  "0 0 396.2 267.66",
  "hair-07.svg":  "0 0 324.05 412.05",
  "hair-08.svg":  "0 0 396.43 386.84",
  "hair-09.svg":  "0 0 415.11 239.18",
  "mouth-01.svg": "0 0 250.13 119.95",
  "mouth-02.svg": "0 0 246.62 94.74",
  "mouth-03.svg": "0 0 263.26 120.07",
  "mouth-04.svg": "0 0 218.85 115.45",
  "mouth-05.svg": "0 0 152.01 157.67",
  "mouth-06.svg": "0 0 172.85 187.35",
  "mouth-07.svg": "0 0 215.83 144.38",
  "mouth-08.svg": "0 0 167.95 167.67",
  "mouth-09.svg": "0 0 183.53 184.73",
  "mouth-10.svg": "0 0 173.06 162.55",
  "mouth-11.svg": "0 0 201.65 132.65",
  "mouth-12.svg": "0 0 248.47 183.94",
  "mouth-13.svg": "0 0 203.48 142.07",
  "mouth-14.svg": "0 0 236.83 118.68",
  "mouth-15.svg": "0 0 223.19 141.84",
  "mouth-16.svg": "0 0 217.09 160.52",
  "mouth-17.svg": "0 0 166.36 176.95",
  "mouth-18.svg": "0 0 229.32 92.26",
  "mouth-19.svg": "0 0 117.46 176.21",
  "mouth-20.svg": "0 0 245.74 85.77",
  "mouth-21.svg": "0 0 245.41 85.36",
  "mouth-22.svg": "0 0 241.2 81.65",
};

for (const [file, vb] of Object.entries(originals)) {
  const full = path.join(DIR, file);
  let svg = fs.readFileSync(full, "utf-8");
  svg = svg.replace(/viewBox="NaN NaN NaN NaN"/, `viewBox="${vb}"`);
  fs.writeFileSync(full, svg);
  console.log(`✅ ${file}`);
}
console.log("All viewBoxes restored.");
