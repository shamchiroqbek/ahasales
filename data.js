// Product data extracted from the AHA Figma line-up files.
// Edutech: each series has a base feature list; each model lists only what differs (by row index; null = row removed).
const PRO65 = "HDMI out, USB-C (DP Alt Mode) (front PD65W, rear PD65W)";
const PRO15 = "HDMI out, USB-C (DP Alt Mode) (front PD15W, rear PD15W)";
const PRO1565 = "HDMI out, USB-C (DP Alt Mode) (front PD15W, rear PD65W)";
const CAM = "8K, 48M pixels, 8 array mic built-in (up to 10m)";
const ifpd = (o) => [
  ["EDLA", "Google EDLA Certified"], ["CPU", "Octa-core"], ["Android Version", o.android], ["RAM", o.ram], ["ROM", o.rom],
  ["LED Type", o.led], ["Brightness", o.bright || "400 cd/m²"], ["Color Gamut", o.gamut], ["Air Gap (Glass ↔ OC)", o.gap],
  ["Touch Point", "50 Points"], ["Touch Speed", o.touch], ["Wi-Fi", o.wifi], ["Camera & Array Mic", CAM],
  ["Pen Tray", "Drawer-type"], ["Audio", o.audio || "2 x 20W + 20W Subwoofer"], ["Connectivity", o.conn]
];
// Helper diffs
const R = (ram, rom) => ({ 3: ram, 4: rom });
const QLED = { 5: "QLED", 7: "NTSC 100%", 8: "OCR Bonding", 10: "≤ 2 ms" };
const QLEDZ = { 5: "QLED", 7: "NTSC 100%", 8: "Zero Gap (<1mm)", 10: "≤ 2 ms" };
const mix = (...a) => Object.assign({}, ...a);

const EDUTECH = [
  { line: "Premium Line", series: [
    { name: "Premium 1", code: "HybridP1", F: ifpd({android:"Android 15",ram:"16 GB",rom:"256 GB",led:"QLED + Local Dimming",gamut:"NTSC 100%",gap:"OCR Bonding",touch:"≤ 2 ms",wifi:"Wi-Fi 6E",conn:PRO65}),
      models: [["HybridP1-QD86B4A",0,"b4ac"],["HybridP1-QD75B4A",0,"80ee"],["HybridP1-QD86B6A",R("32 GB","512 GB"),"b4ac"],["HybridP1-QD75B6A",R("32 GB","512 GB"),"80ee"]] },
    { name: "Premium 2", code: "HybridP2", F: ifpd({android:"Android 16",ram:"16 GB",rom:"256 GB",led:"QLED + Local Dimming",gamut:"NTSC 100%",gap:"OCR Bonding",touch:"≤ 2 ms",wifi:"Wi-Fi 6E",conn:PRO15}),
      models: [["HybridP2-QD86B4A",0,"fa98"],["HybridP2-QD75B4A",0,"5861"],["HybridP2-QD86B2A",R("8 GB","128 GB"),"fa98"],["HybridP2-QD75B2A",R("8 GB","128 GB"),"5861"]] },
    { name: "Premium 3", code: "HybridP3", F: ifpd({android:"Android 15",ram:"16 GB",rom:"256 GB",led:"LCD",gamut:"NTSC 72%",gap:"Air Gap",touch:"≤ 2.5 ms",wifi:"Wi-Fi 6E + Wi-Fi 5",conn:PRO65}),
      models: [["HybridP3-L110B4A",0,"58e7"],["HybridP3-Q98B4A",QLEDZ,"58e7"],["HybridP3-Q86B4A",QLED,"58e7"],["HybridP3-Q75B4A",QLED,"58e7"],["HybridP3-Q65B4A",QLED,"5b86"],
               ["HybridP3-L110B6A",R("32 GB","512 GB"),"58e7"],["HybridP3-Q98B6A",mix(R("32 GB","512 GB"),QLEDZ),"58e7"],["HybridP3-Q86B6A",mix(R("32 GB","512 GB"),QLED),"58e7"],["HybridP3-Q75B6A",mix(R("32 GB","512 GB"),QLED),"58e7"],["HybridP3-Q65B6A",mix(R("32 GB","512 GB"),QLED),"5b86"]] },
    { name: "Premium 4", code: "HybridP4", F: ifpd({android:"Android 16",ram:"16 GB",rom:"256 GB",led:"LCD",gamut:"NTSC 72%",gap:"Air Gap",touch:"≤ 2.5 ms",wifi:"Wi-Fi 6E + Wi-Fi 5",conn:PRO15}),
      models: [["HybridP4-L110B4A",0,"ec41"],["HybridP4-Q98B4A",QLEDZ,"ec41"],["HybridP4-Q86B4A",QLED,"ec41"],["HybridP4-Q75B4A",QLED,"ec41"],["HybridP4-Q65B4A",QLED,"d4b8"],
               ["HybridP4-L110B2A",R("8 GB","128 GB"),"ec41"],["HybridP4-Q98B2A",mix(R("8 GB","128 GB"),QLEDZ),"ec41"],["HybridP4-Q86B2A",mix(R("8 GB","128 GB"),QLED),"ec41"],["HybridP4-Q75B2A",mix(R("8 GB","128 GB"),QLED),"ec41"],["HybridP4-Q65B2A",mix(R("8 GB","128 GB"),QLED),"d4b8"]] },
    { name: "Premium 5", code: "HybridP5", F: ifpd({android:"Android 15",ram:"32 GB",rom:"512 GB",led:"QLED",gamut:"NTSC 100%",gap:"Zero Gap (<1mm)",touch:"≤ 2 ms",wifi:"Wi-Fi 6E + Wi-Fi 5",conn:PRO65}),
      models: [["HybridP5-Q86B6A",0,"58e7"],["HybridP5-Q75B6A",0,"58e7"],["HybridP5-Q65B6A",0,"a879"],["HybridP5-Q86B4A",R("16 GB","256 GB"),"58e7"],["HybridP5-Q75B4A",R("16 GB","256 GB"),"58e7"],["HybridP5-Q65B4A",R("16 GB","256 GB"),"a879"]] },
    { name: "Premium 6", code: "HybridP6", F: ifpd({android:"Android 16",ram:"16 GB",rom:"256 GB",led:"QLED",gamut:"NTSC 100%",gap:"Zero Gap (<1mm)",touch:"≤ 2 ms",wifi:"Wi-Fi 6E + Wi-Fi 5",conn:PRO15}),
      models: [["HybridP6-Q86B4A",0,"3440"],["HybridP6-Q75B4A",0,"3440"],["HybridP6-Q65B4A",0,"e68b"],["HybridP6-Q86B2A",R("8 GB","128 GB"),"3440"],["HybridP6-Q75B2A",R("8 GB","128 GB"),"3440"],["HybridP6-Q65B2A",R("8 GB","128 GB"),"e68b"]] }
  ]},
  { line: "Mainstream Line", series: [
    { name: "Mainstream 1", code: "UltraM1", F: ifpd({android:"Android 15",ram:"32 GB",rom:"256 GB",led:"LCD",gamut:"NTSC 72%",gap:"Zero Gap (<1mm)",touch:"≤ 2 ms",wifi:"Wi-Fi 6E + Wi-Fi 5",conn:PRO1565}),
      models: [["UltraM1-L98B5A",0,"f49b"],["UltraM1-L86B5A",0,"f49b"],["UltraM1-L75B5A",0,"f49b"],["UltraM1-L65B5A",0,"5d6b"],["UltraM1-L98B4A",{3:"16 GB"},"f49b"],["UltraM1-L86B4A",{3:"16 GB"},"f49b"],["UltraM1-L75B4A",{3:"16 GB"},"f49b"],["UltraM1-L65B4A",{3:"16 GB"},"5d6b"]] },
    { name: "Mainstream 2", code: "UltraM2", F: ifpd({android:"Android 16",ram:"16 GB",rom:"256 GB",led:"LCD",gamut:"NTSC 72%",gap:"Zero Gap (<1mm)",touch:"≤ 2 ms",wifi:"Wi-Fi 6E + Wi-Fi 5",conn:PRO15}),
      models: [["UltraM2-L98B4A",0,"921b"],["UltraM2-L86B4A",0,"921b"],["UltraM2-L75B4A",0,"921b"],["UltraM2-L65B4A",0,"47d0"],["UltraM2-L98B2A",R("8 GB","128 GB"),"921b"],["UltraM2-L86B2A",R("8 GB","128 GB"),"921b"],["UltraM2-L75B2A",R("8 GB","128 GB"),"921b"],["UltraM2-L65B2A",R("8 GB","128 GB"),"47d0"]] },
    { name: "Mainstream 3", code: "UltraM3", F: ifpd({android:"Android 15",ram:"32 GB",rom:"256 GB",led:"LCD",gamut:"NTSC 72%",gap:"Zero Gap (<1mm)",touch:"≤ 2 ms",wifi:"Wi-Fi 6E + Wi-Fi 5",conn:PRO1565}).filter(r=>r[0]!=="Pen Tray"),
      models: [["UltraM3-L86B5",0,"866f"],["UltraM3-L75B5",0,"866f"],["UltraM3-L65B5",0,"8a1f"],["UltraM3-L86B4",{3:"16 GB"},"866f"],["UltraM3-L75B4",{3:"16 GB"},"866f"],["UltraM3-L65B4",{3:"16 GB"},"8a1f"]] },
    { name: "Mainstream 4", code: "UltraM4", F: ifpd({android:"Android 16",ram:"16 GB",rom:"256 GB",led:"LCD",gamut:"NTSC 72%",gap:"Zero Gap (<1mm)",touch:"≤ 2 ms",wifi:"Wi-Fi 6E + Wi-Fi 5",conn:PRO15}).filter(r=>r[0]!=="Pen Tray"),
      models: [["UltraM4-L86B4",0,"6943"],["UltraM4-L75B4",0,"6943"],["UltraM4-L65B4",0,"feed"],["UltraM4-L86B2",R("8 GB","128 GB"),"6943"],["UltraM4-L75B2",R("8 GB","128 GB"),"6943"],["UltraM4-L65B2",R("8 GB","128 GB"),"feed"]] }
  ]},
  { line: "Entry Line", series: [] },
  { line: "Specialized Line", series: [] },
  { line: "Smart Podiums", series: [] }
];

