// Sprach Café picture book: 50 pictures = 100 pages.
// Each picture: the German question and answer, the English for both, the close-up
// (z = [zoom, x, y, turn] on the 400 x 300 drawing; turn is optional, in degrees),
// and the drawing itself. All drawings are original.
var BOOK = [

/* 1 */ { q: 'Ist das eine Katze?', qEn: 'Is that a cat?', a: 'Das ist eine Fledermaus.', aEn: 'No! It’s a bat.', z: [3.3, 200, 99], svg: `
<rect width="400" height="300" fill="#1A1128"/>
<circle cx="322" cy="58" r="30" fill="#FFD447"/>
<g fill="#FFFDF8"><circle cx="60" cy="50" r="2.5"/><circle cx="110" cy="252" r="2"/><circle cx="350" cy="206" r="2.5"/><circle cx="268" cy="272" r="2"/><circle cx="36" cy="236" r="2"/></g>
<g fill="#5B16D0"><path d="M200 162 60 108c12 26 4 52-14 80 22-16 42-12 58 8 14-22 34-26 52-6 10-16 26-20 44-12z"/><path d="M200 162 340 108c-12 26-4 52 14 80-22-16-42-12-58 8-14-22-34-26-52-6-10-16-26-20-44-12z"/></g>
<g fill="#8B4DF5"><ellipse cx="200" cy="178" rx="28" ry="40"/><path d="M170 108 176 64l24 32zM230 108l-6-44-24 32z"/><circle cx="200" cy="122" r="34"/></g>
<path d="M178 98l2-20 11 15zM222 98l-2-20-11 15z" fill="#5B16D0"/>
<circle cx="187" cy="120" r="6.5" fill="#FFFDF8"/><circle cx="213" cy="120" r="6.5" fill="#FFFDF8"/><circle cx="188" cy="121" r="2.8" fill="#1E1530"/><circle cx="212" cy="121" r="2.8" fill="#1E1530"/>
<path d="M196 132h8l-4 5z" fill="#FFD447"/><path d="M200 137c-3 5-8 5-10 2M200 137c3 5 8 5 10 2" fill="none" stroke="#1E1530" stroke-width="1.8" stroke-linecap="round"/>` },

/* 2 */ { q: 'Ist das ein Zebra?', qEn: 'Is that a zebra?', a: 'Das ist ein Zebrastreifen.', aEn: 'No! It’s a zebra crossing.', z: [3.4, 200, 160], svg: `
<rect width="400" height="300" fill="#ECE3D2"/><rect x="70" width="260" height="300" fill="#1E1530"/>
<rect x="62" width="8" height="300" fill="#CDC2AE"/><rect x="330" width="8" height="300" fill="#CDC2AE"/>
<g fill="#F4A300"><rect x="197" width="6" height="34"/><rect x="197" y="52" width="6" height="34"/><rect x="197" y="234" width="6" height="34"/><rect x="197" y="286" width="6" height="14"/></g>
<g fill="#FFFDF8"><rect x="87" y="105" width="22" height="110"/><rect x="121" y="105" width="22" height="110"/><rect x="155" y="105" width="22" height="110"/><rect x="189" y="105" width="22" height="110"/><rect x="223" y="105" width="22" height="110"/><rect x="257" y="105" width="22" height="110"/><rect x="291" y="105" width="22" height="110"/></g>
<circle cx="30" cy="62" r="21" fill="#2F9E6E"/><circle cx="24" cy="56" r="8" fill="#7CC49A"/><circle cx="370" cy="238" r="21" fill="#2F9E6E"/><circle cx="364" cy="232" r="8" fill="#7CC49A"/>` },

/* 3 */ { q: 'Ist das eine Schlange?', qEn: 'Is that a snake?', a: 'Das ist dein Kaffee.', aEn: 'No! It’s your coffee.', z: [3.2, 200, 82], svg: `
<rect width="400" height="300" fill="#5B16D0"/><rect y="250" width="400" height="50" fill="#1E1530"/>
<ellipse cx="200" cy="250" rx="92" ry="11" fill="#8B4DF5"/>
<path d="M252 182c28 0 28 38 0 38" fill="none" stroke="#FFFDF8" stroke-width="10"/>
<path d="M148 170h104v30a52 46 0 0 1-104 0z" fill="#FFFDF8"/><ellipse cx="200" cy="170" rx="52" ry="9" fill="#1E1530"/>
<g fill="none" stroke="#FFD447" stroke-linecap="round"><path d="M200 158c-40-14 40-36 0-50s40-36 0-52c-18-10-6-30 4-38" stroke-width="13"/><path d="M168 158c-8-8 6-14 0-24M232 158c8-8-6-14 0-24" stroke-width="6" opacity=".55"/></g>` },

/* 4 */ { q: 'Ist das die Sonne?', qEn: 'Is that the sun?', a: 'Das ist ein Spiegelei.', aEn: 'No! It’s a fried egg.', z: [4, 178, 146], svg: `
<rect width="400" height="300" fill="#ECE3D2"/><rect x="290" y="136" width="130" height="32" rx="10" fill="#5A5268"/>
<circle cx="185" cy="152" r="118" fill="#5A5268"/><circle cx="185" cy="152" r="106" fill="#1E1530"/>
<path d="M182 76c34-6 68 14 76 46 8 30-8 66-38 82-32 16-74 12-98-12-24-26-26-66-6-92 16-20 40-22 66-24z" fill="#FFFDF8"/>
<circle cx="178" cy="146" r="27" fill="#FFD447"/><path d="M163 138a17 17 0 0 1 12-9" fill="none" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>` },

/* 5 */ { q: 'Ist das ein Berg?', qEn: 'Is that a mountain?', a: 'Das ist ein Zelt.', aEn: 'No! It’s a tent.', z: [3, 200, 100], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="238" width="400" height="62" fill="#2F9E6E"/>
<circle cx="62" cy="58" r="26" fill="#FFD447"/>
<path d="M200 70 88 240h224z" fill="#8B4DF5"/><path d="M200 70v170h112z" fill="#5B16D0"/>
<path d="M200 162l-30 78h60z" fill="#1E1530"/>
<path d="M88 240l-30 16M312 240l30 16" stroke="#1E1530" stroke-width="3" stroke-linecap="round"/>
<rect x="318" y="196" width="8" height="44" fill="#8B5E3C"/><circle cx="322" cy="186" r="24" fill="#1F7A54"/>` },

/* 6 */ { q: 'Ist das ein Baum?', qEn: 'Is that a tree?', a: 'Das ist Brokkoli.', aEn: 'No! It’s broccoli.', z: [2, 200, 138], svg: `
<rect width="400" height="300" fill="#ECE3D2"/><circle cx="200" cy="150" r="138" fill="#FFFDF8"/>
<rect x="188" y="146" width="24" height="74" rx="9" fill="#7CC49A"/>
<g fill="#2F9E6E"><circle cx="200" cy="112" r="34"/><circle cx="165" cy="128" r="26"/><circle cx="235" cy="128" r="26"/><circle cx="180" cy="94" r="24"/><circle cx="222" cy="94" r="24"/></g>
<g fill="#1F7A54"><circle cx="186" cy="100" r="5"/><circle cx="214" cy="118" r="5"/><circle cx="168" cy="132" r="4"/><circle cx="232" cy="126" r="4"/></g>
<g fill="#5A5268"><rect x="352" y="120" width="8" height="150" rx="4"/><rect x="344" y="60" width="4" height="50" rx="2"/><rect x="354" y="60" width="4" height="50" rx="2"/><rect x="364" y="60" width="4" height="50" rx="2"/><rect x="344" y="104" width="24" height="18" rx="6"/></g>` },

/* 7 */ { q: 'Ist das eine Wolke?', qEn: 'Is that a cloud?', a: 'Das ist ein Schaf.', aEn: 'No! It’s a sheep.', z: [2.6, 250, 118], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><ellipse cx="200" cy="332" rx="330" ry="130" fill="#2F9E6E"/>
<g fill="#1E1530"><rect x="205" y="186" width="10" height="38" rx="4"/><rect x="235" y="190" width="10" height="38" rx="4"/><rect x="270" y="190" width="10" height="38" rx="4"/><rect x="296" y="184" width="10" height="38" rx="4"/></g>
<g fill="#FFFDF8"><circle cx="190" cy="140" r="40"/><circle cx="235" cy="115" r="45"/><circle cx="285" cy="130" r="42"/><circle cx="260" cy="160" r="40"/><circle cx="215" cy="165" r="35"/><circle cx="310" cy="155" r="30"/></g>
<ellipse cx="145" cy="152" rx="22" ry="27" fill="#1E1530"/><ellipse cx="160" cy="130" rx="12" ry="6" fill="#1E1530" transform="rotate(-30 160 130)"/>
<circle cx="138" cy="146" r="4" fill="#FFFDF8"/>` },

/* 8 */ { q: 'Ist das ein Bleistift?', qEn: 'Is that a pencil?', a: 'Das ist eine Rakete.', aEn: 'No! It’s a rocket.', z: [3.2, 200, 80], svg: `
<rect width="400" height="300" fill="#1A1128"/>
<g fill="#FFFDF8"><circle cx="60" cy="60" r="2.5"/><circle cx="100" cy="180" r="2"/><circle cx="320" cy="200" r="2.5"/><circle cx="50" cy="250" r="2"/><circle cx="300" cy="30" r="2"/><circle cx="360" cy="270" r="2"/></g>
<circle cx="332" cy="84" r="24" fill="#8B4DF5"/><ellipse cx="332" cy="84" rx="38" ry="7" fill="none" stroke="#F29BB8" stroke-width="4"/>
<path d="M180 235h40l-20 55z" fill="#F4A300"/><path d="M190 235h20l-10 30z" fill="#FFD447"/>
<path d="M170 195l-36 56 36-14zM230 195l36 56-36-14z" fill="#E5533D"/>
<rect x="170" y="95" width="60" height="142" fill="#FFD447"/><rect x="170" y="95" width="14" height="142" fill="#F4A300"/><rect x="216" y="95" width="14" height="142" fill="#F4A300"/>
<path d="M170 95h60l-30-60z" fill="#E8C9A0"/><path d="M191 53h18l-9-18z" fill="#1E1530"/>
<circle cx="200" cy="168" r="16" fill="#8CC8EE" stroke="#FFFDF8" stroke-width="5"/>` },

/* 9 */ { q: 'Ist das eine Birne?', qEn: 'Is that a pear?', a: 'Das ist eine Glühbirne.', aEn: 'No! It’s a light bulb.', z: [2.4, 200, 180], svg: `
<rect width="400" height="300" fill="#1A1128"/><rect width="400" height="18" fill="#5A5268"/>
<rect x="197" y="18" width="6" height="62" fill="#5A5268"/>
<rect x="182" y="78" width="36" height="34" rx="5" fill="#5A5268"/><path d="M182 90h36M182 100h36" stroke="#1E1530" stroke-width="2.5"/>
<path d="M182 112c0 28-37 38-37 78a55 55 0 0 0 110 0c0-40-37-50-37-78z" fill="#FFD447"/>
<path d="M163 190a38 38 0 0 0 16 30" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round" opacity=".8"/>
<g stroke="#FFD447" stroke-width="5" stroke-linecap="round"><path d="M288 190h20M262 252l14 14M200 276v18M138 252l-14 14M112 190H92"/></g>` },

/* 10 */ { q: 'Ist das eine Leiter?', qEn: 'Is that a ladder?', a: 'Das sind Schienen.', aEn: 'No! They’re train tracks.', z: [2.6, 200, 215], svg: `
<rect width="400" height="300" fill="#2F9E6E"/><rect x="150" width="100" height="300" fill="#CDC2AE"/>
<g fill="#8B5E3C"><rect x="150" y="6" width="100" height="12"/><rect x="150" y="40" width="100" height="12"/><rect x="150" y="74" width="100" height="12"/><rect x="150" y="108" width="100" height="12"/><rect x="150" y="142" width="100" height="12"/><rect x="150" y="176" width="100" height="12"/><rect x="150" y="210" width="100" height="12"/><rect x="150" y="244" width="100" height="12"/><rect x="150" y="278" width="100" height="12"/></g>
<rect x="165" width="8" height="300" fill="#5A5268"/><rect x="227" width="8" height="300" fill="#5A5268"/>
<rect x="142" y="8" width="116" height="118" rx="22" fill="#E5533D"/><rect x="158" y="24" width="84" height="40" rx="8" fill="#8CC8EE"/><circle cx="200" cy="96" r="14" fill="#1E1530"/>
<circle cx="200" cy="96" r="7" fill="#5A5268"/>
<g fill="#1F7A54"><circle cx="60" cy="80" r="26"/><circle cx="340" cy="200" r="26"/><circle cx="70" cy="232" r="26"/><circle cx="330" cy="60" r="26"/></g>` },

/* 11 */ { q: 'Ist das der Mond?', qEn: 'Is that the moon?', a: 'Das ist Käse.', aEn: 'No! It’s cheese.', z: [2.4, 160, 112], svg: `
<rect width="400" height="300" fill="#1A1128"/><rect y="236" width="400" height="64" fill="#8B5E3C"/>
<ellipse cx="200" cy="240" rx="160" ry="16" fill="#ECE3D2"/>
<circle cx="190" cy="140" r="92" fill="#FFD447"/>
<g fill="#F4A300"><circle cx="160" cy="110" r="14"/><circle cx="205" cy="150" r="18"/><circle cx="150" cy="165" r="9"/><circle cx="225" cy="95" r="10"/><circle cx="185" cy="75" r="7"/><circle cx="120" cy="130" r="8"/><circle cx="170" cy="205" r="10"/></g>
<path d="M246 186l56-38v72z" fill="#1A1128"/>
<ellipse cx="336" cy="222" rx="24" ry="14" fill="#5A5268"/><circle cx="318" cy="208" r="8" fill="#5A5268"/><circle cx="316" cy="207" r="4" fill="#F29BB8"/><circle cx="314" cy="222" r="2" fill="#1E1530"/>
<path d="M360 222c16 0 18-14 30-10" fill="none" stroke="#5A5268" stroke-width="3" stroke-linecap="round"/>` },

/* 12 */ { q: 'Ist das ein Schmetterling?', qEn: 'Is that a butterfly?', a: 'Das ist eine Fliege.', aEn: 'No! It’s a bow tie.', z: [2.6, 200, 150], svg: `
<rect width="400" height="300" fill="#FFFDF8"/>
<rect x="165" width="70" height="90" fill="#F2C9A0"/><ellipse cx="200" cy="-8" rx="88" ry="80" fill="#F2C9A0"/>
<path d="M172 34c14 16 42 16 56 0" fill="none" stroke="#1E1530" stroke-width="4" stroke-linecap="round"/>
<rect x="92" y="88" width="24" height="212" fill="#8B4DF5"/><rect x="284" y="88" width="24" height="212" fill="#8B4DF5"/>
<path d="M200 150l-66-36v72zM200 150l66-36v72z" fill="#E5533D" stroke="#E5533D" stroke-width="8" stroke-linejoin="round"/>
<g fill="#FFFDF8"><circle cx="152" cy="138" r="5"/><circle cx="160" cy="162" r="5"/><circle cx="248" cy="138" r="5"/><circle cx="240" cy="162" r="5"/></g>
<rect x="188" y="134" width="24" height="32" rx="7" fill="#B93C2A"/>
<circle cx="200" cy="222" r="6" fill="#CDC2AE"/><circle cx="200" cy="262" r="6" fill="#CDC2AE"/>` },

/* 13 */ { q: 'Ist das ein Pilz?', qEn: 'Is that a mushroom?', a: 'Das ist ein Regenschirm.', aEn: 'No! It’s an umbrella.', z: [2, 200, 105], svg: `
<rect width="400" height="300" fill="#8CC8EE"/>
<ellipse cx="200" cy="274" rx="120" ry="12" fill="#6FB6E8"/>
<rect x="194" y="118" width="12" height="100" fill="#ECE3D2"/>
<path d="M200 216v16a15 15 0 0 1-30 0" fill="none" stroke="#E5533D" stroke-width="10" stroke-linecap="round"/>
<path d="M110 120a90 90 0 0 1 180 0z" fill="#E5533D"/>
<g fill="#FFFDF8"><circle cx="160" cy="82" r="10"/><circle cx="205" cy="60" r="12"/><circle cx="246" cy="92" r="9"/><circle cx="186" cy="104" r="7"/></g>
<g stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"><path d="M40 40l-6 16M70 110l-6 16M30 170l-6 16M80 220l-6 16M340 30l-6 16M372 96l-6 16M330 160l-6 16M366 220l-6 16M130 206l-6 16M266 200l-6 16"/></g>` },

/* 14 */ { q: 'Ist das eine Mauer?', qEn: 'Is that a wall?', a: 'Das ist eine Giraffe.', aEn: 'No! It’s a giraffe.', z: [3.4, 200, 215], svg: `
<rect width="400" height="300" fill="#8CC8EE"/>
<rect x="140" y="92" width="120" height="208" fill="#FFD447"/>
<g fill="#8B5E3C"><rect x="150" y="112" width="40" height="34" rx="8"/><rect x="198" y="108" width="52" height="30" rx="8"/><rect x="150" y="154" width="30" height="40" rx="8"/><rect x="188" y="146" width="34" height="36" rx="8"/><rect x="230" y="146" width="22" height="42" rx="8"/><rect x="150" y="202" width="48" height="34" rx="8"/><rect x="206" y="190" width="46" height="38" rx="8"/><rect x="152" y="244" width="36" height="40" rx="8"/><rect x="196" y="236" width="30" height="46" rx="8"/><rect x="234" y="236" width="18" height="40" rx="8"/></g>
<rect x="180" y="8" width="8" height="28" fill="#FFD447"/><rect x="212" y="8" width="8" height="28" fill="#FFD447"/><circle cx="184" cy="8" r="7" fill="#8B5E3C"/><circle cx="216" cy="8" r="7" fill="#8B5E3C"/>
<ellipse cx="132" cy="48" rx="20" ry="9" fill="#FFD447" transform="rotate(-20 132 48)"/><ellipse cx="268" cy="48" rx="20" ry="9" fill="#FFD447" transform="rotate(20 268 48)"/>
<ellipse cx="200" cy="62" rx="62" ry="44" fill="#FFD447"/><ellipse cx="200" cy="84" rx="40" ry="22" fill="#F4A300"/>
<circle cx="172" cy="52" r="7" fill="#1E1530"/><circle cx="228" cy="52" r="7" fill="#1E1530"/><circle cx="174" cy="50" r="2.5" fill="#FFFDF8"/><circle cx="230" cy="50" r="2.5" fill="#FFFDF8"/>
<circle cx="188" cy="86" r="3.5" fill="#8B5E3C"/><circle cx="212" cy="86" r="3.5" fill="#8B5E3C"/>` },

/* 15 */ { q: 'Ist das ein Stern?', qEn: 'Is that a star?', a: 'Das ist ein Seestern.', aEn: 'No! It’s a starfish.', z: [1.9, 200, 140], svg: `
<rect width="400" height="300" fill="#1B3A6B"/><path d="M0 262c60-14 120 8 200-4s140-8 200 2v40H0z" fill="#ECE3D2"/>
<path d="M200 62l20 50.500 54.200 3.400-41.900 34.600 13.500 52.600L200 174l-45.800 29.100 13.500-52.600-41.900-34.600 54.200-3.400z" fill="#F4A300" stroke="#F4A300" stroke-width="14" stroke-linejoin="round"/>
<g fill="#FFD447"><circle cx="200" cy="92" r="4"/><circle cx="200" cy="140" r="6"/><circle cx="244" cy="122" r="4"/><circle cx="156" cy="122" r="4"/><circle cx="228" cy="176" r="4"/><circle cx="172" cy="176" r="4"/><circle cx="200" cy="116" r="3"/><circle cx="222" cy="140" r="3"/><circle cx="178" cy="140" r="3"/></g>
<g fill="none" stroke="#2F9E6E" stroke-width="9" stroke-linecap="round"><path d="M48 268c-14-30 14-50 0-80s12-40 4-60M352 268c14-30-14-50 0-80s-12-40-4-60"/></g>
<g fill="none" stroke="#FFFDF8" stroke-width="2.5"><circle cx="330" cy="60" r="9"/><circle cx="348" cy="30" r="6"/><circle cx="62" cy="50" r="8"/></g>` },

/* 16 */ { q: 'Ist das Schokolade?', qEn: 'Is that chocolate?', a: 'Das ist eine Tür.', aEn: 'No! It’s a door.', z: [3.4, 192, 150], svg: `
<rect width="400" height="300" fill="#F5EFE4"/><rect y="282" width="400" height="18" fill="#5A5268"/>
<rect x="125" y="30" width="150" height="252" rx="4" fill="#8B5E3C"/>
<g fill="#6E4729"><rect x="140" y="46" width="54" height="66" rx="4"/><rect x="206" y="46" width="54" height="66" rx="4"/><rect x="140" y="124" width="54" height="66" rx="4"/><rect x="206" y="124" width="54" height="66" rx="4"/><rect x="140" y="202" width="54" height="66" rx="4"/><rect x="206" y="202" width="54" height="66" rx="4"/></g>
<g fill="#A0714B"><rect x="146" y="52" width="42" height="8" rx="3"/><rect x="212" y="52" width="42" height="8" rx="3"/><rect x="146" y="130" width="42" height="8" rx="3"/><rect x="212" y="130" width="42" height="8" rx="3"/><rect x="146" y="208" width="42" height="8" rx="3"/><rect x="212" y="208" width="42" height="8" rx="3"/></g>
<circle cx="268" cy="160" r="5" fill="#FFD447"/>
<rect x="178" y="6" width="44" height="18" rx="4" fill="#1E1530"/><path d="M193 10h14M200 10v10" stroke="#FFD447" stroke-width="3" stroke-linecap="round"/>
<rect x="110" y="276" width="180" height="10" rx="3" fill="#E5533D"/>
<rect x="320" y="150" width="50" height="132" rx="6" fill="#2F9E6E"/><circle cx="345" cy="130" r="34" fill="#1F7A54"/>` },

/* 17 */ { q: 'Ist das ein Igel?', qEn: 'Is that a hedgehog?', a: 'Das ist eine Bürste.', aEn: 'No! It’s a hairbrush.', z: [2.1, 160, 140], svg: `
<rect width="400" height="300" fill="#ECE3D2"/>
<g stroke="#1E1530" stroke-width="5" stroke-linecap="round"><path d="M92 152l-12-50M108 146l-9-54M124 142l-7-56M140 139l-4-58M156 138l-2-60M172 137v-60M188 138l2-60M204 139l4-58M220 142l7-56M236 146l9-54M250 152l12-50"/></g>
<ellipse cx="172" cy="172" rx="96" ry="46" fill="#8B5E3C"/><ellipse cx="172" cy="182" rx="80" ry="26" fill="#6E4729"/>
<rect x="258" y="158" width="130" height="30" rx="15" fill="#8B5E3C"/>
<circle cx="340" cy="66" r="34" fill="#8CC8EE" stroke="#8B4DF5" stroke-width="8"/><rect x="334" y="100" width="12" height="34" rx="5" fill="#8B4DF5"/>
<path d="M324 54l14-12" stroke="#FFFDF8" stroke-width="4" stroke-linecap="round"/>` },

/* 18 */ { q: 'Ist das ein Donut?', qEn: 'Is that a doughnut?', a: 'Das ist ein Rettungsring.', aEn: 'No! It’s a lifebuoy.', z: [2.2, 200, 160], svg: `
<rect width="400" height="300" fill="#6FB6E8"/>
<g fill="none" stroke="#8CC8EE" stroke-width="4" stroke-linecap="round"><path d="M20 50c10-8 20-8 30 0s20 8 30 0M40 250c10-8 20-8 30 0s20 8 30 0M240 272c10-8 20-8 30 0s20 8 30 0M250 40c10-8 20-8 30 0s20 8 30 0"/></g>
<ellipse cx="200" cy="170" rx="74" ry="66" fill="#3D7CC9" opacity=".45"/>
<circle cx="200" cy="160" r="51" fill="none" stroke="#FFFDF8" stroke-width="38"/>
<circle cx="200" cy="160" r="51" fill="none" stroke="#E5533D" stroke-width="38" stroke-dasharray="40 40.1" transform="rotate(25 200 160)"/>
<rect x="338" width="62" height="300" fill="#8B5E3C"/><path d="M338 60h62M338 130h62M338 200h62M338 270h62" stroke="#6E4729" stroke-width="3"/>
<rect x="326" y="96" width="18" height="60" rx="4" fill="#6E4729"/>
<path d="M40 180c14-12 30-12 42 0-12 12-28 12-42 0zM40 180l-14-10v20z" fill="#F4A300"/>` },

/* 19 */ { q: 'Ist das ein Wurm?', qEn: 'Is that a worm?', a: 'Das sind Spaghetti.', aEn: 'No! It’s spaghetti.', z: [3.4, 64, 255], svg: `
<rect width="400" height="300" fill="#8B5E3C"/>
<circle cx="235" cy="140" r="112" fill="#FFFDF8"/><circle cx="235" cy="140" r="86" fill="none" stroke="#ECE3D2" stroke-width="3"/>
<ellipse cx="235" cy="142" rx="72" ry="56" fill="#F0D58A"/>
<g fill="none" stroke="#E0B95E" stroke-width="6" stroke-linecap="round"><path d="M176 140c10-40 100-50 118-4M184 164c30 34 90 30 104-8M200 112c20 30 60 44 86 20M192 150c24-20 40 30 70 6M214 182c16-16 40-16 52 0"/></g>
<path d="M204 132c6-24 58-28 68-4s-14 38-38 34-36-10-30-30z" fill="#E5533D"/>
<ellipse cx="240" cy="134" rx="13" ry="6" fill="#2F9E6E" transform="rotate(-25 240 134)"/>
<path d="M22 270c10-18 22 8 34-8s20 6 30-10 14-4 22-14" fill="none" stroke="#F0D58A" stroke-width="9" stroke-linecap="round"/>
<g fill="#CDC2AE"><rect x="368" y="130" width="8" height="150" rx="4"/><rect x="360" y="64" width="4" height="50" rx="2"/><rect x="370" y="64" width="4" height="50" rx="2"/><rect x="380" y="64" width="4" height="50" rx="2"/><rect x="360" y="108" width="24" height="24" rx="6"/></g>` },

/* 20 */ { q: 'Ist das eine Maus?', qEn: 'Is that a mouse?', a: 'Das ist eine Computermaus.', aEn: 'No! It’s a computer mouse.', z: [3.2, 252, 196], svg: `
<rect width="400" height="300" fill="#F5EFE4"/><rect y="220" width="400" height="80" fill="#8B5E3C"/>
<rect x="40" y="60" width="150" height="104" rx="8" fill="#1E1530"/><rect x="49" y="69" width="132" height="86" rx="3" fill="#8CC8EE"/>
<path d="M62 90h60M62 106h90M62 122h40" stroke="#FFFDF8" stroke-width="6" stroke-linecap="round"/>
<rect x="108" y="164" width="14" height="46" fill="#5A5268"/><rect x="82" y="208" width="66" height="12" rx="4" fill="#5A5268"/>
<path d="M228 213c-14 4-18-10-32-6s-18 12-48 8" fill="none" stroke="#1E1530" stroke-width="3.5" stroke-linecap="round"/>
<path d="M225 220c0-30 18-42 40-42s40 12 40 42z" fill="#5A5268"/>
<path d="M284 190c6 5 10 12 12 20" fill="none" stroke="#8A8298" stroke-width="3" stroke-linecap="round"/>
<rect x="338" y="190" width="34" height="30" rx="4" fill="#E5533D"/><path d="M355 190c-20-20-20-44-6-60 4 20 14 30 6 60zM355 190c20-16 24-36 14-54-8 16-18 26-14 54z" fill="#2F9E6E"/>` },

/* 21 */ { q: 'Ist das eine Burg?', qEn: 'Is that a castle?', a: 'Das ist eine Sandburg.', aEn: 'No! It’s a sandcastle.', z: [3, 200, 98], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="150" width="400" height="40" fill="#3D7CC9"/><rect y="186" width="400" height="114" fill="#F0D9A8"/>
<circle cx="60" cy="52" r="24" fill="#FFD447"/>
<ellipse cx="200" cy="262" rx="130" ry="20" fill="#D9B27E"/>
<g fill="#E8C9A0"><rect x="118" y="132" width="44" height="128"/><rect x="238" y="132" width="44" height="128"/><path d="M114 120h14v14h-14zM133 120h14v14h-14zM152 120h14v14h-14zM234 120h14v14h-14zM253 120h14v14h-14zM272 120h14v14h-14z"/></g>
<rect x="150" y="176" width="100" height="84" fill="#D9B27E"/>
<g fill="#E8C9A0"><rect x="170" y="92" width="60" height="168"/><path d="M166 80h16v14h-16zM192 80h16v14h-16zM218 80h16v14h-16z"/></g>
<g fill="#8B5E3C"><rect x="194" y="116" width="12" height="22" rx="6"/><rect x="135" y="156" width="10" height="18" rx="5"/><rect x="255" y="156" width="10" height="18" rx="5"/><path d="M184 260v-34a16 16 0 0 1 32 0v34z"/><rect x="198" y="50" width="4" height="32"/></g>
<path d="M202 50l26 9-26 9z" fill="#E5533D"/>
<path d="M310 214h46l-7 46h-32z" fill="#E5533D"/><path d="M313 216c4-26 36-26 40 0" fill="none" stroke="#B93C2A" stroke-width="4"/>
<g fill="#8B4DF5" transform="rotate(-20 65 230)"><rect x="62" y="200" width="7" height="50" rx="3"/><path d="M53 246h26v18a13 13 0 0 1-26 0z"/></g>` },

/* 22 */ { q: 'Ist das ein Hai?', qEn: 'Is that a shark?', a: 'Das ist ein Segelboot.', aEn: 'No! It’s a sailing boat.', z: [3, 226, 106], svg: `
<rect width="400" height="300" fill="#1B3A6B"/><rect width="400" height="44" fill="#8CC8EE"/>
<circle cx="330" cy="30" r="16" fill="#FFD447"/><rect y="44" width="400" height="4" fill="#3D7CC9"/>
<g fill="none" stroke="#3D7CC9" stroke-width="4" stroke-linecap="round"><path d="M30 92c10-8 20-8 30 0s20 8 30 0M300 112c10-8 20-8 30 0s20 8 30 0M40 200c10-8 20-8 30 0s20 8 30 0M290 240c10-8 20-8 30 0s20 8 30 0M130 270c10-8 20-8 30 0s20 8 30 0M164 152c8-6 16-6 24 0M258 150c8-6 16-6 24 0M262 84c8-6 16-6 24 0"/></g>
<path d="M146 190h118l-16 34h-86z" fill="#E5533D"/><path d="M151 200h108" stroke="#FFFDF8" stroke-width="4"/>
<path d="M200 66c26 30 46 72 52 122h-52z" fill="#9AA0B4"/>
<rect x="258" y="166" width="3" height="24" fill="#FFFDF8"/><path d="M261 166l16 6-16 6z" fill="#FFD447"/>
<circle cx="176" cy="178" r="8" fill="#F2C9A0"/><rect x="168" y="185" width="16" height="6" fill="#FFD447"/>` },

/* 23 */ { q: 'Ist das eine Brille?', qEn: 'Is that a pair of glasses?', a: 'Das ist eine Eule.', aEn: 'No! It’s an owl.', z: [3.6, 200, 114], svg: `
<rect width="400" height="300" fill="#1B3A6B"/>
<circle cx="340" cy="54" r="26" fill="#FFD447"/>
<g fill="#FFFDF8"><circle cx="50" cy="40" r="2.5"/><circle cx="84" cy="120" r="2"/><circle cx="312" cy="150" r="2"/><circle cx="364" cy="204" r="2.5"/><circle cx="40" cy="196" r="2"/></g>
<rect x="30" y="252" width="340" height="14" rx="7" fill="#6E4729"/>
<ellipse cx="66" cy="244" rx="20" ry="8" fill="#2F9E6E" transform="rotate(-20 66 244)"/><ellipse cx="338" cy="246" rx="20" ry="8" fill="#2F9E6E" transform="rotate(20 338 246)"/>
<path d="M128 96l8-50 38 26zM272 96l-8-50-38 26z" fill="#6E4729"/>
<ellipse cx="200" cy="160" rx="86" ry="100" fill="#8B5E3C"/>
<ellipse cx="120" cy="188" rx="18" ry="52" fill="#6E4729" transform="rotate(8 120 188)"/><ellipse cx="280" cy="188" rx="18" ry="52" fill="#6E4729" transform="rotate(-8 280 188)"/>
<ellipse cx="200" cy="212" rx="46" ry="48" fill="#E8C9A0"/>
<path d="M184 194l6 6 6-6M204 194l6 6 6-6M194 214l6 6 6-6M184 234l6 6 6-6M204 234l6 6 6-6" fill="none" stroke="#8B5E3C" stroke-width="3" stroke-linecap="round"/>
<circle cx="172" cy="116" r="26" fill="#FFFDF8" stroke="#FFD447" stroke-width="7"/><circle cx="228" cy="116" r="26" fill="#FFFDF8" stroke="#FFD447" stroke-width="7"/>
<circle cx="176" cy="118" r="10" fill="#1E1530"/><circle cx="224" cy="118" r="10" fill="#1E1530"/><circle cx="179" cy="114" r="3" fill="#FFFDF8"/><circle cx="227" cy="114" r="3" fill="#FFFDF8"/>
<path d="M192 138h16l-8 16z" fill="#F4A300"/>
<path d="M170 252v-9M180 252v-9M190 252v-9M210 252v-9M220 252v-9M230 252v-9" stroke="#F4A300" stroke-width="5" stroke-linecap="round"/>` },

/* 24 */ { q: 'Ist das eine Zitrone?', qEn: 'Is that a lemon?', a: 'Das ist ein Küken.', aEn: 'No! It’s a chick.', z: [3.4, 176, 190], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="236" width="400" height="64" fill="#7CC49A"/>
<path d="M178 228v22M204 228v22M168 252h20M194 252h20" stroke="#F4A300" stroke-width="5" stroke-linecap="round"/>
<path d="M134 178l-22-14 6 30z" fill="#FFD447"/>
<ellipse cx="190" cy="185" rx="62" ry="48" fill="#FFD447"/><circle cx="250" cy="124" r="34" fill="#FFD447"/>
<g fill="#F4C430"><circle cx="160" cy="166" r="2"/><circle cx="184" cy="212" r="2"/><circle cx="146" cy="196" r="2"/><circle cx="204" cy="160" r="2"/><circle cx="222" cy="206" r="2"/></g>
<path d="M280 116l24 8-24 10z" fill="#F4A300"/><circle cx="262" cy="114" r="5" fill="#1E1530"/>
<path d="M52 252c0-22 8-32 12-36l8 10 8-12 8 12 8-10c6 6 12 16 12 36z" fill="#FFFDF8"/>
<rect x="338" y="206" width="4" height="34" fill="#1F7A54"/><circle cx="340" cy="200" r="11" fill="#E5533D"/><circle cx="340" cy="200" r="4" fill="#FFD447"/>` },

/* 25 */ { q: 'Ist das der Weihnachtsmann?', qEn: 'Is that Santa Claus?', a: 'Das ist ein Gartenzwerg.', aEn: 'No! It’s a garden gnome.', z: [3.4, 200, 100], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="248" width="400" height="52" fill="#2F9E6E"/>
<path d="M168 240h28v16h-36c0-8 2-16 8-16zM204 240h28c6 0 8 8 8 16h-36z" fill="#6E4729"/>
<g fill="#2E6FD0"><path d="M160 152h80l12 92H148z"/><rect x="138" y="156" width="20" height="56" rx="10" transform="rotate(14 148 160)"/><rect x="242" y="156" width="20" height="56" rx="10" transform="rotate(-14 252 160)"/></g>
<circle cx="136" cy="214" r="9" fill="#F2C9A0"/><circle cx="264" cy="214" r="9" fill="#F2C9A0"/>
<rect x="150" y="212" width="100" height="10" fill="#1E1530"/><rect x="192" y="209" width="16" height="16" rx="2" fill="#FFD447"/>
<path d="M166 112c-8 44 12 76 34 86 22-10 42-42 34-86z" fill="#FFFDF8"/>
<ellipse cx="200" cy="110" rx="33" ry="20" fill="#F2C9A0"/>
<path d="M158 100c10-30 22-62 46-84 8 30 24 56 38 84z" fill="#E5533D"/>
<circle cx="188" cy="110" r="3" fill="#1E1530"/><circle cx="212" cy="110" r="3" fill="#1E1530"/>
<path d="M200 124c-8 10-22 10-30 2 10 0 20-6 30-8 10 2 20 8 30 8-8 8-22 8-30-2z" fill="#FFFDF8"/>
<circle cx="200" cy="119" r="8" fill="#F29BB8"/>
<rect x="306" y="216" width="16" height="34" rx="6" fill="#FFFDF8"/><path d="M284 220a30 26 0 0 1 60 0z" fill="#E5533D"/><circle cx="302" cy="208" r="4" fill="#FFFDF8"/><circle cx="322" cy="204" r="5" fill="#FFFDF8"/>
<path d="M70 250v-40M96 250v-30" stroke="#1F7A54" stroke-width="4"/><path d="M60 212c0-14 4-20 10-24 6 4 10 10 10 24z" fill="#FFD447"/><path d="M86 222c0-14 4-20 10-24 6 4 10 10 10 24z" fill="#F29BB8"/>` },

/* 26 */ { q: 'Ist das eine Krone?', qEn: 'Is that a crown?', a: 'Das sind Pommes.', aEn: 'No! Those are fries.', z: [2.6, 200, 128], svg: `
<rect width="400" height="300" fill="#5B16D0"/><rect y="258" width="400" height="42" fill="#1E1530"/>
<g fill="#FFD447"><rect x="146" y="94" width="14" height="80" rx="2" transform="rotate(-8 153 172)"/><rect x="162" y="80" width="14" height="94" rx="2" transform="rotate(-3 169 172)"/><rect x="194" y="74" width="14" height="100" rx="2"/><rect x="226" y="84" width="14" height="90" rx="2" transform="rotate(4 233 172)"/><rect x="242" y="98" width="14" height="76" rx="2" transform="rotate(9 249 172)"/></g>
<g fill="#FFE27A"><rect x="178" y="90" width="14" height="84" rx="2"/><rect x="210" y="92" width="14" height="82" rx="2"/></g>
<path d="M138 152h124l-14 108h-96z" fill="#F4A300"/>
<circle cx="170" cy="174" r="7" fill="#E5533D"/><circle cx="200" cy="174" r="7" fill="#E5533D"/><circle cx="230" cy="174" r="7" fill="#E5533D"/>
<path d="M146 214h108l-3 22H149z" fill="#E5533D"/>
<path d="M300 232h60a30 26 0 0 1-60 0z" fill="#FFFDF8"/><ellipse cx="330" cy="232" rx="30" ry="7" fill="#E5533D"/>
<rect x="60" y="244" width="56" height="12" rx="2" fill="#FFD447" transform="rotate(-10 88 250)"/>` },

/* 27 */ { q: 'Ist das ein Regenbogen?', qEn: 'Is that a rainbow?', a: 'Das ist ein Wasserball.', aEn: 'No! It’s a beach ball.', z: [3, 146, 150, 90], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="222" width="400" height="20" fill="#3D7CC9"/><rect y="240" width="400" height="60" fill="#F0D9A8"/>
<circle cx="344" cy="50" r="24" fill="#FFD447"/>
<g fill="#FFFDF8"><circle cx="52" cy="52" r="14"/><circle cx="70" cy="44" r="18"/><circle cx="90" cy="54" r="13"/></g>
<ellipse cx="212" cy="256" rx="84" ry="10" fill="#D9B27E"/>
<circle cx="200" cy="150" r="102" fill="#E5533D"/><ellipse cx="200" cy="150" rx="80" ry="102" fill="#FFD447"/><ellipse cx="200" cy="150" rx="58" ry="102" fill="#2F9E6E"/><ellipse cx="200" cy="150" rx="36" ry="102" fill="#2E6FD0"/><ellipse cx="200" cy="150" rx="14" ry="102" fill="#8B4DF5"/>
<ellipse cx="264" cy="92" rx="10" ry="20" fill="#FFFDF8" opacity=".6" transform="rotate(35 264 92)"/>
<path d="M56 270c0-10 8-16 16-16s16 6 16 16z" fill="#F29BB8"/><path d="M64 270v-12M72 270v-16M80 270v-12" stroke="#E5533D" stroke-width="2"/>` },

/* 28 */ { q: 'Ist das ein Schachbrett?', qEn: 'Is that a chessboard?', a: 'Das ist eine Picknickdecke.', aEn: 'No! It’s a picnic blanket.', z: [3.4, 150, 112], svg: `
<rect width="400" height="300" fill="#2F9E6E"/>
<g stroke="#1F7A54" stroke-width="3" stroke-linecap="round"><path d="M30 60l4-10M40 60l-2-12M350 270l4-10M360 270l-2-12M40 276l4-10M352 36l4-10M200 284l4-10M150 30l4-10"/></g>
<rect x="80" y="50" width="240" height="200" fill="#FFFDF8"/>
<path fill="#E5533D" d="M80 50h40v40H80zM160 50h40v40h-40zM240 50h40v40h-40zM120 90h40v40h-40zM200 90h40v40h-40zM280 90h40v40h-40zM80 130h40v40H80zM160 130h40v40h-40zM240 130h40v40h-40zM120 170h40v40h-40zM200 170h40v40h-40zM280 170h40v40h-40zM80 210h40v40H80zM160 210h40v40h-40zM240 210h40v40h-40z"/>
<rect x="232" y="162" width="72" height="56" rx="8" fill="#A0714B"/><path d="M232 180h72M232 198h72M256 162v56M280 162v56" stroke="#6E4729" stroke-width="3"/><path d="M240 190c10-30 46-30 56 0" fill="none" stroke="#6E4729" stroke-width="5"/>
<circle cx="270" cy="100" r="30" fill="#FFFDF8" stroke="#CDC2AE" stroke-width="2"/><path d="M252 114h36l-18-32z" fill="#E8C9A0"/><path d="M258 108h24" stroke="#2F9E6E" stroke-width="4" stroke-linecap="round"/>
<circle cx="130" cy="218" r="15" fill="#7CC49A" stroke="#1F7A54" stroke-width="2.5"/><path d="M130 205c2-8 6-10 10-10" stroke="#6E4729" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="180" y="198" width="22" height="46" rx="6" fill="#8B4DF5"/><rect x="183" y="190" width="16" height="11" rx="3" fill="#1E1530"/>
<g fill="#1E1530"><circle cx="24" cy="150" r="3"/><circle cx="36" cy="158" r="3"/><circle cx="48" cy="150" r="3"/><circle cx="60" cy="158" r="3"/></g>` },

/* 29 */ { q: 'Ist das ein Schneemann?', qEn: 'Is that a snowman?', a: 'Das ist ein Eis.', aEn: 'No! It’s an ice cream.', z: [2, 200, 110], svg: `
<rect width="400" height="300" fill="#8CC8EE"/>
<circle cx="346" cy="246" r="30" fill="#FFD447"/>
<path d="M158 196h84l-42 100z" fill="#E8B45A"/><path d="M172 196l36 78M200 196l24 50M228 196l-36 78M200 196l-24 50" stroke="#C98B2E" stroke-width="2.5"/>
<g fill="#FFFDF8" stroke="#CBD5E2" stroke-width="2.5"><circle cx="200" cy="172" r="46"/><circle cx="200" cy="112" r="38"/><circle cx="200" cy="62" r="30"/></g>
<path d="M164 198c0 12 4 18 8 18s8-6 6-18z" fill="#FFFDF8"/>
<g fill="#6E4729"><circle cx="189" cy="56" r="4"/><circle cx="211" cy="56" r="4"/><circle cx="200" cy="100" r="4"/><circle cx="200" cy="120" r="4"/><circle cx="200" cy="158" r="4"/></g>
<rect x="198" y="64" width="16" height="5" rx="2.500" fill="#F4A300"/>
<g stroke-width="4" stroke-linecap="round"><path d="M176 196l8 4M222 200l8-4" stroke="#F29BB8"/><path d="M196 204l8 2M238 190l4-7" stroke="#8B4DF5"/><path d="M212 192l6 6M162 186l4 7" stroke="#F4A300"/></g>` },

/* 30 */ { q: 'Ist das ein Tunnel?', qEn: 'Is that a tunnel?', a: 'Das ist eine Hundehütte.', aEn: 'No! It’s a dog kennel.', z: [3.2, 200, 192], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="240" width="400" height="60" fill="#2F9E6E"/>
<path d="M272 204c20-6 30-24 28-42" stroke="#6E4729" stroke-width="9" fill="none" stroke-linecap="round"/>
<rect x="128" y="112" width="144" height="128" fill="#A0714B"/><path d="M128 150h144M128 180h144M128 210h144" stroke="#8B5E3C" stroke-width="3"/>
<path d="M170 240v-48a30 30 0 0 1 60 0v48z" fill="#1E1530"/>
<path d="M106 118l94-70 94 70z" fill="#E5533D"/>
<rect x="176" y="122" width="48" height="18" rx="4" fill="#FFFDF8"/><path d="M188 131h24" stroke="#6E4729" stroke-width="5" stroke-linecap="round"/>
<g fill="#6E4729"><circle cx="187" cy="128" r="3.500"/><circle cx="187" cy="134" r="3.500"/><circle cx="213" cy="128" r="3.500"/><circle cx="213" cy="134" r="3.500"/></g>
<path d="M296 228h56l-8 20h-40z" fill="#2E6FD0"/><ellipse cx="324" cy="228" rx="28" ry="5" fill="#8B5E3C"/>
<path d="M56 266h36" stroke="#FFFDF8" stroke-width="7" stroke-linecap="round"/><g fill="#FFFDF8"><circle cx="56" cy="262" r="5"/><circle cx="56" cy="270" r="5"/><circle cx="92" cy="262" r="5"/><circle cx="92" cy="270" r="5"/></g>` },

/* 31 */ { q: 'Ist das ein Knoten?', qEn: 'Is that a knot?', a: 'Das ist eine Brezel.', aEn: 'No! It’s a pretzel.', z: [3.6, 200, 178], svg: `
<rect width="400" height="300" fill="#2E6FD0"/>
<circle cx="200" cy="158" r="130" fill="#FFFDF8"/><circle cx="200" cy="158" r="118" fill="none" stroke="#ECE3D2" stroke-width="3"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M165 218C200 182 235 150 262 122C300 85 318 150 288 188C268 240 132 240 112 188C82 150 100 85 138 122C165 150 200 182 235 218" stroke="#6E4729" stroke-width="27"/><path d="M165 218C200 182 235 150 262 122C300 85 318 150 288 188C268 240 132 240 112 188C82 150 100 85 138 122C165 150 200 182 235 218" stroke="#B8742F" stroke-width="20"/><path d="M138 122C165 150 200 182 235 218" stroke="#6E4729" stroke-width="27"/><path d="M138 122C165 150 200 182 235 218" stroke="#B8742F" stroke-width="20"/></g>
<g fill="#FFFDF8"><rect x="286" y="118" width="5" height="5" rx="1"/><rect x="298" y="150" width="5" height="5" rx="1"/><rect x="106" y="120" width="5" height="5" rx="1"/><rect x="96" y="152" width="5" height="5" rx="1"/><rect x="178" y="226" width="5" height="5" rx="1"/><rect x="218" y="226" width="5" height="5" rx="1"/><rect x="134" y="212" width="5" height="5" rx="1"/><rect x="262" y="212" width="5" height="5" rx="1"/><rect x="270" y="104" width="5" height="5" rx="1"/><rect x="124" y="104" width="5" height="5" rx="1"/></g>
<circle cx="44" cy="258" r="30" fill="#FFFDF8"/><circle cx="44" cy="258" r="22" fill="#FFD447"/>` },

/* 32 */ { q: 'Ist das ein Fluss?', qEn: 'Is that a river?', a: 'Das ist ein Schal.', aEn: 'No! It’s a scarf.', z: [3, 280, 236], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="180" width="400" height="120" fill="#EEF4FA"/>
<g fill="#FFFDF8"><circle cx="200" cy="40" r="3"/><circle cx="260" cy="90" r="3"/><circle cx="40" cy="60" r="3"/><circle cx="300" cy="30" r="3"/><circle cx="220" cy="140" r="3"/><circle cx="380" cy="110" r="3"/></g>
<path d="M324 180l24-56 24 56z" fill="#1F7A54"/>
<path d="M74 132l-42-22M146 132l42-22" stroke="#6E4729" stroke-width="4" stroke-linecap="round"/>
<g fill="#FFFDF8" stroke="#C4D3E3" stroke-width="2.5"><circle cx="110" cy="210" r="52"/><circle cx="110" cy="138" r="38"/><circle cx="110" cy="84" r="28"/></g>
<rect x="90" y="32" width="40" height="28" fill="#1E1530"/><rect x="80" y="56" width="60" height="7" rx="3" fill="#1E1530"/>
<circle cx="101" cy="80" r="3" fill="#1E1530"/><circle cx="119" cy="80" r="3" fill="#1E1530"/><path d="M110 86l26 5-26 5z" fill="#F4A300"/>
<circle cx="104" cy="134" r="3.500" fill="#1E1530"/><circle cx="102" cy="154" r="3.500" fill="#1E1530"/>
<g fill="none" stroke="#2E6FD0" stroke-linecap="round" stroke-linejoin="round"><path d="M84 106c16 10 36 10 52 0" stroke-width="14"/><path d="M132 108c14 30 6 80 26 112s46 30 74 14 46-16 70 0 44 12 66-2" stroke-width="18"/></g>
<path d="M354 226v17M364 225v17" stroke="#FFFDF8" stroke-width="4"/>` },

/* 33 */ { q: 'Ist das ein Krokodil?', qEn: 'Is that a crocodile?', a: 'Das ist eine Gurke.', aEn: 'No! It’s a cucumber.', z: [3.4, 112, 150], svg: `
<rect width="400" height="300" fill="#ECE3D2"/>
<rect x="24" y="62" width="352" height="186" rx="18" fill="#A0714B"/><circle cx="350" cy="88" r="8" fill="#ECE3D2"/>
<g fill="#1F7A54"><circle cx="92" cy="123" r="7"/><circle cx="110" cy="121" r="7"/><circle cx="150" cy="121" r="5"/><circle cx="190" cy="121" r="5"/><circle cx="230" cy="121" r="5"/><rect x="60" y="120" width="210" height="60" rx="30"/></g>
<path d="M84 138h160" stroke="#2F9E6E" stroke-width="8" stroke-linecap="round"/>
<g fill="#7CC49A"><circle cx="100" cy="160" r="3"/><circle cx="130" cy="152" r="3"/><circle cx="160" cy="166" r="3"/><circle cx="200" cy="156" r="3"/><circle cx="235" cy="162" r="3"/><circle cx="120" cy="170" r="3"/><circle cx="180" cy="150" r="3"/></g>
<g fill="#CFE8B9" stroke="#1F7A54" stroke-width="4"><circle cx="302" cy="148" r="26"/><circle cx="326" cy="176" r="26"/><circle cx="298" cy="200" r="26"/></g>
<g fill="none" stroke="#9CCB84" stroke-width="3" stroke-dasharray="3 5"><circle cx="302" cy="148" r="12"/><circle cx="326" cy="176" r="12"/><circle cx="298" cy="200" r="12"/></g>
<path d="M76 212h150l-22 22H76z" fill="#CDC2AE"/><rect x="34" y="210" width="46" height="16" rx="6" fill="#1E1530"/>` },

/* 34 */ { q: 'Ist das eine Mütze?', qEn: 'Is that a bobble hat?', a: 'Das ist ein Muffin.', aEn: 'No! It’s a muffin.', z: [2.6, 200, 132], svg: `
<rect width="400" height="300" fill="#5B16D0"/><rect y="250" width="400" height="50" fill="#1E1530"/>
<ellipse cx="200" cy="252" rx="110" ry="12" fill="#FFFDF8"/>
<path d="M148 172h104l-16 80h-72z" fill="#FFD447"/><path d="M162 172l8 80M178 172l5 80M194 172l2 80M210 172l-2 80M226 172l-5 80M240 172l-8 80" stroke="#F4A300" stroke-width="5"/>
<path d="M136 176c-14-46 26-80 64-80s78 34 64 80z" fill="#F29BB8"/>
<circle cx="200" cy="90" r="14" fill="#E5533D"/><circle cx="195" cy="85" r="4" fill="#FFFDF8" opacity=".7"/>
<g stroke-width="4" stroke-linecap="round"><path d="M160 152l8-4M236 150l8 4" stroke="#FFD447"/><path d="M184 130l8 4M222 124l6-6" stroke="#8B4DF5"/><path d="M168 126l4-8M208 152l8 2" stroke="#FFFDF8"/></g>
<g fill="#FFD447"><circle cx="84" cy="266" r="3"/><circle cx="318" cy="270" r="3"/><circle cx="330" cy="262" r="2"/></g>` },

/* 35 */ { q: 'Ist das ein Lolli?', qEn: 'Is that a lollipop?', a: 'Das ist ein Verkehrsschild.', aEn: 'No! It’s a road sign.', z: [2.6, 200, 118], svg: `
<rect width="400" height="300" fill="#8CC8EE"/>
<g fill="#FFFDF8"><circle cx="120" cy="34" r="12"/><circle cx="136" cy="28" r="16"/><circle cx="154" cy="36" r="11"/></g>
<rect y="120" width="100" height="150" fill="#E8C9A0"/><path d="M-10 124l60-50 60 50z" fill="#B93C2A"/>
<g fill="#FFFDF8"><rect x="18" y="146" width="24" height="28"/><rect x="58" y="146" width="24" height="28"/><rect x="18" y="196" width="24" height="28"/></g><rect x="58" y="210" width="24" height="60" fill="#6E4729"/>
<rect x="300" y="90" width="100" height="180" fill="#8B4DF5"/>
<g fill="#FFD447"><rect x="316" y="110" width="24" height="30"/><rect x="358" y="110" width="24" height="30"/><rect x="316" y="162" width="24" height="30"/><rect x="358" y="162" width="24" height="30"/><rect x="316" y="214" width="24" height="30"/></g>
<rect y="262" width="400" height="12" fill="#CDC2AE"/><rect y="274" width="400" height="26" fill="#5A5268"/><path d="M20 288h40M100 288h40M180 288h40M260 288h40M340 288h40" stroke="#FFFDF8" stroke-width="4"/>
<rect x="195" y="140" width="10" height="124" fill="#CDC2AE"/>
<circle cx="200" cy="108" r="45" fill="#E5533D" stroke="#FFFDF8" stroke-width="5"/><rect x="170" y="99" width="60" height="18" rx="3" fill="#FFFDF8"/>` },

/* 36 */ { q: 'Ist das eine Schnecke?', qEn: 'Is that a snail?', a: 'Das ist eine Zimtschnecke.', aEn: 'No! It’s a cinnamon roll.', z: [2.8, 175, 152], svg: `
<rect width="400" height="300" fill="#ECE3D2"/>
<circle cx="175" cy="152" r="114" fill="#FFFDF8" stroke="#CDC2AE" stroke-width="2.5"/>
<circle cx="175" cy="152" r="70" fill="#E0A85C"/>
<path d="M175 152a8 8 0 0 1 16 0a16 16 0 0 1-32 0a24 24 0 0 1 48 0a32 32 0 0 1-64 0a40 40 0 0 1 80 0a48 48 0 0 1-96 0a56 56 0 0 1 112 0" fill="none" stroke="#8B5E3C" stroke-width="8" stroke-linecap="round"/>
<g fill="#FFFDF8"><circle cx="150" cy="118" r="2.500"/><circle cx="212" cy="124" r="2.500"/><circle cx="196" cy="196" r="2.500"/><circle cx="136" cy="176" r="2.500"/><circle cx="176" cy="104" r="2.500"/></g>
<path d="M366 56c14-14 30 2 16 16" fill="none" stroke="#FFFDF8" stroke-width="8"/>
<circle cx="338" cy="82" r="40" fill="#FFFDF8" stroke="#CDC2AE" stroke-width="2.5"/><circle cx="338" cy="82" r="30" fill="#A0612B"/>
<rect x="300" y="216" width="72" height="10" rx="5" fill="#6E4729" transform="rotate(-20 336 221)"/><rect x="304" y="234" width="72" height="10" rx="5" fill="#A0612B" transform="rotate(-8 340 239)"/>` },

/* 37 */ { q: 'Ist das eine Banane?', qEn: 'Is that a banana?', a: 'Das ist der Mond.', aEn: 'No! It’s the moon.', z: [3, 240, 92], svg: `
<rect width="400" height="300" fill="#1A1128"/>
<g fill="#FFFDF8"><circle cx="50" cy="50" r="2.500"/><circle cx="110" cy="100" r="2"/><circle cx="150" cy="34" r="2"/><circle cx="352" cy="60" r="2.500"/><circle cx="340" cy="160" r="2"/><circle cx="70" cy="160" r="2"/><circle cx="196" cy="172" r="2"/></g>
<circle cx="250" cy="92" r="46" fill="#FFD447"/><circle cx="273" cy="77" r="42" fill="#1A1128"/>
<path d="M0 300v-64l52-38 52 38v-14h66v-26l56-40 56 40v34h56l62-40v110z" fill="#5B16D0"/>
<rect x="252" y="162" width="14" height="26" fill="#5B16D0"/>
<g fill="#FFD447"><rect x="30" y="246" width="16" height="20"/><rect x="124" y="240" width="16" height="20"/><rect x="200" y="212" width="16" height="20"/><rect x="238" y="212" width="16" height="20"/><rect x="300" y="250" width="16" height="20"/><rect x="360" y="236" width="16" height="20"/></g>
<g fill="#8B4DF5"><ellipse cx="136" cy="212" rx="9" ry="10"/><circle cx="136" cy="198" r="7"/><path d="M130 194l1-8 5 5zM142 194l-1-8-5 5z"/></g><path d="M145 218c8 2 10-6 8-12" fill="none" stroke="#8B4DF5" stroke-width="3" stroke-linecap="round"/>` },

/* 38 */ { q: 'Ist das ein Löwe?', qEn: 'Is that a lion?', a: 'Das ist eine Sonnenblume.', aEn: 'No! It’s a sunflower.', z: [2.6, 200, 110], svg: `
<rect width="400" height="300" fill="#8CC8EE"/>
<rect x="194" y="150" width="12" height="150" fill="#2F9E6E"/>
<ellipse cx="160" cy="250" rx="34" ry="12" fill="#1F7A54" transform="rotate(24 160 250)"/><ellipse cx="240" cy="232" rx="34" ry="12" fill="#1F7A54" transform="rotate(-24 240 232)"/>
<circle cx="200" cy="110" r="56" fill="none" stroke="#F4A300" stroke-width="44" stroke-dasharray="16 13.32" transform="rotate(6.8 200 110)"/>
<g fill="#FFD447"><ellipse cx="200" cy="56" rx="12" ry="28"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(30 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(60 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(90 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(120 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(150 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(180 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(210 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(240 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(270 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(300 200 110)"/><ellipse cx="200" cy="56" rx="12" ry="28" transform="rotate(330 200 110)"/></g>
<circle cx="200" cy="110" r="34" fill="#6E4729"/>
<g fill="#8B5E3C"><circle cx="190" cy="100" r="3"/><circle cx="208" cy="98" r="3"/><circle cx="200" cy="112" r="3"/><circle cx="186" cy="118" r="3"/><circle cx="214" cy="116" r="3"/><circle cx="200" cy="128" r="3"/></g>
<ellipse cx="322" cy="74" rx="13" ry="9" fill="#FFD447"/><path d="M318 66v16M326 66v16" stroke="#1E1530" stroke-width="3"/><ellipse cx="320" cy="62" rx="7" ry="5" fill="#FFFDF8"/><ellipse cx="330" cy="62" rx="6" ry="4" fill="#FFFDF8"/>` },

/* 39 */ { q: 'Ist das eine Palme?', qEn: 'Is that a palm tree?', a: 'Das ist eine Ananas.', aEn: 'No! It’s a pineapple.', z: [2.8, 200, 78], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="272" width="400" height="28" fill="#8B5E3C"/>
<g fill="#1F7A54"><path d="M196 132c-22-20-52-28-78-22 24 6 42 16 56 32z"/><path d="M204 132c22-20 52-28 78-22-24 6-42 16-56 32z"/></g>
<g fill="#2F9E6E"><path d="M192 132c-8-40-30-64-60-76 18 24 30 50 34 80z"/><path d="M208 132c8-40 30-64 60-76-18 24-30 50-34 80z"/><path d="M184 134c-6-44 4-84 16-110 12 26 22 66 16 110z"/></g>
<ellipse cx="200" cy="200" rx="58" ry="76" fill="#F4A300"/>
<g fill="none" stroke="#C97F10" stroke-width="3"><path d="M160 160l80 80M150 196l60 60M186 136l64 64M240 160l-80 80M250 196l-60 60M214 136l-64 64"/></g>
<g fill="#1E1530"><rect x="166" y="172" width="28" height="18" rx="6"/><rect x="206" y="172" width="28" height="18" rx="6"/><rect x="192" y="177" width="16" height="4"/></g>
<path d="M184 210c10 10 22 10 32 0" stroke="#1E1530" stroke-width="4" fill="none" stroke-linecap="round"/>
<circle cx="322" cy="250" r="22" fill="#FFD447" stroke="#F4A300" stroke-width="4"/><circle cx="322" cy="250" r="6" fill="#8CC8EE"/>` },

/* 40 */ { q: 'Ist das ein Kissen?', qEn: 'Is that a pillow?', a: 'Das ist ein Teebeutel.', aEn: 'No! It’s a tea bag.', z: [3, 130, 172], svg: `
<rect width="400" height="300" fill="#5B16D0"/><rect y="252" width="400" height="48" fill="#1E1530"/>
<ellipse cx="290" cy="252" rx="80" ry="10" fill="#8B4DF5"/>
<path d="M336 186c26 0 26 36 0 36" fill="none" stroke="#FFFDF8" stroke-width="9"/>
<path d="M240 172h96v32a48 44 0 0 1-96 0z" fill="#FFFDF8"/><ellipse cx="288" cy="172" rx="48" ry="8" fill="#C8782A"/>
<path d="M272 152c-10-14 10-22 0-38M302 152c-10-14 10-22 0-38" fill="none" stroke="#FFD447" stroke-width="6" stroke-linecap="round" opacity=".8"/>
<path d="M130 132V56" stroke="#FFFDF8" stroke-width="2.5"/>
<rect x="112" y="22" width="36" height="36" rx="3" fill="#FFD447"/><path d="M130 34c-4-6-12-2-10 4 2 6 10 12 10 12s8-6 10-12c2-6-6-10-10-4z" fill="#E5533D"/>
<g transform="rotate(-6 130 172)"><rect x="92" y="130" width="76" height="84" rx="6" fill="#FFFDF8"/><rect x="92" y="130" width="76" height="12" rx="4" fill="#ECE3D2"/><ellipse cx="130" cy="184" rx="26" ry="20" fill="#E3D3B4"/></g>` },

/* 41 */ { q: 'Ist das ein UFO?', qEn: 'Is that a UFO?', a: 'Das ist ein Hut.', aEn: 'No! It’s a hat.', z: [2.6, 215, 102], svg: `
<rect width="400" height="300" fill="#5B16D0"/><rect y="264" width="400" height="36" fill="#1E1530"/>
<g fill="#F4A300"><ellipse cx="324" cy="204" rx="10" ry="5" transform="rotate(-30 324 204)"/><ellipse cx="352" cy="130" rx="10" ry="5" transform="rotate(20 352 130)"/><ellipse cx="56" cy="120" rx="10" ry="5" transform="rotate(40 56 120)"/><ellipse cx="300" cy="244" rx="10" ry="5" transform="rotate(10 300 244)"/></g>
<g stroke="#FFFDF8" stroke-width="4" stroke-linecap="round" opacity=".6"><path d="M70 60h44M50 86h52M76 112h34"/></g>
<g transform="rotate(-12 215 100)"><ellipse cx="215" cy="118" rx="70" ry="13" fill="#CDC2AE"/><path d="M172 116c0-44 18-56 43-56s43 12 43 56z" fill="#CDC2AE"/><path d="M172 103h86v13h-86z" fill="#1E1530"/></g>
<path d="M132 238l34-46" stroke="#FFD447" stroke-width="14" stroke-linecap="round"/><circle cx="168" cy="188" r="8" fill="#F2C9A0"/>
<path d="M82 300v-46c0-18 12-26 28-26s28 8 28 26v46z" fill="#FFD447"/>
<circle cx="110" cy="206" r="20" fill="#F2C9A0"/><path d="M90 204a20 20 0 0 1 40 0c-12-10-28-10-40 0z" fill="#6E4729"/>` },

/* 42 */ { q: 'Ist das ein See?', qEn: 'Is that a lake?', a: 'Das ist eine Pfütze.', aEn: 'No! It’s a puddle.', z: [3, 172, 164], svg: `
<rect width="400" height="300" fill="#7CC49A"/>
<g stroke="#2F9E6E" stroke-width="3" stroke-linecap="round"><path d="M40 100l4-10M50 100l-2-12M330 260l4-10M340 260l-2-12M80 270l4-10M360 60l4-10"/></g>
<path d="M112 162c0-28 32-44 66-40s60 16 58 44-36 42-70 40-54-16-54-44z" fill="#6FB6E8"/>
<ellipse cx="146" cy="180" rx="14" ry="6" fill="none" stroke="#FFFDF8" stroke-width="2.5"/><ellipse cx="208" cy="176" rx="10" ry="4" fill="none" stroke="#FFFDF8" stroke-width="2.5"/>
<path d="M160 152h38l-8 12h-22z" fill="#FFFDF8"/><path d="M179 152v-24l15 24z" fill="#FFFDF8"/><path d="M179 152v-24l-11 24z" fill="#ECE3D2"/>
<rect x="326" width="30" height="130" fill="#2E6FD0"/><path d="M322 120h38v62h-58c0-16 8-24 20-26z" fill="#FFD447"/><rect x="300" y="180" width="62" height="7" rx="3" fill="#F4A300"/>
<rect x="282" width="30" height="150" fill="#2E6FD0"/><path d="M278 140h38v62h-58c0-16 8-24 20-26z" fill="#FFD447"/><rect x="256" y="200" width="62" height="7" rx="3" fill="#F4A300"/>
<g fill="#6FB6E8"><circle cx="250" cy="190" r="4"/><circle cx="246" cy="206" r="3"/></g>
<g stroke="#FFFDF8" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M40 40l-5 14M90 80l-5 14M30 160l-5 14M60 230l-5 14M250 40l-5 14M380 230l-5 14M120 260l-5 14M220 250l-5 14M150 50l-5 14M384 90l-5 14"/></g>` },

/* 43 */ { q: 'Ist das ein Knopf?', qEn: 'Is that a button?', a: 'Das ist eine Steckdose.', aEn: 'No! It’s a socket.', z: [4.2, 150, 130], svg: `
<rect width="400" height="300" fill="#F5EFE4"/><rect y="250" width="400" height="14" fill="#FFFDF8"/><rect y="264" width="400" height="36" fill="#A0714B"/>
<rect x="96" y="76" width="108" height="108" rx="12" fill="#FFFDF8" stroke="#CDC2AE" stroke-width="2.5"/><circle cx="150" cy="130" r="34" fill="#ECE3D2" stroke="#CDC2AE" stroke-width="3"/>
<circle cx="137" cy="130" r="5.500" fill="#1E1530"/><circle cx="163" cy="130" r="5.500" fill="#1E1530"/>
<rect x="212" y="76" width="108" height="108" rx="12" fill="#FFFDF8" stroke="#CDC2AE" stroke-width="2.5"/><circle cx="266" cy="130" r="34" fill="#ECE3D2" stroke="#CDC2AE" stroke-width="3"/><circle cx="266" cy="130" r="26" fill="#1E1530"/>
<path d="M266 150c0 60 60 40 60 92" fill="none" stroke="#1E1530" stroke-width="5" stroke-linecap="round"/>
<g transform="rotate(10 326 236)"><rect x="306" y="204" width="40" height="64" rx="6" fill="#1E1530"/><rect x="311" y="211" width="30" height="50" rx="3" fill="#8B4DF5"/><path d="M329 222l-9 15h7l-3 13 10-16h-7z" fill="#FFD447"/></g>` },

/* 44 */ { q: 'Ist das ein Elefant?', qEn: 'Is that an elephant?', a: 'Das ist eine Gießkanne.', aEn: 'No! It’s a watering can.', z: [2.4, 196, 152], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="222" width="400" height="78" fill="#2F9E6E"/>
<path d="M134 142c-44-12-44 62 0 52" fill="none" stroke="#9AA0B4" stroke-width="11" stroke-linecap="round"/>
<path d="M214 180c36 0 44-52 84-82" fill="none" stroke="#9AA0B4" stroke-width="17" stroke-linecap="round"/>
<ellipse cx="304" cy="93" rx="10" ry="20" fill="#5A5268" transform="rotate(38 304 93)"/>
<ellipse cx="176" cy="170" rx="52" ry="54" fill="#9AA0B4"/><ellipse cx="176" cy="121" rx="28" ry="7" fill="#5A5268"/>
<circle cx="198" cy="152" r="4.500" fill="#1E1530"/>
<g fill="#2E6FD0"><circle cx="324" cy="120" r="4"/><circle cx="338" cy="142" r="4"/><circle cx="320" cy="152" r="4"/><circle cx="344" cy="172" r="4"/><circle cx="328" cy="184" r="4"/></g>
<path d="M318 224v-28M346 224v-20" stroke="#1F7A54" stroke-width="4"/><path d="M308 200c0-14 4-20 10-24 6 4 10 10 10 24z" fill="#E5533D"/><path d="M336 208c0-14 4-20 10-24 6 4 10 10 10 24z" fill="#FFD447"/>
<path d="M60 224v-22" stroke="#1F7A54" stroke-width="4"/><circle cx="60" cy="196" r="10" fill="#F29BB8"/><circle cx="60" cy="196" r="4" fill="#FFD447"/>` },

/* 45 */ { q: 'Ist das ein Dinosaurier?', qEn: 'Is that a dinosaur?', a: 'Das ist ein Bagger.', aEn: 'No! It’s a digger.', z: [3, 118, 142], svg: `
<rect width="400" height="300" fill="#8CC8EE"/><rect y="246" width="400" height="54" fill="#8B5E3C"/>
<circle cx="350" cy="48" r="22" fill="#FFD447"/>
<path d="M24 246c10-28 40-40 60-28s30 18 50 28z" fill="#6E4729"/><path d="M176 246l10-28 10 28z" fill="#E5533D"/>
<rect x="222" y="214" width="130" height="34" rx="17" fill="#1E1530"/><g fill="#5A5268"><circle cx="242" cy="231" r="9"/><circle cx="272" cy="231" r="9"/><circle cx="302" cy="231" r="9"/><circle cx="332" cy="231" r="9"/></g>
<path d="M240 152L198 84" stroke="#5A5268" stroke-width="5" stroke-linecap="round"/>
<path d="M258 162L176 72" stroke="#FFD447" stroke-width="18" stroke-linecap="round"/>
<path d="M176 72L114 150" stroke="#F4A300" stroke-width="14" stroke-linecap="round"/>
<rect x="236" y="150" width="104" height="66" rx="8" fill="#FFD447"/><rect x="246" y="160" width="40" height="30" rx="4" fill="#8CC8EE" stroke="#1E1530" stroke-width="3"/><rect x="300" y="166" width="30" height="8" rx="3" fill="#F4A300"/>
<path d="M72 164l-2 13 9-8zM84 172v13l8-10zM98 177l2 12 6-11z" fill="#FFFDF8"/>
<path d="M96 140h36l-4 30c-12 16-40 14-56-6z" fill="#FFD447"/>
<g fill="#1E1530"><circle cx="176" cy="72" r="6"/><circle cx="258" cy="162" r="6"/><circle cx="116" cy="151" r="5"/></g>` },

/* 46 */ { q: 'Ist das ein Fallschirm?', qEn: 'Is that a parachute?', a: 'Das ist eine Qualle.', aEn: 'No! It’s a jellyfish.', z: [2.8, 200, 106], svg: `
<rect width="400" height="300" fill="#2E6FD0"/>
<path d="M0 278c60-12 120 6 200-2s140-8 200 0v24H0z" fill="#F0D9A8"/>
<g fill="none" stroke="#2F9E6E" stroke-width="8" stroke-linecap="round"><path d="M44 284c-12-26 12-42 0-68s10-34 4-50M364 284c10-22-10-36 0-58"/></g>
<g fill="none" stroke="#F29BB8" stroke-width="5" stroke-linecap="round"><path d="M158 122c-10 30 10 50 0 80s8 30 2 44M179 124c-8 30 8 56 0 86s6 24 2 36M200 124c8 30-8 56 0 90s-6 26-2 40M221 124c8 30-8 56 0 86s-6 24-2 36M242 122c10 30-10 50 0 80s-8 30-2 44"/></g>
<path d="M140 124c0-46 28-70 60-70s60 24 60 70c-8-8-16-8-24 0-8-8-16-8-24 0-8-8-16-8-24 0-8-8-16-8-24 0-8-8-16-8-24 0z" fill="#F29BB8"/>
<g fill="#FFFDF8" opacity=".6"><circle cx="180" cy="86" r="7"/><circle cx="214" cy="78" r="5"/><circle cx="226" cy="102" r="6"/></g>
<g fill="none" stroke="#FFFDF8" stroke-width="2.5"><circle cx="80" cy="80" r="8"/><circle cx="96" cy="50" r="5"/><circle cx="320" cy="180" r="7"/><circle cx="334" cy="150" r="4"/><circle cx="70" cy="116" r="4"/></g>
<path d="M300 236c14-12 30-12 42 0-12 12-28 12-42 0zM342 236l14-10v20z" fill="#F4A300"/><circle cx="312" cy="234" r="2.500" fill="#1E1530"/>` },

/* 47 */ { q: 'Ist das Feuer?', qEn: 'Is that fire?', a: 'Das ist ein Fuchs.', aEn: 'No! It’s a fox.', z: [3, 112, 160], svg: `
<rect width="400" height="300" fill="#1A1128"/><rect y="244" width="400" height="56" fill="#EEF4FA"/>
<circle cx="336" cy="54" r="22" fill="#FFD447"/>
<g fill="#FFFDF8"><circle cx="230" cy="40" r="2"/><circle cx="290" cy="110" r="2"/><circle cx="30" cy="60" r="2.500"/><circle cx="376" cy="150" r="2"/></g>
<path d="M312 244l28-72 28 72zM14 244l20-52 20 52z" fill="#1F7A54"/>
<path d="M112 78c42 40 58 82 48 120s-32 48-54 46c-32-4-50-36-42-74s40-52 48-92z" fill="#E5733D"/>
<path d="M110 150c14 20 20 40 14 58s-16 22-26 20c-14-4-20-20-16-36s22-24 28-42z" fill="#F4A300"/>
<path d="M112 78c16 15 28 31 36 46-14 8-40 8-56-2 8-14 16-28 20-44z" fill="#FFFDF8"/>
<rect x="194" y="226" width="12" height="22" rx="5" fill="#6E4729"/><rect x="220" y="226" width="12" height="22" rx="5" fill="#6E4729"/>
<ellipse cx="204" cy="198" rx="44" ry="50" fill="#E5733D"/><ellipse cx="214" cy="208" rx="20" ry="34" fill="#FFFDF8"/>
<path d="M186 104l-4-40 30 22zM262 104l4-40-30 22z" fill="#E5733D"/><path d="M188 92l-2-18 14 10zM260 92l2-18-14 10z" fill="#1E1530"/>
<path d="M182 122c0-22 18-36 42-36s42 14 42 36c0 24-20 44-42 44s-42-20-42-44z" fill="#E5733D"/>
<path d="M188 136c10 8 22 6 36-6 14 12 26 14 36 6-4 18-20 30-36 30s-32-12-36-30z" fill="#FFFDF8"/>
<circle cx="224" cy="150" r="5" fill="#1E1530"/><circle cx="208" cy="120" r="4" fill="#1E1530"/><circle cx="240" cy="120" r="4" fill="#1E1530"/>` },

/* 48 */ { q: 'Ist das eine Kerze?', qEn: 'Is that a candle?', a: 'Das ist ein Leuchtturm.', aEn: 'No! It’s a lighthouse.', z: [3.2, 200, 97], svg: `
<rect width="400" height="300" fill="#1A1128"/><rect y="236" width="400" height="64" fill="#1B3A6B"/>
<circle cx="62" cy="54" r="22" fill="#FFFDF8"/>
<g fill="#FFFDF8"><circle cx="330" cy="40" r="2.500"/><circle cx="360" cy="120" r="2"/><circle cx="300" cy="180" r="2"/><circle cx="40" cy="150" r="2"/><circle cx="110" cy="200" r="2"/></g>
<g fill="none" stroke="#3D7CC9" stroke-width="4" stroke-linecap="round"><path d="M20 268c10-8 20-8 30 0s20 8 30 0M300 262c10-8 20-8 30 0s20 8 30 0M150 286c10-8 20-8 30 0s20 8 30 0"/></g>
<path d="M50 242h44l-8 12H58z" fill="#E5533D"/><path d="M72 242v-26l16 26z" fill="#FFFDF8"/>
<path d="M108 264c20-32 60-36 92-36s72 4 92 36z" fill="#5A5268"/>
<circle cx="200" cy="80" r="46" fill="#FFD447" opacity=".18"/>
<path d="M180 112h40l16 122h-72z" fill="#FFFDF8"/>
<path d="M174.200 156h51.600l3.400 26h-58.400zM167.900 204h64.200l3.400 26h-71z" fill="#E5533D"/>
<path d="M192 234v-20a8 8 0 0 1 16 0v20z" fill="#1E1530"/>
<rect x="172" y="104" width="56" height="9" rx="2" fill="#CDC2AE"/>
<path d="M186 104c-8-22 4-40 14-54 10 14 22 32 14 54z" fill="#FFD447"/><path d="M194 104c-3-12 1-22 6-30 5 8 9 18 6 30z" fill="#FFFDF8"/>` },

/* 49 */ { q: 'Ist das ein Schneeball?', qEn: 'Is that a snowball?', a: 'Das ist ein Knödel.', aEn: 'No! It’s a dumpling.', z: [3.4, 146, 124], svg: `
<rect width="400" height="300" fill="#2E6FD0"/>
<circle cx="200" cy="150" r="128" fill="#FFFDF8"/><circle cx="200" cy="150" r="106" fill="none" stroke="#ECE3D2" stroke-width="3"/>
<path d="M118 198c10-18 50-22 84-14s50 22 36 40-52 22-84 14-46-22-36-40z" fill="#8B5E3C"/>
<ellipse cx="260" cy="178" rx="44" ry="32" fill="#5B16D0"/>
<g fill="none" stroke="#8B4DF5" stroke-width="5" stroke-linecap="round"><path d="M228 174c14-12 30 8 44-6M238 192c14-10 26 6 44-4M248 160c10-6 20 4 32 0"/></g>
<circle cx="232" cy="100" r="36" fill="#F7EFD6" stroke="#E0D2A8" stroke-width="2.5"/>
<path d="M224 84c4-8 12-8 16 0-4 6-12 6-16 0z" fill="#2F9E6E"/><circle cx="246" cy="108" r="2" fill="#2F9E6E"/><circle cx="222" cy="114" r="2" fill="#2F9E6E"/>
<circle cx="150" cy="128" r="40" fill="#F7EFD6" stroke="#E0D2A8" stroke-width="2.5"/><path d="M128 110c4-8 10-14 18-17" fill="none" stroke="#FFFDF8" stroke-width="5" stroke-linecap="round"/>
<g fill="#CDC2AE"><rect x="30" y="120" width="8" height="150" rx="4"/><rect x="22" y="56" width="4" height="48" rx="2"/><rect x="32" y="56" width="4" height="48" rx="2"/><rect x="42" y="56" width="4" height="48" rx="2"/><rect x="22" y="98" width="24" height="24" rx="6"/><path d="M362 56c12 20 12 70 0 96z"/><rect x="358" y="150" width="9" height="120" rx="4"/></g>` },

/* 50 */ { q: 'Ist das ein Stuhl?', qEn: 'Is that a chair?', a: 'Das ist dein Platz.', aEn: 'No! It’s your seat.', z: [2.6, 85, 168], svg: `
<rect width="400" height="300" fill="#F5EFE4"/><rect y="244" width="400" height="56" fill="#E8C9A0"/>
<rect x="40" y="24" width="90" height="62" fill="#8CC8EE" stroke="#FFFDF8" stroke-width="6"/><path d="M85 24v62M40 55h90" stroke="#FFFDF8" stroke-width="4"/>
<rect x="186" y="66" width="84" height="46" rx="14" fill="#8B4DF5"/><path d="M206 110l-6 18 22-18z" fill="#8B4DF5"/><g fill="#FFFDF8"><circle cx="210" cy="89" r="5"/><circle cx="228" cy="89" r="5"/><circle cx="246" cy="89" r="5"/></g>
<rect x="284" y="92" width="72" height="40" rx="12" fill="#FFD447"/><path d="M336 130l8 16-22-16z" fill="#FFD447"/><path d="M302 112h36" stroke="#1E1530" stroke-width="5" stroke-linecap="round"/>
<g fill="#8B5E3C"><rect x="332" y="184" width="56" height="9" rx="3"/><rect x="380" y="112" width="9" height="76" rx="3"/><rect x="334" y="192" width="7" height="52"/><rect x="380" y="192" width="7" height="52"/></g>
<path d="M376 110h17v50h-17z" fill="#F4A300"/><rect x="342" y="160" width="30" height="24" rx="5" fill="#E5533D"/><path d="M350 160c0-12 14-12 14 0" fill="none" stroke="#B93C2A" stroke-width="3"/>
<rect x="178" y="170" width="164" height="12" rx="4" fill="#8B5E3C"/><rect x="255" y="182" width="10" height="56" fill="#6E4729"/><rect x="225" y="236" width="70" height="8" rx="3" fill="#6E4729"/>
<g fill="#5B16D0"><path d="M242 170v-18a18 18 0 0 1 36 0v18z"/><path d="M242 158l-16-8v8z"/><circle cx="260" cy="132" r="4"/></g><path d="M278 150c14-2 16 12 4 16" fill="none" stroke="#5B16D0" stroke-width="5"/>
<rect x="196" y="156" width="24" height="14" rx="4" fill="#FFFDF8" stroke="#CDC2AE" stroke-width="1.5"/><rect x="300" y="156" width="24" height="14" rx="4" fill="#FFFDF8" stroke="#CDC2AE" stroke-width="1.5"/>
<path d="M208 150c-4-6 4-10 0-16M312 150c-4-6 4-10 0-16" stroke="#F4A300" stroke-width="3" fill="none" stroke-linecap="round"/>
<g fill="#5B16D0"><rect x="52" y="184" width="62" height="9" rx="3"/><rect x="52" y="112" width="9" height="76" rx="3"/><rect x="54" y="192" width="7" height="52"/><rect x="104" y="192" width="7" height="52"/><rect x="54" y="216" width="56" height="5"/></g>
<g transform="rotate(-8 87 175)"><rect x="72" y="166" width="30" height="18" rx="2" fill="#FFD447"/><path d="M79 172h14M79 178h9" stroke="#1E1530" stroke-width="2"/></g>` },

];