// Entry line: different feature lists (no pen tray, smaller audio)
(function () {
  const E = EDUTECH[2].series;
  const base = (o) => ifpd(Object.assign({wifi:"Wi-Fi 6", touch:"≤ 5 ms", led:"LCD", gamut:"NTSC 72%", android:"Android 16"}, o)).filter(r => r[0] !== "Pen Tray");
  const sizes = ["110","98","86","75","65"];
  const mk = (code, suffixes, hashBig, hash65, extra) => {
    const out = [];
    for (const [suf, d] of suffixes) for (const s of sizes) {
      out.push([`${code}-L${s}${suf}`, Object.assign({}, d, s === "110" ? {} : extra), s === "65" ? hash65 : hashBig]);
    }
    return out;
  };
  // Entry 1: index 8 = air gap
  E.push({ name: "Entry 1", code: "PentaE1", F: base({ram:"4 GB",rom:"32 GB",gap:"Air Gap",audio:"2 x 20W",conn:PRO15}),
    models: mk("PentaE1", [["B0",{}],["B2",R("8 GB","128 GB")],["B4",{3:"16 GB",4:"256 GB",7:"NTSC 70%"}]], "b57c", "5884", {8:"Zero Gap (<1mm), AG + AF"}) });
  // Entry 2: no brightness, no camera
  const e2 = base({ram:"4 GB",rom:"32 GB",gap:"Air Gap",audio:"2 x 20W",conn:"HDMI out, Front USB-C (Data Only), Rear USB-C (DP Alt Mode+ PD15W)"}).filter(r => r[0] !== "Brightness" && r[0] !== "Camera & Array Mic");
  E.push({ name: "Entry 2", code: "PentaE2", F: e2,
    models: mk("PentaE2", [["A0",{}],["A2",R("8 GB","128 GB")],["A4",R("16 GB","256 GB")]], "9994", "543e", {7:"Zero Gap (<1mm), AG + AF"}) });
  // Entry 3: no camera
  const e3 = base({ram:"4 GB",rom:"32 GB",gap:"Air Gap",bright:"350 cd/m²",audio:"2 x 15W",conn:"HDMI out, Front USB-C (Data Only)"}).filter(r => r[0] !== "Camera & Array Mic");
  E.push({ name: "Entry 3", code: "PentaE3", F: e3,
    models: mk("PentaE3", [["A0",{}],["A2",R("8 GB","128 GB")],["A4",R("16 GB","256 GB")]], "36fb", "077d", {8:"Zero Gap (<1mm), AG spray type"}) });
  // V100 lines: no EDLA, 86/75/65 only
  const v1 = base({ram:"4 GB",rom:"32 GB",bright:"350 cd/m²",gap:"Zero Gap (<1mm), AG spray type",audio:"2 x 20W",conn:"Front USB-C (Data Only)"}).filter(r => r[0] !== "EDLA");
  E.push({ name: "Entry V100-1", code: "PentaE4", F: v1, models: [
    ["PentaE4-L86B0",0,"b57c"],["PentaE4-L75B0",0,"b57c"],["PentaE4-L65B0",0,"5884"],["PentaE4-L86B2",{1:"Android 14",2:"8 GB",3:"128 GB"},"b57c"],["PentaE4-L75B2",{1:"Android 14",2:"8 GB",3:"128 GB"},"b57c"],["PentaE4-L65B2",{1:"Android 14",2:"8 GB",3:"128 GB"},"5884"]] });
  const v2 = v1.filter(r => r[0] !== "Camera & Array Mic").map(r => r[0] === "Audio" ? ["Audio","2 x 15W"] : r);
  E.push({ name: "Entry V100-2", code: "PentaE5", F: v2, models: [
    ["PentaE5-L86A0",{1:"Android 14"},"1713"],["PentaE5-L75A0",{1:"Android 14"},"1713"],["PentaE5-L65A0",{1:"Android 14"},"1713"],["PentaE5-L86A2",{2:"8 GB",3:"128 GB"},"1713"],["PentaE5-L75A2",{2:"8 GB",3:"128 GB"},"1713"],["PentaE5-L65A2",{2:"8 GB",3:"128 GB"},"1713"]] });
})();


// Specialized line (Flex 1–5): no pen tray; Flex 5 is OS-free (no Android board).
(function () {
  const X = EDUTECH[3].series;
  const noTray = F => F.filter(r => r[0] !== "Pen Tray");
  const sz = (code, sufs, imgs) => sufs.flatMap(([suf, d]) => ["86","75","65"].map(z => [`${code}${z}${suf}`, d, imgs[z]]));
  const IA = {86:"0d36",75:"b874",65:"5b3c"}, IB = {86:"cf83",75:"cf83",65:"cf83"};
  const PRO65S = "HDMI out, USB-C (DP Alt Mode) (PD65W)";
  X.push({ name: "Flex 1", code: "FlexF1", phys: "E", F: noTray(ifpd({android:"Android 15",ram:"16 GB",rom:"256 GB",led:"QLED",gamut:"NTSC 100%",gap:"OCR Bonding",touch:"≤ 2 ms",wifi:"Wi-Fi 6E",conn:PRO65S})),
    models: sz("FlexF1-Q", [["B4",0],["B6",R("32 GB","512 GB")]], IA) });
  X.push({ name: "Flex 2", code: "FlexF2", phys: "E", F: noTray(ifpd({android:"Android 16",ram:"8 GB",rom:"128 GB",led:"QLED",gamut:"NTSC 100%",gap:"OCR Bonding",touch:"≤ 2 ms",wifi:"Wi-Fi 6E",conn:PRO1565})),
    models: sz("FlexF2-Q", [["B2",0],["B4",R("16 GB","256 GB")]], IB) });
  X.push({ name: "Flex 3", code: "FlexF3", phys: "E", F: noTray(ifpd({android:"Android 15",ram:"16 GB",rom:"256 GB",led:"D-LED",gamut:"NTSC 72%",gap:"Zero Gap (<1mm)",touch:"≤ 2 ms",wifi:"Wi-Fi 6E",conn:PRO65S})),
    models: sz("FlexF3-L", [["B4",0],["B6",R("32 GB","512 GB")]], IA) });
  X.push({ name: "Flex 4", code: "FlexF4", phys: "E", F: noTray(ifpd({android:"Android 16",ram:"8 GB",rom:"128 GB",led:"D-LED",gamut:"NTSC 72%",gap:"Zero Gap (<1mm)",touch:"≤ 2 ms",wifi:"Wi-Fi 6E",conn:PRO1565})),
    models: sz("FlexF4-L", [["B2",0],["B4",R("16 GB","256 GB")]], IB) });
  const OSF = "Not supported (OS-free)";
  const f5 = noTray(ifpd({android:OSF,led:"D-LED",gamut:"NTSC 72%",gap:"Zero Gap (<1mm)",touch:"≤ 2 ms",wifi:OSF,audio:"2 x 20W",conn:"USB-C (DP Alt Mode) (front PD15W, rear PD65W)"}))
    .filter(r => r[0] !== "RAM" && r[0] !== "ROM").map(r => (r[0] === "EDLA" || r[0] === "CPU") ? [r[0], OSF] : r);
  X.push({ name: "Flex 5", code: "FlexF5", phys: "E", F: f5, models: ["86","75","65"].map(z => [`FlexF5-L${z}B`, 0, IA[z]]) });
})();

// Physical specs by cabinet family and size: [W × H × D mm, net / gross kg, max power, VESA]
const PHYS = {
  QD: {86:["1955 × 1200 × 127","70 / 80","440","800 × 600"],75:["1710 × 1063 × 127","53 / 63","390","800 × 400"]},
  P:  {110:["2515 × 1517 × 110","118 / 173","850","1000 × 800"],98:["2231 × 1356 × 110","98 / 115","550","1000 × 400"],86:["1967 × 1202 × 110","60 / 70","530","800 × 400"],75:["1721 × 1063 × 110","50 / 59","350","600 × 400"],65:["1499 × 938 × 110","40 / 47","330","500 × 400"]},
  M:  {98:["2231 × 1356 × 110","98 / 115","550","1000 × 400"],86:["1967 × 1202 × 110","60 / 70","440","800 × 400"],75:["1721 × 1063 × 110","50 / 59","330","600 × 400"],65:["1499 × 938 × 110","40 / 47","280","500 × 400"]},
  S:  {86:["1961 × 1186 × 88","58 / 73","440","800 × 400"],75:["1715 × 1047 × 88","51 / 64","330","600 × 400"],65:["1493 × 922 × 88","38 / 50","280","500 × 400"]},
  E:  {110:["2515 × 1517 × 110","105 / 153","850","1000 × 800"],98:["2217 × 1318 × 94","86 / 108","550","1000 × 400"],86:["1953 × 1165 × 105","52 / 65","440","800 × 400"],75:["1707 × 1026 × 105","40 / 53","330","600 × 400"],65:["1485 × 900 × 105","32 / 42","280","500 × 400"]}
};
const PHYS_OF = { HybridP1:"QD", HybridP2:"QD", HybridP3:"P", HybridP4:"P", HybridP5:"P", HybridP6:"P", UltraM1:"M", UltraM2:"M", UltraM3:"S", UltraM4:"S" };
const physRows = (code, phys, size) => { const r = (PHYS[phys || PHYS_OF[code] || "E"] || {})[size]; return r ? [["Dimensions (W × H × D)", r[0] + " mm"], ["Weight (Net / Gross)", r[1] + " kg"], ["Power Consumption", "≤ " + r[2] + " W"], ["VESA", r[3] + " mm"]] : []; };

// Standalone products: [model, subtitle, tag, image key, stats, features]
const PODIUMS = [
  ["ISP","23.8-inch UHD Pen Display Podium with 19.1-inch Sub Monitor","Pen Display Monitor","2b23",[["23.8″","UHD main touch screen"],["19.1″","Sub monitor"],["≤ 5 ms","EMR pen response"],["≤ 50 W","Power"]],[
    ["Model","ISP-2419E"],["Main Monitor","23.8″ UHD touch (3,840 × 2,160), ≥ 300 cd/m²"],["Sub Monitor","19.1″ touch (1,920 × 360), ≥ 250 cd/m²"],["Touch","EMR pen + PCAP finger touch"],["Pen","Battery-free EMR pen, built-in pen tray"],["Response","EMR ≤ 5 ms, PCAP ≤ 10 ms"],["Surface","2T tempered glass"],["Hot Keys","10 one-touch hot keys (desktop view, pointer, timer, annotation, capture, USB, spotlight, web search, whiteboard, doc camera)"],["Mic Control","Wireless microphone control (main / sub)"],["Software","Edupen PRO v1.0 / ISP Manager"],["Power","≤ 50 W (sleep ≤ 0.5 W)"],["Dimensions","590 × 498 × 165 mm"],["Weight","9.5 kg"],["OS","Windows 10 or later"],["Included","40 W lamp"],["G2B ID","25872849"]]],
  ["ISP PLUS","Standing Smart Podium with ISP-2419A Dual Touch Monitor","Smart Classroom","970e",[["23.8″ + 19.1″","Dual touch monitor"],["100 W × 2","CW-106 speakers"],["2","Wireless mics"],["51 kg","Weight"]],[
    ["Model","ELF-240C"],["Touch Monitor","ISP-2419A: 23.8″ UHD + 19.1″ sub monitor"],["Touch","EMR pen + PCAP finger touch"],["Pen","Battery-free EMR pen"],["Hot Keys","10 one-touch hot keys (desktop view, pointer, timer, annotation, capture, USB, spotlight, web search, whiteboard, doc camera)"],["Microphones","2 × AWM-U97H wireless handheld mics + AWM-U97C charger"],["Speakers","CW-106 (100 W × 2), 8 Ω"],["Lamp","40 W"],["Software","Edupen PRO v1.0 / ISP Manager"],["Power","≤ 50 W (sleep ≤ 0.5 W)"],["Dimensions","660 × 656 × 1,167 mm (W × D × H)"],["Weight","51 kg"],["OS","Windows 10 or later"],["G2B ID","25993819"]]],
  ["ELF-72CG","Multimedia Smart Podium with 24″ Main Monitor","Smart Classroom","e72c",[["24″","Dual touch monitor"],["320 W","Amplifier"],["7″","LCD touch control"],["RFID","Card access"]],[
    ["Model","ELF-72CG"],["Monitor","24″ main tablet monitor, dual touch (pen + finger)"],["Sub Monitor","Not included"],["Touch","EMR / PCAP"],["Pen","Battery pen"],["Devices","Connect and control PC, smartphone, tablet, laptop"],["Control","AMC-9000 controller + 7″ LCD touch panel"],["RFID","ARD-6000 reader + RFID card"],["Power Distributor","APD-700"],["Amplifier","320 W (160 W × 2ch, 4 Ω)"],["Microphones","AHA-G100 gooseneck mic + 2 × AWM-U95H wireless mics"],["Speakers","CW-106 (100 W × 2), 8 Ω"],["Video","HDMI 4K (option)"],["Material","Steel + ABS"],["Dimensions","660 × 1,137 × 759 mm (W × H × D)"],["Award","GOOD DESIGN"]]],
  ["ELF-72DG","Multimedia Smart Podium with 22″ Main Monitor · Sub-monitor optional","Smart Classroom","e72d",[["22″","Dual touch monitor"],["22″","Optional sub-monitor"],["320 W","Amplifier"],["RFID","Card access"]],[
    ["Model","ELF-72DG"],["Monitor","22″ main tablet monitor, dual touch (pen + finger)"],["Sub Monitor","22″ LCD (ELF-22M), optional"],["Touch","EMR / PCAP"],["Pen","Battery-free EMR pen"],["Devices","Connect and control PC, smartphone, tablet, laptop"],["Control","AMC-9000 controller + 7″ LCD touch panel"],["RFID","ARD-6000 reader + RFID card"],["Power Distributor","APD-700"],["Amplifier","320 W (160 W × 2ch, 4 Ω)"],["Microphones","AHA-G100 gooseneck mic + 2 × AWM-U95H wireless mics"],["Speakers","CW-106 (100 W × 2), 8 Ω"],["Video","HDMI 4K (option)"],["Material","Steel + ABS"],["Dimensions","660 × 1,137 × 759 mm (W × H × D)"],["Award","GOOD DESIGN"]]]
];

// Podium parts sold separately  [model, subtitle, tag, image key, stats, features]
const PARTS = [
  ["AHALTM-222WD","22″ Dual Touch Tablet Monitor","Tablet Monitor","tm22",[["22″","FHD screen"],["EMR + PCAP","Pen + finger touch"],["≤ 15 ms","Touch response"],["25 W","Power"]],[
    ["View Area","477 × 268 mm (22″)"],["Resolution","1920 × 1080"],["Luminance","250 cd/m²"],["Contrast Ratio","1,000:1"],["Response Time","8 ms (typ.)"],["Viewing Angle","160°"],["Touch","EMR (electromagnetic resonance) / projected capacitive"],["Touch Points","Projected capacitive 10 points / EMR 1 point"],["Accuracy","≤ 3 mm"],["Interface","USB"],["Power","DC 12 V / 3.5 A, 25 W (standby 0.5 W)"],["Size","515 × 315 × 66 mm (without stand)"],["VESA","100 × 100 mm"],["Weight","4.6 kg"],["OS","Windows 7 / 8 / 10"]]],
  ["ELF-22M","22″ LCD Sub Monitor for ELF Podiums","LCD Sub Monitor","e22m",[["22″","FHD screen"],["250 cd/m²","Luminance"],["178°","Viewing angle"],["LED","Backlight"]],[
    ["View Area","54.5 cm (22 inch)"],["Resolution","1920 × 1080"],["Luminance","250 cd/m²"],["Contrast Ratio","1000:1 (typ.)"],["Viewing Angle","H 178° / V 178°"],["Supported Colors","16.7M"],["Backlight","LED"]]],
  ["7″ LCD Control Pad","Podium Control Pad","Podium Control Pad","lcd7",[["7″","Touch screen"],["800 × 480","Resolution"],["P-cap","Touch type"],["RS-232","Interface"]],[
    ["Resolution","800 × 480"],["View Area","154 × 92 mm (7″)"],["Touch Type","P-cap"],["Interface","RS-232"],["Operating System","RTOS"],["Power","5 V, 1 A"]]],
  ["AMC-9000","Multimedia Controller","Multimedia Controller","amc9",[["3 in / 3 out","HDMI"],["4K30","Max resolution"],["80 W","Speaker out"],["RMS","Remote management"]],[
    ["HDMI","3 inputs, 3 outputs, 1 VGA output (FHD)"],["Max Resolution","Up to 4K UHD (3840 × 2160 @ 30 Hz)"],["Control Ports","4 switch control, 2 screen relay, 4 RS-232, 2 IR"],["USB Switch","2 inputs, 1 output (PC / laptop switch)"],["LAN Hub","4 ports (10 / 100 Mbps)"],["Microphone","5.5 mono × 1, Canon jack × 1"],["Audio","3.5 stereo in × 1, out × 1"],["Speaker Out","80 W, 4 Ω (40 W + 40 W) stereo"],["Laptop Interface","HDMI in, touch USB, USB Type-C, universal power outlet"],["RMS System","10/100 Ethernet, TCP/IP, UDP, DHCP"],["Power","12 V 5 A"]]],
  ["Power Distributor","6-channel Power Distributor for Podiums","PDU","apd6",[["5 CH","AC output"],["150 W","Max per output"],["4 × 12 V","DC outputs"],["5 kg","Weight"]],[
    ["Input","AC 100–240 V, 50/60 Hz, 10 A"],["AC Outlet","220 V"],["AC Output","5 CH (max. 150 W)"],["DC Output","5 V 1 A × 1, 12 V 3 A × 4"],["LED","Use / non-use indicator lamps"],["Dimensions","480 × 298 × 88 mm (W × D × H)"],["Weight","5 kg"]]],
  ["AWM-U92","UHF Wireless Microphone System","Wireless Microphone","awm9",[["38 CH","Channels"],["> 100 dB","Signal-to-noise"],["40 Hz–18 kHz","Frequency response"],["2","Mic types"]],[
    ["Type","Handheld (AWM-U92H) and belt-pack (AWM-U92P)"],["Frequency Range","925 – 937.5 MHz"],["Channels","38 CH, PLL synthesized"],["Frequency Stability","±0.005% (-10 ~ 50 °C)"],["Frequency Response","40 Hz – 18 kHz"],["THD (1 kHz)","≤ 0.5%"],["Signal-to-Noise","> 100 dB"],["Power Consumption","24 W"],["Dimensions","480 × 40 × 220 mm (W × H × D)"]]],
  ["Gooseneck Microphone","Podium Microphone","Podium Microphone","gnck",[["Cardioid","Polar pattern"],["150 Hz–17 kHz","Frequency response"],["-46 dB","Sensitivity"],["200 Ω","Balanced output"]],[
    ["Polar Pattern","Cardioid"],["Frequency Response","150 Hz – 17 kHz"],["Sensitivity","-46 dB (0 dB = 1 V/Pa, 1 kHz)"],["Output Impedance","200 Ω balanced"]]],
  ["CW-106","2-way Speaker Set (100 W × 2)","Speaker","cw16",[["100 W","Per speaker"],["6.5″","Woofer"],["90 dB","Sound pressure"],["2","Units per set"]],[
    ["Style","2-way high-performance multi-purpose speaker"],["Tweeter","1-inch silk dome"],["Woofer","Built-in 6.5-inch hi-fi woofer"],["Bracket","Included for easy installation"],["Impedance","8 Ω ± 15%"],["Power","100 W (8 Ω)"],["Sound Pressure Level","90 dB ± 3 dB"],["Dimensions","200 × 179 × 300 mm (W × D × H)"],["Weight","4.1 kg per unit"],["Packing","2 units, 1 set"]]],
  ["Document Camera","8 MP Visualizer","Visualizer","dcam",[["8 MP","Camera"],["1080p60","Video"],["15×","Zoom"],["A3","Max shooting area"]],[
    ["Image Sensor","1/3.2″ CMOS, 8 MP"],["Video Resolution","1920 × 1080 / 60 fps (Full HD)"],["Photo Resolution","8.0 MP (3264 × 2448)"],["Lens","3.81 mm, f/2.2, 76.8° field of view"],["Zoom","15×"],["Color Modes","Color / mono / negative"],["Shooting Area","Max. A3 (420 × 297 mm)"],["I/O Ports","HDMI, VGA in, VGA out, USB, SD card"],["Power","DC 12 V / 1 A"],["Size","110 × 185 × 323 mm folded, 262.5 × 185 × 323 mm open"],["Weight","approx. 1.1 kg"]]]
];

// Panel accessories: stands, camera, OPS PC  [model, subtitle, tag, image key, stats, features]
const ACCESSORIES = [
  ["AMS-900FN","Mobile Floor Stand for 55″–86″ Interactive Panels","IFPD Stand","2cc8",[["55–86″","Panel size"],["150 kg","Load capacity"],["1000 × 600","Max VESA (mm)"],["3 years","Warranty"]],[
    ["Screen Size","55″ ~ 86″ IFPD"],["Load Capacity","150 kg"],["VESA Max. Size","1000 × 600 mm"],["Material","Baosteel cold-rolled steel"],["Color","Matt Silver Grey"],["Casters","4-inch PU silent dual wheels, 4 locking wheels"],["Center Tray","1100 × 240 mm, 1.5 mm thick"],["Size after Assembly","1190 × 635 × 1635 mm"],["Packing Size","1680 × 765 × 110 mm"],["Weight","approx. 20 kg net / 23.5 kg gross"],["Warranty","3 years warranty and maintenance service"]]],
  ["P150","Motorized Collaboration Mobile Stand for 65″–90″ Interactive Panels","IFPD Stand","f9c5",[["65–90″","Panel size"],["350 mm","Motorized lift"],["90.9 kg","Load capacity"],["75 W","Max power"]],[
    ["Screen Size","65″ ~ 90″ IFPD"],["Load Capacity","90.9 kg (200 lbs)"],["VESA","200 × 200 ~ 800 × 600 mm"],["Lift Travel","350 mm motorized height adjustment"],["Mounting Height","1110–1460 mm (1st hook) / 1210–1560 mm (2nd hook)"],["Control","Wireless remote or touch control panel (height display, child lock)"],["Power","100–240 V, 50/60 Hz · 75 W max, built-in socket for the panel"],["Safety","Overload, obstacle detection, motor overheat, low voltage protection"],["Casters","4″ silent universal wheels with brakes"],["Base / Tray","1070 × 730 mm base, 950 × 380 mm tray"],["Weight","26.2 kg net / 29.3 kg gross"],["Certification","CE, FCC"]]],
  ["Easy Stream","All-in-one Recording & Live Streaming System with Dual 4K Cameras","Smart Camera","230e",[["4K","Dual camera"],["4","Live streams at once"],["50","IFPDs to stream to"],["1 TB","Built-in storage"]],[
    ["Dual Camera","8.29 MP close-up (43°) + 4.93 MP wide (110°)"],["Live Streaming","Up to 4 streams at once (YouTube, campus network)"],["Distribution","Stream to up to 50 IFPDs across the school"],["Recording","Built-in 1 TB storage (up to 4 TB)"],["AI Analysis","People counting, raised hands, head-up rate"],["Virtual Keying","Real-time multi-scene background keying"],["Tracking Camera","AI auto tracking, PTZ pan ±40° / tilt +5° ~ -30°, 255 presets, PoE"],["Microphone","7-mic circular array, 360° pickup up to 8 m"],["Inputs","HDMI in / out, line in / out, RJ45 × 3, USB × 2, USB-C"],["Control","Touch control on IFPD or remote app"],["Compatibility","Works with third-party meeting software"],["Power","DC 48 V, ≤ 150 W"],["Host Size","290 × 155 × 72 mm, 1.85 kg"],["Installation","Desktop or wall mount, one-cable PoE cameras"]]],
  ["H610-A07-i3","Intel® i3-12100 (12th Gen) OPS PC Module for Interactive Panels","OPS PC","3f25",[["i3-12100","4 cores / 8 threads"],["4.3 GHz","Turbo frequency"],["8–32 GB","DDR4 memory"],["8K60","DP output"]],[
    ["CPU","Intel i3-12100, 4 cores / 8 threads, 3.3 GHz base, up to 4.3 GHz"],["Graphics","Intel® UHD Graphics 730"],["Memory","1 × SO-DIMM DDR4, 8 / 16 / 32 GB"],["Storage","M.2 2280 SSD (PCIe / SATA)"],["Display Output","DP 8K60Hz, HDMI 2.0 4K60Hz; JAE HDMI 4K60Hz"],["Connector","JAE TX25 80-pin"],["USB","Front: 4 × USB 3.0, 2 × USB 2.0, 1 × Type-C"],["Wireless","Wi-Fi 5 / Wi-Fi 6, Bluetooth"],["Ethernet","1 × 10/100/1000 Mbps (RJ45)"],["Audio","1 × Line Out, 1 × MIC In"],["Cooling","5V dual fan heat dissipation"],["Size","195 × 180 × 30 mm"],["OS","Windows 10 / Windows 11"],["Warranty","3 years warranty and maintenance service"]]],
  ["H610-A07-i5","Intel® i5-12600K (12th Gen) OPS PC Module for Interactive Panels","OPS PC","3f25",[["i5-12600K","10 cores / 16 threads"],["4.9 GHz","Turbo frequency"],["8–32 GB","DDR4 memory"],["8K60","DP output"]],[
    ["CPU","Intel i5-12600K, 10 cores (6P + 4E) / 16 threads, 3.7 GHz base, up to 4.9 GHz, 125 W"],["Graphics","Intel® UHD Graphics 770"],["Memory","1 × SO-DIMM DDR4, 8 / 16 / 32 GB"],["Storage","M.2 2280 SSD (PCIe / SATA)"],["Display Output","DP 8K60Hz, HDMI 2.0 4K60Hz; JAE HDMI 4K60Hz"],["Connector","JAE TX25 80-pin"],["USB","Front: 4 × USB 3.0, 2 × USB 2.0, 1 × Type-C"],["Wireless","Wi-Fi 5 / Wi-Fi 6, Bluetooth"],["Ethernet","1 × 10/100/1000 Mbps (RJ45)"],["Audio","1 × Line Out, 1 × MIC In"],["Cooling","5V dual fan heat dissipation"],["Size","195 × 180 × 30 mm"],["OS","Windows 10 / Windows 11"],["Warranty","3 years warranty and maintenance service"]]],
  ["S104","Intel® 12th Gen Alder Lake-P OPS PC Module for Interactive Panels","OPS PC","s104",[["12th Gen","Intel Alder Lake-P"],["DDR5","Up to 32 GB"],["4","Displays at once"],["TPM","Secure encryption"]],[
    ["CPU","Intel® 12th Gen Alder Lake-P processor, 28 W TDP"],["Graphics","Intel® Iris® Xe Graphics"],["Memory","Dual-channel SO-DIMM DDR5-4800, max. 32 GB"],["Storage","1 × M.2 2280 NVMe / SATA SSD"],["Display Output","DP 1.4 (8K30), HDMI 1.4 (4K30), Type-C (4K60), 4 displays at once"],["JAE Connector","80-pin, HDMI 2.0 4K60 output"],["USB","2 × USB 2.0, 2 × USB 3.0, 1 × Type-C (USB 3.1)"],["Wireless","Wi-Fi 6 / Bluetooth (M.2 2230), 4G / 5G optional"],["Ethernet","1 × RJ45, 10/100/1000 Mbps"],["Security","TPM secure encryption module"],["Power Input","12–19 V DC, DC jack & JAE 80-pin"],["Size","119 × 180 × 30 mm"],["OS","Windows 11 / Linux"]]],
  ["Digital Signage Kiosk","G31 Series · G310496-G01 · 49″ Information Kiosk","Digital Signage","kios",[["49″","FHD display"],["i5","Intel 12th gen"],["8 GB / 256 GB","Memory / SSD"],["≤ 100 W","Power"]],[
    ["Display","49″, 1920 × 1080, 60 Hz"],["Brightness","350 ± 30 cd/m²"],["Contrast Ratio","1200:1 (typ.)"],["Viewing Angle","178° (H) / 178° (V)"],["Lifetime","50,000 hrs (min.)"],["CPU","Intel 12th generation i5 processor"],["Memory","8 GB RAM, 256 GB SSD"],["OS","Windows 10 (Russian)"],["Touch","Not supported"],["Glass","High-transmittance tempered glass"],["Connectivity","Wi-Fi 2.4 GHz, 1 × RJ45"],["Speakers","5 W × 2"],["Power","100–240 V, 50/60 Hz, ≤ 100 W"],["Size","1221.4 × 600 × 1400 mm (W × D × H)"],["Housing","Aluminum / metal plate"]]],
  ["Digital Writing Tablet Monitor","15.6″ Pen Display","Pen Display","wtab",[["15.6″","FHD screen"],["8192","Pressure levels"],["10","Touch points"],["5080 LPI","Pen resolution"]],[
    ["Panel","LED 15.6″, 16:9, 1920 × 1080"],["Luminance","300 cd/m²"],["Contrast Ratio","1000:1"],["Pen","Cordless, no battery, 8192 pressure levels, 5080 LPI"],["Pen Accuracy","Center ±0.41 mm / edge ±1 mm"],["Pen Tilt","50°"],["Multi Touch","Up to 10 touch (capacitive)"],["Stand Angle","15° ~ 90°"],["Input","HDMI × 1, USB × 1"],["Power","12 V 3 A"],["Size","242 × 376 × 35 mm"],["Weight","1.6 kg"],["Included","Pen, power supply, power / HDMI / USB cables, CD"]]]
];

const PAY = "Credit card, RFID membership card, QR code, NFC, Samsung Pay";
const dcF = (out, disp, pay) => [["Output Power",out],["Output Voltage","DC 150 ~ 1,000 V"],["Connector","CCS2, GB/T"],["Display",disp],["Payment",pay],["Protocol","OCPP 1.6 + JSON certified, OCPP 2.1 upgrade support"],["Efficiency","95% at full load, power factor 0.95"],["Monitoring","Internal, power module and coupler temperature, SoC, charger status"],["Protection","IP44, operates from -30°C to +50°C"],["Certification","KC safety, type approval, high-efficiency certificate"]];
const dcS = (kw, lbl, disp) => [[kw,lbl],["150–1000 V","DC output voltage"],["95%","Efficiency (full load)"],[disp,"Touch LCD"]];
const acF = (out) => [["Output",out],["Connector","C Type (SAE J1772 5-pin, Type 2)"],["Slim Design","110 mm depth — fits narrow parking spaces and walls"],["Display","8\" wide touch screen, no complex buttons"],["Accuracy","Official type certification, class 0.5 metering accuracy"],["Payment","RFID card, QR code, mobile app (free use possible), IC card"],["Protocol","OCPP 1.6"],["Protection","IP54 against dust and rain"],["Safety","Overcurrent, overvoltage, undervoltage, leakage current"],["Certification","KC safety approval, type approval"]];
const sacF = (out) => [["Output",out],["Connector","C Type (SAE J1772 5-pin, Type 2)"],["Protocol","OCPP 1.6 certified for fire prevention"],["Safety","Multi-level safety protection for the safest charging"],["Display","4.3\" LCD + LED (standby, charging, complete, check)"],["Payment","Free use, RFID card, QR, mobile app"],["Installation","Wall-mount or floor stand"],["Protection","IP54"]];
const pbF = (p, sc) => [["Output Power",p],["Output Voltage","DC 150 V ~ 1,000 V"],["Efficiency","Up to 96.5%"],["Charging Current","Max 600 A ultra-fast charging"],["Scalability",sc],["Optimisation","Efficiency and power optimisation algorithms"],["UX","Intuitive UX with swing-arm CMS"],["Remote","Cloud & web remote setup, monitoring and OTA"],["Protection","IP55, IK10 impact rating, C4-H corrosion class"],["Warranty","2 years (standard)"]];
const pmF = (p, eff) => [["Output Power",p],["Output Voltage","150 ~ 1,000 V DC"],["Efficiency",eff],["Accuracy","Voltage ≤ ±0.5%, current ≤ ±1%"],["Hot-plugging","Supported"],["Communication","CAN (500 kbps)"],["Start-up","3–5 s to required output voltage"],["Protection","Input under/overvoltage, phase unbalance, current limit, short circuit, overheating"],["Noise","< 65 dB (rated)"],["Certification","CE, UL, EMC Class B"]];
const essF = (bat, inv, pv, backup) => [["Battery",bat],["Inverter",inv],["Solar Input",pv],["Hybrid Mode","Solar / Utility / SBU priority settings"],["BMS Integration","RS485 / Wi-Fi battery monitoring"],["Smart Charging","Intelligent 3-stage charging profile"],["Protection","OVP, UVP, OCP, OTP, short circuit"],["Interface","LCD + LED status and fault display"],["Backup Time",backup],["Cycle Life","6,000 cycles"]];

const EVC = [
  { group: "DC Fast Chargers", items: [
    ["A200-E8660","DC Fast Charger · 200 kW Dual · CCS2 / GB/T","DC FAST CHARGER","86f8",dcS("200 kW","Dual output (100 kW × 2)","15\""),dcF("200 kW dual (simultaneous: 100 kW × 2)","15\" touch LCD",PAY+", Apple Pay")],
    ["A100-E8640","DC Fast Charger · 100 kW Dual · CCS2 / GB/T","DC FAST CHARGER","ff21",dcS("100 kW","Dual output (50 kW × 2)","15\""),dcF("100 kW dual (simultaneous: 50 kW × 2)","15\" touch LCD",PAY+", Apple Pay")],
    ["A050-E8420","DC Fast Charger · 50 kW Dual · CCS2 / GB/T","DC FAST CHARGER","e388",dcS("50 kW","Dual output (25 kW × 2)","12.1\""),dcF("50 kW dual (simultaneous: 25 kW × 2)","12.1\" touch LCD",PAY)],
    ["A050-E7420","DC Fast Charger · 50 kW Single · CCS2 / GB/T","DC FAST CHARGER","8376",dcS("50 kW","Single output","12.1\""),dcF("50 kW single (simultaneous: 50 kW × 1)","12.1\" touch LCD",PAY)] ]},
  { group: "AC Chargers", items: [
    ["AHA-007Y","AC Charger · 7 kW Single · 8\" touch screen","AC CHARGER","3723",[["7 kW","Output (32 A, AC 220 V)"],["110 mm","Ultra-slim depth"],["IP54","Outdoor protection"],["8\"","Wide touch screen"]],acF("Single phase AC 220 V, 32 A, 7 kW")],
    ["AHA-014Y","AC Charger · 11 kW Single · 8\" touch screen","AC CHARGER","3723",[["11 kW","Output (50 A, AC 220 V)"],["110 mm","Ultra-slim depth"],["IP54","Outdoor protection"],["8\"","Wide touch screen"]],acF("Single phase AC 220 V, 50 A, 11 kW")],
    ["Smart AC 7 kW","Smart-controlled AC Charger · 7 kW Single · Wall or stand","SMART AC CHARGER","e7db",[["7 kW","Output (32 A, AC 220 V)"],["IP54","Ingress protection"],["OCPP 1.6","Fire-prevention certified"],["4.3\"","LCD + LED status"]],sacF("Single phase AC 220 V, 32 A, 7 kW")],
    ["Smart AC 11 kW","Smart-controlled AC Charger · 11 kW Single · Wall or stand","SMART AC CHARGER","e7db",[["11 kW","Output (50 A, AC 220 V)"],["IP54","Ingress protection"],["OCPP 1.6","Fire-prevention certified"],["4.3\"","LCD + LED status"]],sacF("Single phase AC 220 V, 50 A, 11 kW")] ]},
  { group: "Charging Dispenser & Power Bank", items: [
    ["ADP-0240U","Split-type Charging Dispenser · 240 kW · CCS1","CHARGING DISPENSER","8b3e",[["240 kW","Single-channel max output"],["240 A","Max output current"],["8\"","Capacitive touch screen"],["IP44","Outdoor installation"]],
      [["Output Power","240 kW (single channel)"],["Output Voltage","DC 150 ~ 1,000 V, max 240 A"],["Connector","CCS1 (Combo 1) × 1"],["Input","DC input from AHA Power Bank"],["Cooling","Air cooling for easy maintenance"],["Display","8\" capacitive touch screen"],["Payment","Built-in RFID reader"],["Communication","4G LTE, OCPP 1.6J / 2.0.1, ISO 15118 PLC"],["Cable","5 m (6 m option)"],["Protection","IP44, connector lock, ground monitoring"]]],
    ["APB-480U","Distributed Fast-charging Power Bank · 480 kW","POWER BANK","8742",[["480 kW","Rated output power"],["96.5%","Max efficiency"],["600 A","Ultra-fast charging (max)"],["IP55","C4-H, IK10 protection"]],pbF("480 kW max, 40 kW min","Scalable power 240–800 kW, dual cabinet up to 960 kW")],
    ["APB-800U","Distributed Fast-charging Power Bank · 800 kW","POWER BANK","8742",[["800 kW","Rated output power"],["96.5%","Max efficiency"],["600 A","Ultra-fast charging (max)"],["IP55","C4-H, IK10 protection"]],pbF("800 kW max, 80 kW min","Scalable power 240–800 kW, dual cabinet up to 1.6 MW")] ]},
  { group: "Power Modules", items: [
    ["ACM-0300U","Charging Power Module for DC Fast Chargers · 30 kW","POWER MODULE","ce93",[["30 kW","Output power"],["≥ 96%","Max efficiency"],["150–1000 V","DC output voltage"],["≤ 7.5 W","Standby power"]],pmF("30 kW, max 100 A","Max ≥ 96%")],
    ["ACM-0400U","Charging Power Module for DC Fast Chargers · 40 kW","POWER MODULE","0a09",[["40 kW","Output power"],["≥ 97%","Max efficiency"],["150–1000 V","DC output voltage"],["≤ 7.5 W","Standby power"]],pmF("40 kW, max 133 A","Max ≥ 97%")] ]},
  { group: "Energy Storage (ESS)", items: [
    ["AES-040U","All-in-one ESS · 12.8V / 4.0kWh · 1.5 kVA hybrid inverter","ENERGY STORAGE","76b5",[["4.0 kWh","Battery capacity"],["1.5 kW","Built-in hybrid inverter"],["900 W","Max PV input"],["6,000","Cycle life (LiFePO4)"]],essF("LiFePO4 4S1P, 12.8V, 314 Ah","Built-in AHA 1.5 kVA hybrid inverter, 230 Vac","MPPT 30 ~ 160 Vdc, max PV 900 W","About 5.4 h at 50% load")],
    ["AES-080U","All-in-one ESS · 25.6V / 8.0kWh · 4 kVA hybrid inverter","ENERGY STORAGE","76b5",[["8.0 kWh","Battery capacity"],["4 kW","Built-in hybrid inverter"],["4,000 W","Max PV input"],["6,000","Cycle life (LiFePO4)"]],essF("LiFePO4 8S1P, 25.6V, 314 Ah","Built-in AHA 4 kVA hybrid inverter, 230 Vac","MPPT 60 ~ 500 Vdc, max PV 4,000 W","About 4.0 h at 50% load")],
    ["AES-161U","All-in-one ESS · 51.2V / 16.1kWh · 6.2 kVA hybrid inverter","ENERGY STORAGE","76b5",[["16.1 kWh","Battery capacity"],["6.2 kW","Built-in hybrid inverter"],["6,500 W","Max PV input"],["6,000","Cycle life (LiFePO4)"]],essF("LiFePO4 16S1P, 51.2V, 314 Ah","Built-in AHA 6.2 kVA hybrid inverter, 230 Vac","MPPT 60 ~ 500 Vdc, max PV 6,500 W","About 5.2 h at 50% load")] ]}
];

const apcF = (cov, power, size, weight) => [["Technology","Multi-Streamer Plasma (MSPT) + Electrostatic Collection"],["Bacteria","MRSA — 99.9% (TÜV KR21U17L-001)"],["Virus","MS2 — 99.9% (TÜV KR21P41J-001)"],["Treatment","8-stage: demister, MSPT plasma, electrostatic collector, alumina, ozone catalyst, activated carbon, UV-C, cluster ionizer"],["Ozone Emission","Less than 0.01 ppm (tested 0.00999 ppm)"],["Cluster Ion","More than 1 million ions/cm³"],["Odor Removal","Acetic acid, toluene, ammonia, formaldehyde, acetaldehyde"],["Maintenance","Washable electrostatic collector"],["Coverage",cov],["Operation","3 modes (Low, Mid, High)"],["Noise","20.8 / 25.1 / 30.6 dB(A)"],["Power",power],["Dimensions",size],["Weight",weight],["Color","Metallic White or Dark Gray"],["Certifications","CE, CB (TÜV), RoHS · Korean Disaster Safety Product, Excellent Product (PPS), Performance Certification"]];
const apcS = (m2, w) => [[m2,"Recommended area"],["99.9%","Bacteria & virus reduction"],["< 0.01 ppm","Ozone emission"],[w,"Power"]];
const PURITOPIA = [
  { group: "Air Sterilizers · Large & Mid Space", items: [
    ["APC-15000MA","Air Sterilizer · Recommended area 496 m² (5,339 ft²)","LARGE & MID SPACE","p150",apcS("496 m²","120 W"),apcF("496 m² (5,339 ft²)","120 W","450 × 1,500 × 550 mm","101.7 kg")],
    ["APC-9000MA","Air Sterilizer · Recommended area 298 m² (3,208 ft²)","LARGE & MID SPACE","p150",apcS("298 m²","90 W"),apcF("298 m² (3,208 ft²)","90 W","450 × 1,250 × 550 mm","82.2 kg")],
    ["APC-5000MA","Air Sterilizer · Recommended area 165 m² (1,776 ft²)","LARGE & MID SPACE","p150",apcS("165 m²","85 W"),apcF("165 m² (1,776 ft²)","85 W","450 × 1,000 × 550 mm","73.7 kg")],
    ["APC-2500MA","Air Sterilizer · Recommended area 99 m² (1,066 ft²)","LARGE & MID SPACE","p025",apcS("99 m²","40 W"),
      [["Technology","Multi-Streamer Plasma (MSPT) + Electrostatic Collection"],["Bacteria","MRSA — 99.9% (KCL CT22-031498E)"],["Virus","MS2 — 99.9% (KCL CT22-003012E)"],["Treatment","8-stage: demister, MSPT plasma, electrostatic collector, alumina, ozone catalyst, activated carbon, UV-C, cluster ionizer"],["Ozone Emission","Less than 0.01 ppm"],["Cluster Ion","More than 1 million ions/cm³"],["Odor Removal","Acetic acid, toluene, ammonia, formaldehyde, acetaldehyde"],["Maintenance","Washable electrostatic collector"],["Coverage","99 m² (1,066 ft²)"],["Operation","3 modes (Low, Mid, High)"],["Power","40 W"],["Dimensions","270 × 580.5 × 270 mm"],["Weight","14 kg"],["Color","Metallic White or Dark Gray"],["Certifications","CE, CB (TÜV), RoHS · Korean GA Air Sterilizer Certification, Disaster Safety Product, Excellent Product (PPS)"]]] ]},
  { group: "Small Space & Air Purifier", items: [
    ["APC-1000MA","Air Sterilizer · Recommended area 33 m² (355 ft²)","SMALL SPACE","p010",[["33 m²","Recommended area"],["99.9%","Bacteria & virus reduction"],["≤ 35 dB","Noise level"],["15 W","Power"]],
      [["Technology","Multi-Streamer Plasma (MSPT) + Electrostatic Collection"],["Bacteria","MRSA — 99.9% (KCL CT22-093187E)"],["Virus","Phi-X174 — 99.9% (KCL CT22-093188E)"],["Treatment","8-stage: pre-filter, MSPT plasma, electrostatic collector, alumina, ozone catalyst, activated carbon, UV-C, cluster ionizer"],["Ozone Emission","Less than 0.05 ppm"],["Cluster Ion","More than 1 million ions/cm³"],["Coverage","33 m² (355 ft²)"],["Operation","3 modes (Low, Mid, High)"],["Noise","≤ 35 dB"],["Power","15 W, DC 24 V adapter"],["Dimensions","260 × 605 × 260 mm"],["Weight","6 kg"],["Color","White & Champagne Gold"],["Certifications","Korean Disaster Safety Product Certification"]]],
    ["APF-500E","Air Purifier · H13 HEPA · Coverage up to 48 m²","AIR PURIFIER","pf50",[["H13 HEPA","Captures PM2.5"],["48 m²","Coverage area"],["400 m³/h","CADR"],["26 W","Rated power"]],
      [["Filter","H13 HEPA, 4,000 h service life, 4-LED filter indicator"],["CADR","400 m³/h (particles)"],["Coverage","48 m²"],["Removes","Pollen, dust, smoke, PM2.5, formaldehyde"],["Auto Mode","Built-in dust sensor adjusts fan speed"],["UV + Ion","Built-in UV lamp, negative ions > 3 million/cm³"],["Ozone","≤ 0.01 ppm"],["Noise","≤ 60 dB(A) (speed 4)"],["Fan Speeds","Sleep → Level 2 → Level 3 → Auto"],["Controls","Touch buttons, IR remote, air-quality ring light, child lock"],["Power","26 W (standby ≤ 1 W), 110–240 VAC"],["Size","276 × 276 × 570 mm"],["Weight","6.5 kg net / 8 kg gross"]]] ]},
  { group: "Medical Oxygen Concentrator", items: [
    ["AOG-0050","Medical Oxygen Concentrator · PSA · up to 5 L/min","OXYGEN CONCENTRATOR","og50",[["93 ± 3%","O₂ concentration"],["0.5–5 L/min","Flow range"],["H13 HEPA","3-stage filtration"],["53.1 dB","Noise level"]],
      [["Method","Pressure swing adsorption (PSA), 2 Li-LSX zeolite towers"],["O₂ Concentration","93 ± 3 vol% (minimum 90 vol%)"],["Flow Range","0.5–5.0 L/min (needle valve)"],["Max. Outlet Pressure","22.4 kPa"],["Filtration","Pre-filter, H13 HEPA (≥ 99.95%, EN 1822), 0.45 µm outlet filter"],["O₂ Monitoring","Measured every second, 3-level display with low-oxygen alarm"],["Safety","Power-failure alarm (every 16 s), auto restart, overheat shutdown, pressure alarm"],["Warm-up","Within 5 minutes"],["Noise","53.1 dB"],["Display","O₂ %, flow, run time / timer / filter hours; timer 1–12 h"],["Power","AC 220 V, 60 Hz, 600 VA"],["Housing","Stainless steel, easy to disinfect"],["Dimensions","530 × 660 × 355 mm"],["Weight","36.3 kg"],["Classification","Korean Class 2 medical device · Patents KR 10-2751203, KR 10-2692261"],["Note","Medical device — use as prescribed by a physician"]]] ]}
];
