/* ===================================================================
   WORLD BITES · Full Application
   + Unified Step-by-Step Back Navigation (Browser / Keyboard / Button)
   + Smart Back Button Labels + Fixed Profile Close + Working Nav/Home/Help
   + UNIQUE RECIPES FOR EVERY FOOD & BEVERAGE
   =================================================================== */
if (navHome) {
  navHome.addEventListener('click', (e) => {
    // We don't preventDefault here because we want the app's 
    // original logic to switch the view to Home.
    // We just add the scroll behavior.
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
/* =================== HELPERS =================== */
let __imgLock = 1000;
function nextImg(keyword) {
  return `https://loremflickr.com/600/400/${encodeURIComponent(keyword)}?lock=${__imgLock++}`;
}
const getImg = (name) => nextImg(name);
const rndRating = () => (Math.random() * (5 - 3.5) + 3.5).toFixed(1);
const rndPrep = () => Math.floor(Math.random() * 60 + 15) + " min";
const rndPrice = () => { const p = ["$", "$$", "$$$"]; return p[Math.floor(Math.random() * p.length)]; };

/* ===================================================================
   ⭐ CUSTOM IMAGE OVERRIDES ⭐
   =================================================================== */

const FOOD_IMAGES = {

  /* ---------- SRI LANKA ---------- */
  "Kottu Roti": "B/Sr/k.jpg",
  "Hoppers": "B/Sr/h.jpg",
  "Rice & Curry": "B/Sr/rc.jpg",
  "String Hoppers": "B/Sr/sh.jpg",
  "Lamprais": "B/Sr/l.jpg",
  "Pol Roti": "B/Sr/p.jpg",
  "Kiribath": "B/Sr/kk.jpg",
  "Pittu": "B/Sr/pp.jpg",
  "Watalappam": "B/Sr/w.jpg",
  "Fish Ambul Thiyal": "B/Sr/f.jpg",
  "Jaffna Crab Curry": "B/Sr/j.jpg",
  "Isso Wade": "B/Sr/i.jpg",
  "Kukul Mas Curry": "B/Sr/13_Kukul_Mas_Curry.jpg",
  "Parippu": "B/Sr/14_Parippu.jpg",
  "Lunu Miris": "B/Sr/15_Lunu_Miris.jpg",
  "Milk Rice": "B/Sr/16_Milk_Rice.jpg",
  "Manioc Curry": "B/Sr/17_Manioc_Curry.jpg",
  "Achcharu": "B/Sr/18_Achcharu.jpg",
  "Kool": "B/Sr/19_Kool.jpg",
  "Godamba Roti": "B/Sr/20_Godamba_Roti.jpg",

  /* ---------- INDIA ---------- */
  "Butter Chicken": "B/In/butter-chicken.jpg",
  "Biryani": "B/In/biryani.jpg",
  "Masala Dosa": "B/In/masala-dosa.jpg",
  "Chole Bhature": "B/In/chole-bhature.jpg",
  "Palak Paneer": "B/In/palak-paneer.jpg",
  "Rogan Josh": "B/In/rogan-josh.jpg",
  "Tandoori Chicken": "B/In/tandoori-chicken.jpg",
  "Pav Bhaji": "B/In/pav-bhaji.jpg",
  "Pani Puri": "B/In/pani-puri.jpg",
  "Samosa": "B/In/samosa.jpg",
  "Idli": "B/In/idli.jpg",
  "Vada": "B/In/vada.jpg",
  "Dal Makhani": "B/In/dal-makhani.jpg",
  "Aloo Paratha": "B/In/aloo-paratha.jpg",
  "Vindaloo": "B/In/vindaloo.jpg",
  "Malai Kofta": "B/In/malai-kofta.jpg", 
  "Dhokla": "B/In/dhokla.jpg",
  "Vada Pav": "B/In/vada-pav.jpg",
  "Hyderabadi Biryani": "B/In/hyderabadi-biryani.jpg",
  "Gulab Jamun": "B/In/gulab-jamun.jpg",

  /* ---------- THAILAND ---------- */
  "Pad Thai": "B/Th/pad-thai.webp",
  "Tom Yum": "B/Th/tom-yum.jpg",
  "Massaman Curry": "B/Th/massaman-curry.webp",
  "Green Curry": "B/Th/green-curry.webp",
  "Red Curry": "B/Th/red-curry.Jpeg",
  "Pad See Ew": "B/Th/pad-see-ew.webp",
  "Som Tam": "B/Th/som-tam.jpg",
  "Khao Pad": "B/Th/khao-pad.jpg",
  "Pad Kra Pao": "B/Th/pad-kra-pao.jpg",
  "Mango Sticky Rice": "B/Th/mango-sticky-rice.jpg",
  "Thai Fish Cakes": "B/Th/fish-cakes.jpg",
  "Boat Noodles": "B/Th/boat-noodles.jpg",
  "Khao Soi": "B/Th/khao-soi.jpg",
  "Thai Basil Chicken": "B/Th/basil-chicken.jpg",
  "Panang Curry": "B/Th/panang-curry.jpg",

  /* ---------- JAPAN ---------- */
  "Sushi": "B/Jp/sushi.jpg",
  "Ramen": "B/Jp/ramen.jpg",
  "Tempura": "B/Jp/tempura.jpg",
  "Takoyaki": "B/Jp/takoyaki.jpg",
  "Okonomiyaki": "B/Jp/okonomiyaki.jpg",
  "Udon": "B/Jp/udon.jpg",
  "Soba": "B/Jp/soba.jpg",
  "Onigiri": "B/Jp/onigiri.jpg",
  "Tonkatsu": "B/Jp/tonkatsu.jpg",
  "Yakitori": "B/Jp/yakitori.jpg",
  "Gyoza": "B/Jp/gyoza.jpg",
  "Sukiyaki": "B/Jp/sukiyaki.jpg",
  "Shabu-Shabu": "B/Jp/shabu-shabu.jpg",
  "Japanese Curry": "B/Jp/curry.jpg",
  "Unagi Don": "B/Jp/unagi-don.jpg",
  "Miso Soup": "B/Jp/miso-soup.jpg",
  "Karaage": "B/Jp/karaage.jpg",
  "Tamagoyaki": "B/Jp/tamagoyaki.jpg",
  "Mochi": "B/Jp/mochi.jpg",
  "Taiyaki": "B/Jp/taiyaki.jpg",

  /* ---------- CHINA ---------- */
  "Peking Duck": "B/Cn/peking-duck.jpeg",
  "Dim Sum": "B/Cn/dim-sum.jpeg",
  "Kung Pao Chicken": "B/Cn/kung-pao-chicken.jpeg",
  "Mapo Tofu": "B/Cn/mapo-tofu.jpeg",
  "Chow Mein": "B/Cn/chow-mein.jpeg",
  "Fried Rice": "B/Cn/fried-rice.jpeg",
  "Hot Pot": "B/Cn/hot-pot.jpeg",
  "Xiaolongbao": "B/Cn/xiaolongbao.jpeg",
  "Char Siu": "B/Cn/char-siu.jpeg",
  "Sweet and Sour Pork": "B/Cn/Sweet and Sour Pork.jpeg",
  "Dan Dan Noodles": "B/Cn/Dan Dan Noodles.jpeg",
  "Wonton Soup": "B/Cn/Wonton Soup.jpeg",
  "Spring Rolls": "B/Cn/Spring Rolls.jpeg",
  "Jianbing": "B/Cn/Jianbing.jpeg",
  "Scallion Pancakes": "B/Cn/Scallion Pancakes.jpeg",
  "Twice-Cooked Pork": "B/Cn/Twice_Cooked Pork.jpeg",
  "Congee": "B/Cn/Congee.jpeg",
  "Biang Biang Noodles": "B/Cn/Biang Biang Noodles.jpeg",
  "Steamed Fish": "B/Cn/Steamed Fish.jpeg",
  "Mooncakes": "B/Cn/Mooncakes.jpeg",                     // Note: Screenshot shows Caps

  /* ---------- SOUTH KOREA ---------- */
  "Bibimbap": "B/Kr/Bibimbap.jpeg",
  "Bingsu": "B/Kr/Bingsu.jpeg",
  "Bulgogi": "B/Kr/Bulgogi.jpeg",
  "Galbi": "B/Kr/Galbi.jpeg",
  "Hotteok": "B/Kr/Hotteok.jpeg",
  "Jajangmyeon": "B/Kr/Jajangmyeon.jpeg",
  "Japchae": "B/Kr/Japchae.jpeg",
  "Kimbap": "B/Kr/Kimbap.jpeg",
  "Kimchi Fried Rice": "B/Kr/Kimchi Fried Rice.jpeg",
  "Kimchi Jjigae": "B/Kr/Kimchi Jjigae.jpeg",
  "Kimchi Pancakes": "B/Kr/Kimchi Pancakes.jpeg",
  "Korean BBQ": "B/Kr/Korean BBQ.jpeg",
  "Korean Fried Chicken": "B/Kr/Korean Fried Chicken.jpeg",
  "Mandu": "B/Kr/Mandu.jpeg",
  "Naengmyeon": "B/Kr/Naengmyeon.jpeg",
  "Samgyeopsal": "B/Kr/Samgyeopsal.jpeg",
  "Samgyetang": "B/Kr/Samgyetang.jpeg",
  "Sundubu Jjigae": "B/Kr/Sundubu Jjigae.jpeg",
  "Tteokbokki": "B/Kr/Tteokbokki.jpeg",
  "FuáGochujang Chicken": "B/Kr/FuáGochujang Chicken.jpeg",

  /* ---------- VIETNAM ---------- */
   "Banh Xeo": "B/Vn/Banh Xeo.jpeg",
  "Cha Ca": "B/Vn/Cha Ca.jpeg",
  "Banh Cuon": "B/Vn/Banh Cuon.jpeg",
  "Che Ba Mau": "B/Vn/Che Ba Mau.jpeg",
  "Banh Mi": "B/Vn/Banh Mi.jpeg",
  "Com Tam": "B/Vn/Com Tam.jpeg",
  "Bo Kho": "B/Vn/Bo Kho.jpeg",
  "Goi Cuon": "B/Vn/Goi Cuon.jpeg",
  "Bun Bo Hue": "B/Vn/Bun Bo Hue.jpeg",
  "Hu Tieu": "B/Vn/Hu Tieu.jpeg",
  "Bun Cha": "B/Vn/Bun Cha.jpeg",
  "Pho": "B/Vn/Pho.jpeg",
  "Bun Thit Nuong": "B/Vn/Bun Thit Nuong.jpeg",
  "Vietnamese Spring Rolls": "B/Vn/Vietnamese Spring Rolls.jpeg",
  "Cao Lau": "B/Vn/Cao Lau.jpeg",

  /* ---------- INDONESIA ---------- */
  "Ayam Penyet": "B/Id/Ayam Penyet.jpeg",
  "Nasi Goreng": "B/Id/Nasi Goreng.jpeg",
  "Bakso": "B/Id/Bakso.jpeg",
  "Nasi Padang": "B/Id/Nasi Padang.jpeg",
  "Bebek Betutu": "B/Id/Bebek Betutu.jpeg",
  "Nasi Uduk": "B/Id/Nasi Uduk.jpeg",
  "Gudeg": "B/Id/Gudeg.jpeg",
  "Opor Ayam": "B/Id/Opor Ayam.jpeg",
  "Martabak": "B/Id/Martabak.jpeg",
  "Pecel Lele": "B/Id/Pecel Lele.jpeg",
  "Mie Goreng": "B/Id/Mie Goreng.jpeg",
  "Pempek": "B/Id/Pempek.jpeg",

  /* ---------- Malayasiya ---------- */
  "Apam Balik": "B/MY/Apam Balik.jpeg",
  "Kuih Lapis": "B/MY/Kuih Lapis.jpeg",
  "Roti Canai": "B/MY/Roti Canai.jpeg",
  "Assam Laksa": "B/MY/Assam Laksa.jpeg",
  "Laksa": "B/MY/Laksa.jpeg",
  "Satay": "B/MY/Satay.jpeg",
  "Bak Kut Teh": "B/MY/Bak Kut Teh.jpeg",
  "Mee Goreng Mamak": "B/MY/Mee Goreng Mamak.jpeg",
  "Cendol": "B/MY/Cendol.jpeg",
  "Nasi Kandar": "B/MY/Nasi Kandar.jpeg",
  "Char Kway Teow": "B/MY/Char Kway Teow.jpeg",
  "Nasi Kerabu": "B/MY/Nasi Kerabu.jpeg",
  "Curry Laksa": "B/MY/Curry Laksa.jpeg",
  "Nasi Lemak": "B/MY/Nasi Lemak.jpeg",
  "Hainanese Chicken Rice": "B/MY/Hainanese Chicken Rice.jpeg",
  "Rendang": "B/MY/Rendang.jpeg",
  "Hokkien Mee": "B/MY/Hokkien Mee.jpeg",
  "Rojak": "B/MY/Rojak.jpeg",

/* ---------- PHilipinas ---------- */
  "Adobo": "B/Ph/Adobo.jpeg",
  "Sinigang": "B/Ph/Sinigang.jpeg",
  "Lechon": "B/Ph/Lechon.jpeg",
  "Kare-Kare": "B/Ph/Kare-Kare.jpeg",
  "Pancit": "B/Ph/Pancit.jpeg",
  "Lumpia": "B/Ph/Lumpia.jpeg",
  "Sisig": "B/Ph/Sisig.jpeg",
  "Chicken Inasal": "B/Ph/Chicken Inasal.jpeg",
  "Halo-Halo": "B/Ph/Halo-Halo.jpeg",
  "Arroz Caldo": "B/Ph/Arroz Caldo.jpeg",
  "Bicol Express": "B/Ph/Bicol Express.jpeg",
  "Tapsilog": "B/Ph/Tapsilog.jpeg",
  "Laing": "B/Ph/Laing.jpeg",
  "Dinuguan": "B/Ph/Dinuguan.jpeg",
  "Turon": "B/Ph/Turon.jpeg",
  "Bulalo": "B/Ph/Bulalo.jpeg",
  "Pinakbet": "B/Ph/Pinakbet.jpeg",
  "Longganisa": "B/Ph/Longganisa.jpeg",
  "Bibingka": "B/Ph/Bibingka.jpeg",
  "Puto": "B/Ph/Puto.jpeg",

  /* ---------- Itally ---------- */
  "Pizza Margherita": "B/It/Pizza_Margherita.jpg",
  "Pasta Carbonara": "B/It/Pasta_Carbonara.jpg",
  "Lasagna": "B/It/Lasagna.jpg",
  "Risotto": "B/It/Risotto.jpg",
  "Ravioli": "B/It/Ravioli.jpg",
  "Gnocchi": "B/It/Gnocchi.jpg",
  "Fettuccine Alfredo": "B/It/Fettuccine_Alfredo.jpg",
  "Spaghetti Bolognese": "B/It/Spaghetti_Bolognese.jpg",
  "Osso Buco": "B/It/Osso_Buco.jpg",
  "Arancini": "B/It/Arancini.jpg",
  "Bruschetta": "B/It/Bruschetta.jpg",
  "Caprese Salad": "B/It/Caprese_Salad.jpg",
  "Parmigiana": "B/It/Parmigiana.jpg",
  "Tortellini": "B/It/Tortellini.jpg",
  "Pesto Pasta": "B/It/Pesto_Pasta.jpg",
  "Focaccia": "B/It/Focaccia.jpg",
  "Polenta": "B/It/Polenta.jpg",
  "Tiramisu": "B/It/Tiramisu.jpg",
  "Cannoli": "B/It/Cannoli.jpg",

  /* ---------- France ---------- */

    "Croissant": "B/Fr/Croissant.jpg",
  "Coq au Vin": "B/Fr/Coq au Vin.jpg",
  "Ratatouille": "B/Fr/Ratatouille.jpg",
  "Bouillabaisse": "B/Fr/Bouillabaisse.jpg",
  "Beef Bourguignon": "B/Fr/Beef Bourguignon.jpg",
  "Quiche Lorraine": "B/Fr/Quiche Lorraine.jpg",
  "French Onion Soup": "B/Fr/French Onion Soup.jpg",
  "Duck Confit": "B/Fr/Duck Confit.jpg",
  "Escargots": "B/Fr/Escargots.jpg",
  "Cassoulet": "B/Fr/Cassoulet.jpg",
  "Croque Monsieur": "B/Fr/Croque Monsieur.jpg",
  "Niçoise Salad": "B/Fr/Niçoise Salad.jpg",
  "Soufflé": "B/Fr/Soufflé.jpg",
  "Crêpes": "B/Fr/Crêpes.jpg",
  "Galette": "B/Fr/Galette.jpg",
  "Tarte Tatin": "B/Fr/Tarte Tatin.jpg",
  "Macarons": "B/Fr/Macarons.jpg",
  "Éclair": "B/Fr/Éclair.jpg",
  "Crème Brûlée": "B/Fr/Crème Brûlée.jpg",
  "Pain au Chocolat": "B/Fr/Pain au Chocolat.jpg",

/* ---------- Spain ---------- */
    "Paella": "B/Es/1Paella.jpg",
  "Tapas": "B/Es/Tapas.jpg",
  "Gazpacho": "B/Es/Gazpacho.jpg",
  "Tortilla Española": "B/Es/Tortilla Española.jpg",
  "Patatas Bravas": "B/Es/Patatas Bravas.jpg",
  "Jamón Ibérico": "B/Es/Jamón Ibérico.jpg",
  "Churros": "B/Es/Churros.jpg",
  "Croquetas": "B/Es/Croquetas.jpg",
  "Gambas al Ajillo": "B/Es/Gambas al Ajillo.jpg",
  "Pulpo a la Gallega": "B/Es/Pulpo a la Gallega.jpg",
  "Pan con Tomate": "B/Es/Pan con Tomate.jpg",
  "Fabada Asturiana": "B/Es/Fabada Asturiana.jpg",
  "Pisto": "B/Es/Pisto.jpg",
  "Albóndigas": "B/Es/Albóndigas.jpg",
  "Empanadas Gallegas": "B/Es/Empanadas Gallegas.jpg",
  "Crema Catalana": "B/Es/Crema Catalana.jpg",

/* ---------- Greece ---------- */
    "Moussaka": "B/Gr/Moussaka.jpg",
  "Souvlaki": "B/Gr/Souvlaki.jpg",
  "Greek Salad": "B/Gr/Greek Salad (Horiatiki).jpg",
  "Spanakopita": "B/Gr/Spanakopita.jpg",
  "Dolmades": "B/Gr/Dolmades.jpg",
  "Gyros": "B/Gr/Gyros.jpg",
  "Tzatziki": "B/Gr/. Tzatzik.jpg",
  "Pastitsio": "B/Gr/Pastitsio.jpg",
  "Gemista": "B/Gr/Gemista.jpg",
  "Fasolada": "B/Gr/Fasolada.jpg",
  "Kleftiko": "B/Gr/Kleftiko.jpg",
  "Saganaki": "B/Gr/Saganaki.jpg",
  "Tiropita": "B/Gr/Tiropita.jpg",
  "Loukoumades": "B/Gr/Loukoumades.jpg",
  "Baklava": "B/Gr/Baklava.jpg",
  "Koulouri": "B/Gr/Koulouri.jpg",

  /* ---------- Turksh ---------- */
    "Kebab": "B/Tr/Kebab.jpg",
  "Baklava": "B/Tr/Baklava.jpg",
  "Menemen": "B/Tr/Menemen.jpg",
  "Lahmacun": "B/Tr/Lahmacun.jpg",
  "Pide": "B/Tr/Pide.jpg",
  "İskender Kebab": "B/Tr/İskender Kebab.jpg",
  "Mantı": "B/Tr/Mantı.jpg",
  "Köfte": "B/Tr/Köfte.jpg",
  "Börek": "B/Tr/Börek.jpg",
  "Dolma": "B/Tr/Dolma.jpg",
  "Gözleme": "B/Tr/Gözleme.jpg",
  "Mercimek Çorbası": "B/Tr/Mercimek Çorbası (Red Lentil Soup).jpg",
  "İmam Bayıldı": "B/Tr/İmam Bayıldı.jpg",
  "Künefe": "B/Tr/Künefe.jpg",
  "Simit": "B/Tr/Simit.jpg",
  "Turkish Delight": "B/Tr/Turkish Delight (Lokum).jpg",
  "Su Böreği": "B/Tr/Su Böreği.jpg",
  "Adana Kebab": "B/Tr/Adana Kebab.jpg",

   /* ---------- Mexi ---------- */
  "Tacos al Pastor": "B/Mx/Tacos al Pastor.jpg",
  "Enchiladas": "B/Mx/Enchiladas.jpg",
  "Chiles en Nogada": "B/Mx/Chiles en Nogada.jpg",
  "Quesadillas": "B/Mx/Quesadillas.jpg",
  "Burritos": "B/Mx/Burritos.jpg",
  "Tamales": "B/Mx/Tamales.jpg",
  "Pozole": "B/Mx/Pozole.jpg",
  "Mole Poblano": "B/Mx/Mole Poblano.jpg",
  "Chilaquiles": "B/Mx/Chilaquiles.jpg",
  "Tostadas": "B/Mx/Tostadas.jpg",
  "Elote": "B/Mx/Elote.jpg",
  "Carnitas": "B/Mx/Carnitas.jpg",
  "Cochinita Pibil": "B/Mx/Cochinita Pibil.jpg",
  "Birria": "B/Mx/Birria.jpg",
  "Sopes": "B/Mx/Sopes.jpg",
  "Flautas": "B/Mx/Flautas.jpg",
  "Menudo": "B/Mx/Menudo.jpg",
  "Guacamole": "B/Mx/Guacamole.jpg",
  "Churros": "B/Mx/Churros.jpg",
  "Tres Leches Cake": "B/Mx/Tres Leches Cake.jpg",

   /* ---------- Canada ---------- */
     "Poutine": "B/Ca/Picture159.jpg",
  "Butter Tarts": "B/Ca/Picture160.jpg",
  "Montreal Bagel": "B/Ca/Picture161.jpg",
  "Tourtière": "B/Ca/Picture162.jpg",
  "Peameal Bacon Sandwich": "B/Ca/Picture163.jpg",
  "Nanaimo Bars": "B/Ca/Picture164.jpg",
  "Bannock": "B/Ca/Picture165.jpg",
  "Split Pea Soup": "B/Ca/Picture166.jpg",
  "Montreal Smoked Meat": "B/Ca/Picture167.jpg",
  "BeaverTails": "B/Ca/Picture168.jpg",
  "Halifax Donair": "B/Ca/Picture169.jpg",
  "Saskatoon Berry Pie": "B/Ca/Picture170.jpg",

  /* ---------- Brazil ---------- */
  "Feijoada": "B/Br/Picture181.jpg",
  "Pão de Queijo": "B/Br/Picture182.jpg",
  "Moqueca": "B/Br/Picture183.jpg",
  "Coxinha": "B/Br/Picture184.jpg",
  "Brigadeiro": "B/Br/Picture185.jpg",
  "Acarajé": "B/Br/Picture186.jpg",
  "Churrasco": "B/Br/Picture187.jpg",
  "Farofa": "B/Br/Picture188.jpg",
  "Vatapá": "B/Br/Picture189.jpg",
  "Baião de Dois": "B/Br/Picture190.jpg",
  "Pastel": "B/Br/Picture191.jpg",
  "Escondidinho": "B/Br/Picture192.jpg",
  "Bobó de Camarão": "B/Br/Picture193.jpg",
  "Canjica": "B/Br/Picture194.jpg",
  "Pudim": "B/Br/Picture195.jpg",

  /* ---------- Argintina ---------- */
  "Asado": "B/Ar/Picture206.jpg",
  "Empanadas": "B/Ar/Picture207.jpg",
  "Milanesa": "B/Ar/Picture208.jpg",
  "Choripán": "B/Ar/Picture209.jpg",
  "Provoleta": "B/Ar/Picture210.jpg",
  "Locro": "B/Ar/Picture211.jpg",
  "Matambre": "B/Ar/Picture212.jpg",
  "Humita": "B/Ar/Picture213.jpg",
  "Fugazzeta": "B/Ar/Picture214.jpg",
  "Alfajores": "B/Ar/Picture215.jpg",
  "Dulce de Leche Pancakes": "B/Ar/Picture216.jpg",
  "Carbonada": "B/Ar/Picture217.jpg",

  /* ---------- Peru ---------- */
    "Ceviche": "B/Pe/Picture228.jpg",
  "Lomo Saltado": "B/Pe/Picture230.jpg",
  "Ají de Gallina": "B/Pe/Picture231.jpg",
  "Anticuchos": "B/Pe/Picture232.jpg",
  "Causa Limeña": "B/Pe/Picture233.jpg",
  "Papa a la Huancaína": "B/Pe/Picture234.jpg",
  "Rocoto Relleno": "B/Pe/Picture235.jpg",
  "Arroz Chaufa": "B/Pe/Picture236.jpg",
  "Pollo a la Brasa": "B/Pe/Picture237.jpg",
  "Seco de Cordero": "B/Pe/Picture238.jpg",
  "Tiradito": "B/Pe/Picture239.jpg",
  "Suspiro a la Limeña": "B/Pe/Picture240.jpg",

  /* ---------- Colombia ---------- */
  "Arepas": "B/Co/Picture251.jpg",
  "Bandeja Paisa": "B/Co/Picture252.jpg",
  "Ajiaco": "B/Co/Picture253.jpg",
  "Sancocho": "B/Co/Picture254.jpg",
  "Empanadas Colombianas": "B/Co/Picture255.jpg",
  "Patacones": "B/Co/Picture256.jpg",
  "Lechona": "B/Co/Picture257.jpg",
  "Changua": "B/Co/Picture258.jpg",
  "Tamales Tolimenses": "B/Co/Picture259.jpg",
  "Pandebono": "B/Co/Picture260.jpg",
  "Buñuelos": "B/Co/Picture261.jpg",
  "Aborrajados": "B/Co/Picture262.jpg",

  /* ---------- Colombia ---------- */
  "Tagine": "B/Ma/Picture272.jpg",
  "Couscous": "B/Ma/Picture274.jpg",
  "Pastilla": "B/Ma/Picture275.jpg",
  "Harira": "B/Ma/Picture276.jpg",
  "Rfissa": "B/Ma/Picture277.jpg",
  "Mechoui": "B/Ma/Picture278.jpg",
  "Zaâlouk": "B/Ma/Picture279.jpg",
  "Briouats": "B/Ma/Picture280.jpg",
  "Moroccan Chicken with Preserved Lemons": "B/Ma/Picture281.jpg",
  "Seffa": "B/Ma/Picture282.jpg",
  "Chebakia": "B/Ma/Picture283.jpg",
  "Msemen": "B/Ma/Picture284.jpg",
  "Baghrir": "B/Ma/Picture285.jpg",

  /* ---------- Morocco ---------- */
  "Tagine": "B/Ma/Picture272.jpg",
  "Couscous": "B/Ma/Picture274.jpg",
  "Pastilla": "B/Ma/Picture275.jpg",
  "Harira": "B/Ma/Picture276.jpg",
  "Rfissa": "B/Ma/Picture277.jpg",
  "Mechoui": "B/Ma/Picture278.jpg",
  "Zaalouk": "B/Ma/Picture279.jpg",
  "Briouats": "B/Ma/Picture280.jpg",
  "Moroccan Chicken with Preserved Lemons": "B/Ma/Picture281.jpg",
  "Seffa": "B/Ma/Picture282.jpg",
  "Chebakia": "B/Ma/Picture283.jpg",
  "Msemen": "B/Ma/Picture284.jpg",

  /* ---------- Egypt ---------- */
    "Basbousa": "B/Eg/Basbousa/Blog-1080-x-1350-px-23.jpg",
  "Falafel": "B/Eg/Falafel/Egyptian-Falafel-Taameya-square.jpg",
  "Ful Medames": "B/Eg/Ful Medames/foul-mudammas-recipe-10.jpg",
  "Hawawshi": "B/Eg/Hawawshi/hawawshi-recipe-6.jpg",
  "Koshari": "B/Eg/Koshari/images (1).jpg",
  "Mahshi": "B/Eg/Mahshi/images.jpg",
  "Macarona Bechamel": "B/Eg/Macarona Bechamel/macarona-bechamel-card.webp",
  "Mahshi (Alt)": "B/Eg/Mahshi/receta-mahshi.jpg",

/* ---------- Labon ---------- */
  "Hummus": "B/Lb/1.jpg",
  "Shawarma": "B/Lb/aa.jpg",
  "Tabbouleh": "B/Lb/images (1).jpg",
  "Fattoush": "B/Lb/images (1)s.jpg",
  "Kibbeh": "B/Lb/images.jpg",
  "Manakish": "B/Lb/IMG_3465.jpg",
  "Baba Ghanoush": "B/Lb/j.jpg",
  "Mujadara": "B/Lb/l.jpg",
  "Kafta": "B/Lb/Lebanese-Stuffed-Grape-Leaves-26-1.jpg",
  "Shish Taouk": "B/Lb/Lebanese-Tabbouleh-Salad-TIMG.jpg",
  "Warak Enab": "B/Lb/uu.jpg",
  "Maamoul": "B/Lb/Maamoul.jpg" ,

  /* ---------- South Africa ---------- */
    "Braai": "B/Za/biltong-1024x673.webp",
  "Biltong": "B/Za/ccx.jpg",
  "Bobotie": "B/Za/g.jpg",
  "Bunny Chow": "B/Za/h.jpg",
  "Boerewors": "B/Za/images (1).jpg",
  "Chakalaka": "B/Za/images.jpg",
  "Vetkoek": "B/Za/jj.jpg",
  "Potjiekos": "B/Za/k.jpg",
  "Malva Pudding": "B/Za/kk.jpg",
  "Koeksisters": "B/Za/mmm.jpg",
  "Sosaties": "B/Za/vv.jpg",
  "Pap and Vleis": "B/Za/vvv.jpg",

   /* ---------- Nigeria ---------- */
  "Jollof Rice": "B/Ng/Jollof_Rice_recjpe.jpg",
  "Pepper Soup": "B/Ng/paper soup.jpg",
  "Egusi Soup": "B/Ng/soup.jpg",
  "Pounded Yam": "B/Ng/Pounded Yam.jpg",
  "Suya": "B/Ng/suya.jpg",
  "Moi Moi": "B/Ng/Moi-Moi-moin-moin-1.jpg",
  "Akara": "B/Ng/Akara.jpg",
  "Efo Riro": "B/Ng/efro.jpg",
  "Ofada Rice": "B/Ng/roce.jpg",
  "Banga Soup": "B/Ng/banga.jpg",
  "Amala": "B/Ng/amala-8473.jpg",
  "Puff-Puff": "B/Ng/puff puff.jpg",
  "Nigerian Fried Rice": "B/Ng/Nigerian-Fried-Rice-1x1-1.jpg",
  "Edikang Ikong": "B/Ng/edikga.jpg",

  /* ---------- Kenya ---------- */
  "Nyama Choma": "B/Ke/nayma.jpg",
  "Ugali": "B/Ke/ugali.jpg",
  "Sukuma Wiki": "B/Ke/sikuma.jpg",
  "Githeri": "B/Ke/githri.jpg",
  "Mukimo": "B/Ke/mukki.jpg",
  "Chapati": "B/Ke/Chapati-6.jpg",
  "Pilau": "B/Ke/pitt.jpg",
  "Irio": "B/Ke/Irio.jpg",
  "Maharagwe": "B/Ke/maha.jpg",
  "Mandazi": "B/Ke/mandazi.jpg",
  "Kenyan Beef Stew": "B/Ke/beef.jpg",
  "Matoke": "B/Ke/mata.jpg",

/* ---------- Ethiopia ---------- */
  "Injera": "B/Et/infa.jpg",
  "Doro Wat": "B/Et/Doc.jpg",
  "Tibs": "B/Et/Tibs.jpg",
  "Kitfo": "B/Et/kitfo.jpg",
  "Shiro": "B/Et/shiro.jpg",
  "Misir Wat": "B/Et/misri.jpg",
  "Kik Alicha": "B/Et/kik.jpg",
  "Firfir": "B/Et/Fir.jpg",
  "Dulet": "B/Et/Dule.jpg",
  "Chechebsa": "B/Et/chec.jpg",
  "Gomen": "B/Et/Gomen.jpg",
  "Genfo": "B/Et/Gend.jpg",


  /* ---------- Germany ---------- */
    "Currywurst": "B/De/curry.jpg",
  "Pretzel": "B/De/pre.jpg",
  "Sauerbraten": "B/De/batdf.jpg",
  "Bratwurst": "B/De/btre.jpg",
  "Schnitzel": "B/De/ch.jpg",
  "Spätzle": "B/De/spa.jpg",
  "Kartoffelsalat": "B/De/katod.jpg",
  "Schweinshaxe": "B/De/scki.jpg",
  "Königsberger Klopse": "B/De/kagni.jpg",
  "Maultaschen": "B/De/mauta.jpg",
  "Rouladen": "B/De/rou.jpg",
  "Black Forest Cake": "B/De/cake.jpg",
  "Apfelstrudel": "B/De/ape.jpg",
  "Stollen": "B/De/stollen.jpg",
  "Kartoffelpuffer": "B/De/puffer.jpg",


 /* ---------- Us ---------- */
  "Fish and Chips": "B/Gb/. Chicken and Waffles.png",
  "Shepherd's Pie": "B/Gb/Apple Pie.png",
  "Cottage Pie": "B/Gb/Buffalo Wings.png",
  "Full English Breakfast": "B/Gb/Clam Chowder.png",
  "Bangers and Mash": "B/Gb/Corn Dogs.png",
  "Sunday Roast": "B/Gb/Cornbread.png",
  "Yorkshire Pudding": "B/Gb/Fried Chicken.png",
  "Cornish Pasty": "B/Gb/Gourmet Cheeseburger with Crispy Fries.png",
  "Steak and Kidney Pie": "B/Gb/Gumbo.png",
  "Toad in the Hole": "B/Gb/hot dogs.png",
  "Scotch Egg": "B/Gb/Jambalaya.png",
  "Welsh Rarebit": "B/Gb/Mac & Cheese.png",
  "Sticky Toffee Pudding": "B/Gb/Meatloaf.png",
  "Eton Mess": "B/Gb/New York Pizza.png",
  "Bread and Butter Pudding": "B/Gb/Pancakes.png",
  "Philly Cheesesteak": "B/Gb/Philly Cheesesteak.png",
  "Pulled Pork Sandwich": "B/Gb/Pulled Pork Sandwich.png",
  "qwe": "B/Gb/qwe.png",

   /* ---------- Netherland ---------- */
  "Stroopwafels": "B/Nl/strooft.jpg",
  "Bitterballen": "B/Nl/bitte.jpg",
  "Stamppot": "B/Nl/stamf.jpg",
  "Erwtensoep": "B/Nl/erwvtute.jpg",
  "Poffertjes": "B/Nl/proffe.jpg",
  "Haring": "B/Nl/haring.jpg",
  "Kroket": "B/Nl/koreat.jpg",
  "Dutch Pancakes": "B/Nl/dutvh.jpg",
  "Oliebollen": "B/Nl/olie.jpg",
  "Appeltaart": "B/Nl/appeltaart.jpg",


/* ---------- Russia ---------- */
  "Borscht": "B/Ru/borch.jpg",
  "Pelmeni": "B/Ru/pelmin.jpg",
  "Beef Stroganoff": "B/Ru/beef.jpg",
  "Blini": "B/Ru/bilni.jpg",
  "Shchi": "B/Ru/schchi.jpg",
  "Pirozhki": "B/Ru/piroch.jpg",
  "Olivier Salad": "B/Ru/olivers.jpg",
  "Solyanka": "B/Ru/soly.jpg",
  "Golubtsy": "B/Ru/golc.jpg",
  "Syrniki": "B/Ru/symni.jpg",
  "Kulebyaka": "B/Ru/kulblech.jpg",
  "Medovik": "B/Ru/meldoc.jpg",


     /* ---------- Australia ---------- */
  "Meat Pie": "B/Au/meat.jpg",
  "Barramundi": "B/Au/barraz.jpg",
  "Lamingtons": "B/Au/limston.jpg",
  "Chicken Parmigiana": "B/Au/chicken.jpg",
  "Sausage Sizzle": "B/Au/kiing.jpg",
  "Damper": "B/Au/damper.jpg",
  "Anzac Biscuits": "B/Au/Anzac.jpg",
  "Fairy Bread": "B/Au/fairy.jpg",
  "Pavlova": "B/Au/pavlon.jpg",
  "Moreton Bay Bug": "B/Au/mareto.jpg",
  "Kangaroo Steak": "B/Au/kangaroo.jpg", 
  "Vanilla Slice": "B/Au/vanila.jpg",

  /* ---------- Nether zerland ---------- */
    "Hangi": "B/Nz/hangi.jpg",
  "Lamb Roast": "B/Nz/lamb.jpg",
  "Pavlova": "B/Nz/pavlona.jpg",
  "Whitebait Fritters": "B/Nz/frittewr.jpg",
  "Bluff Oysters": "B/Nz/bluff.jpg",
  "Mince Pie": "B/Nz/pie.jpg",
  "Hokey Pokey Ice Cream": "B/Nz/hocke.jpg",
  "Māori Rewena Bread": "B/Nz/rewena.jpg",
  "Cheese Rolls": "B/Nz/cheese.jpg",
  "Afghans": "B/Nz/afghan.jpg",
  "Kūmara Chips": "B/Nz/chips.jpg",
  "Anzac Biscuits": "B/Nz/anazaz.jpg",

   /* ---------- Soudi ---------- */
     "Kabsa": "B/Sa/Kabsa.jpg",
  "Mandi": "B/Sa/Mandi.jpg",
  "Jareesh": "B/Sa/Jareesh.jpg",
  "Saleeg": "B/Sa/Saleeg.jpg",
  "Mutabbaq": "B/Sa/mutabbaq.jpg",
  "Thareed": "B/Sa/thareed.jpg",
  "Harees": "B/Sa/Hareesh.jpg",
  "Sambousek": "B/Sa/Sambousek.jpg",
  "Ma'amoul": "B/Sa/maamoul.jpg",
  "Luqaimat": "B/Sa/luqaimat.jpg",

  /* ---------- Bangaladesh ---------- */
    "Hilsa Curry": "B/Bd/hilsa curry.jpg",
  "Bhuna Khichuri": "B/Bd/Bhuna khichuri.webp",
  "Panta Bhat": "B/Bd/panta bhat.jpg",
  "Fuchka": "B/Bd/Fuchka.webp",
  "Chingri Malai Curry": "B/Bd/Chingri+Malai+Curry.webp",
  "Kacchi Biryani": "B/Bd/kacchi-biryani.jpg",
  "Beef Bhuna": "B/Bd/beef bhuna.jpg",
  "Shorshe Ilish": "B/Bd/shorshe_ilish.jpg",
  "Pitha": "B/Bd/pitha.jpg",
  "Mishti Doi": "B/Bd/mishti doi.jpg",


/* ---------- Nepal ---------- */
  "Momo": "B/Np/momo.jpg",
  "Dal Bhat": "B/Np/Dal-Bhat.jpg",
  "Thukpa": "B/Np/thukpa.jpg",
  "Sel Roti": "B/Np/nepal-sel-roti.webp",
  "Chatamari": "B/Np/chatamari.jpg",
  "Gundruk": "B/Np/Gundruk.webp",
  "Sekuwa": "B/Np/sekuwa.webp",
  "Yomari": "B/Np/yomari.jpg",
  "Kwati": "B/Np/kwati.webp",
  "Aloo Tama": "B/Np/aloo tama.webp",

/* ---------- Manmar ---------- */
  "Mohinga": "B/Mm/mohinga.jpg",
  "Laphet Thoke": "B/Mm/laphet thoke.jpg",
  "Shan Noodles": "B/Mm/Shan-Noodles.webp",
  "Ohn No Khao Swè": "B/Mm/ohn no khao swe.webp",
  "Burmese Curry": "B/Mm/Burmese curry.jpg",
  "Mont Lin Ma Yar": "B/Mm/mont lin ma yar.webp",
  "Nan Gyi Thoke": "B/Mm/Nan-Gyi-Thoke.webp",
  "Tohu Thoke": "B/Mm/tohu thoke.jpg",
  "Kyay Oh": "B/Mm/kyay oh.jpg",
  "Burmese Samosa Salad": "B/Mm/burmese samosa salad.jpg",

   /* ---------- Poland ---------- */
     "Pierogi": "B/Pl/pierogi.jpg",
  "Bigos": "B/Pl/bigos.jpg",
  "Żurek": "B/Pl/zurek.jpg",
  "Gołąbki": "B/Pl/golabki.jpg",
  "Placki Ziemniaczane": "B/Pl/Placki ziemniaczane.jpg",
  "Kotlet Schabowy": "B/Pl/kotlet schabowy.jpg",
  "Barszcz": "B/Pl/barszcz.jpg",
  "Kiełbasa": "B/Pl/Kielbasa.jpg",
  "Pączki": "B/Pl/paczki.jpg",
  "Makowiec": "B/Pl/makowiec.jpg",

            /* ---------- Germany ---------- */
             /* ---------- Germany ---------- */
              /* ---------- Germany ---------- */



};

const DRINK_IMAGES = {

  /* ---------- SRI LANKA ---------- */
  "Ceylon Tea": "B/Sr/ceylon-tea.jpg",
  "King Coconut Water": "B/Sr/king-coconut.jpg",
  "Faluda": "B/Sr/faluda.jpg",
  "Wood Apple Juice": "B/Sr/wood-apple-juice.jpg",
  "Belimal": "B/Sr/belimal.jpg",
  "Ranawara Tea": "B/Sr/ranawara-tea.jpg",
  "Ginger Tea": "B/Sr/ginger-tea.jpg",
  "Lime Juice": "B/Sr/lime-juice.jpg",
  "Iramusu Drink": "B/Sr/iramusu.jpg",
  "Soursop Juice": "B/Sr/soursop-juice.jpg",

  /* ---------- INDIA ---------- */
  "Masala Chai": "B/In/masala-chai.jpg",
  "Mango Lassi": "B/In/mango-lassi.jpg",
  "Nimbu Pani": "B/In/nimbu-pani.jpg",
  "Thandai": "B/In/thandai.jpg",
  "Jaljeera": "B/In/jaljeera.jpg",
  "Aam Panna": "B/In/aam-panna.jpg",
  "Badam Milk": "B/In/badam-milk.jpg",
  "Filter Coffee": "B/In/filter-coffee.jpg",
  "Sugarcane Juice": "B/In/sugarcane-juice.jpg",
  "Rose Milk": "B/In/rose-milk.jpg",
  "Kokum Sharbat": "B/In/kokum-sharbat.jpg",
  "Sol Kadhi": "B/In/sol-kadhi.jpg",

  /* ---------- THAILAND ---------- */
  "Thai Iced Tea": "B/Th/thai-iced-tea.jpg",
  "Thai Iced Coffee": "B/Th/thai-iced-coffee.jpg",
  "Coconut Water": "B/Th/coconut-water.jpg",
  "Butterfly Pea Tea": "B/Th/butterfly-pea-tea.jpg",
  "Lemongrass Tea": "B/Th/lemongrass-tea.jpg",
  "Thai Milk Tea": "B/Th/thai-milk-tea.jpg",
  "Pandan Drink": "B/Th/pandan-drink.jpg",
  "Chrysanthemum Tea": "B/Th/chrysanthemum-tea.jpg",
  "Roselle Juice": "B/Th/roselle-juice.jpg",
  "Nam Manao": "B/Th/nam-manao.jpg",

  /* ---------- JAPAN ---------- */
  "Matcha": "B/Jp/matcha.jpg",
  "Sencha": "B/Jp/sencha.jpg",
  "Genmaicha": "B/Jp/genmaicha.jpg",
  "Hojicha": "B/Jp/hojicha.jpg",
  "Ramune": "B/Jp/ramune.jpg",
  "Mugicha": "B/Jp/mugicha.jpg",
  "Amazake": "B/Jp/amazake.jpg",
  "Calpis": "B/Jp/calpis.jpg",
  "Yuzu Tea": "B/Jp/yuzu-tea.jpg",
  "Sakura Tea": "B/Jp/sakura-tea.jpg",
  "Melon Soda": "B/Jp/melon-soda.jpg",
  "Umeshu": "B/Jp/umeshu.jpg",

  /* ---------- CHINA ---------- */
  "Bubble Tea": "B/Cn/Bubble Tea.jpeg",
  "Chrysanthemum Tea": "B/Cn/Chrysanthemum Tea.jpeg",
  "Jasmine tea": "B/Cn/Jasmine tea.jpeg",
  "Oolong Tea": "B/Cn/Oolong Tea.jpeg",
  "Osmanthus Tea": "B/Cn/Osmanthus Tea.jpeg",
  "Plum Juice": "B/Cn/Plum Juice.jpeg",
  "Pu-erh Tea": "B/Cn/Pu-erh Tea.jpeg",
  "Soy Milk": "B/Cn/Soy Milk.jpeg",
  "Winter Melon Tea": "B/Cn/Winter Melon Tea.jpeg",
  "Wong Lo Kat Herbal Tea": "B/Cn/Wong Lo Kat Herbal Tea.jpeg",

  /* ---------- SOUTH KOREA ---------- */
  "Banana Milk": "B/Kr/Banana Milk.jpeg",
  "Barley Tea": "B/Kr/Barley Tea.jpeg",
  "Citron Tea": "B/Kr/Citron Tea.jpeg",
  "Corn tea": "B/Kr/Corn tea.jpeg",
  "Korean Pear Juice": "B/Kr/Korean Pear Juice.jpeg",
  "Misugaru": "B/Kr/Misugaru.jpeg",
  "Omija tea": "B/Kr/Omija tea.jpeg",
  "Sikhye": "B/Kr/Sikhye.jpeg",
  "Sujeonggwa": "B/Kr/Sujeonggwa.jpeg",

  /* ---------- VIETNAM ---------- */
   "Vietnamese Coffee": "B/Vn/Vietnamese Coffee.jpeg",
  "Egg Coffee": "B/Vn/Egg Coffee.jpeg",
  "Coconut Coffee": "B/Vn/Coconut Coffee.jpeg",
  "Salt Coffee": "B/Vn/Salt Coffee.jpeg",
  "Sugarcane Juice": "B/Vn/Sugarcane Juice.jpeg",
  "Fresh Coconut Water": "B/Vn/Fresh Coconut Water.jpeg",
  "Artichoke Tea": "B/Vn/Artichoke Tea.jpeg",
  "Kumquat Tea": "B/Vn/Kumquat Tea.jpeg",
  "Vietnamese Iced Tea": "B/Vn/Vietnamese Iced Tea.jpeg",
  "Pennywort Juice": "B/Vn/Pennywort Juice.jpeg",
  "Gado-Gado": "B/Vn/Gado-Gado.jpeg",

  /* ---------- INDONESIA ---------- */
    "Bajigur": "B/Id/Bajigur.jpeg",
  "Kopi Tubruk": "B/Id/Kopi Tubruk.jpeg",
  "Bandrek": "B/Id/Bandrek.jpeg",
  "Teh Botol": "B/Id/Teh Botol.jpeg",
  "Es Cendol": "B/Id/Es Cendol.jpeg",
  "Wedang Jahe": "B/Id/Wedang Jahe.jpeg",
  "Es Doger": "B/Id/Es Doger.jpeg",
  "Es Teler": "B/Id/Es Teler.jpeg",
  "Jamu": "B/Id/Jamu.jpeg",
  "Kopi Luwak": "B/Id/Kopi Luwak.jpeg",

  /* ---------- MALAYSIA ---------- */
   "Air Mata Kucing": "B/My/Air Mata Kucing.jpeg",
  "Sirap Limau": "B/My/Sirap Limau.jpeg",
  "Bandung": "B/My/Bandung.jpeg",
  "Teh Tarik": "B/My/Teh Tarik.jpeg",
  "Barley Water": "B/My/Barley Water.jpeg",
  "White Coffee": "B/My/White Coffee.jpeg",
  "Coconut Shake": "B/My/Coconut Shake.jpeg",
  "Kopi O": "B/My/Kopi O.jpeg",
  "Milo Dinosaur": "B/My/Milo Dinosaur.jpeg",
  "Nutmeg Juice": "B/My/Nutmeg Juice.jpeg",

  /* ---------- SINGAPORE ---------- */
  "Barley Water": "B/Sg/Barley Water.jpeg",
  "Sugarcane Juice": "B/Sg/Sugarcane Juice.jpeg",
  "Chrysanthemum Tea": "B/Sg/Chrysanthemum Tea.jpeg",
  "Teh": "B/Sg/Teh.jpeg",
  "Coconut Water": "B/Sg/Coconut Water.jpeg",
  "FuáBandung": "B/Sg/FuáBandung.jpeg",
  "Kopi": "B/Sg/Kopi.jpeg",
  "Lime Juice": "B/Sg/Lime Juice.jpeg",
  "Milo Dinosaur": "B/Sg/Milo Dinosaur.jpeg",
  "Soy Milk": "B/Sg/Soy Milk.jpeg",

  /* ---------- PHILIPPINES ---------- */
  "Buko juice": "B/Ph/Buko juice.jpeg",
  "Salabat": "B/Ph/Salabat.jpeg",
  "Calamansi Juice": "B/Ph/Calamansi Juice.jpeg",
  "Taho": "B/Ph/Taho.jpeg",
  "Guyabano Juice": "B/Ph/Guyabano Juice.jpeg",
  "Tsokolate": "B/Ph/Tsokolate.jpeg",
  "Kapeng Barako": "B/Ph/Kapeng Barako.jpeg",
  "Melon Juice": "B/Ph/Melon Juice.jpeg",
  "Pandan Drink": "B/Ph/Pandan Drink.jpeg",
  "Sago't Gulaman": "B/Ph/Sago't Gulaman.jpeg",

  /* ---------- ITALY ---------- */
    "Affogato": "B/It/Affogato.jpg",
  "Limoncello": "B/It/Limoncello.jpg",
  "Caffe_Latte": "B/It/Caffe_Latte.jpg",
  "Macchiato": "B/It/Macchiato.jpg",
  "Cappuccino": "B/It/Cappuccino.jpg",
  "Orzata": "B/It/Orzata.jpg",
  "Chinotto": "B/It/Chinotto.jpg",
  "Espresso": "B/It/Espresso.jpg",
  "Granita": "B/It/Granita.jpg",
  "Italian_Hot_Chocolate": "B/It/Italian_Hot_Chocolate.jpg",

 /*---------- FRANCE ---------- */
"Café au Lait": "B/Sr/ceylon-tea.jpg",
"Orangina": "B/Sr/king-coconut.jpg",
"Café Liégeois": "B/Sr/faluda.jpg",
"Sirop à l'Eau": "B/Sr/wood-apple-juice.jpg",
"Citron Pressé (2)": "B/Sr/belimal.jpg",
"Diabolo Menthe": "B/Sr/ranawara-tea.jpg",
"French Apple Cider": "B/Sr/ginger-tea.jpg",
"French Hot Chocolate": "B/Sr/lime-juice.jpg",
"French Lemonade": "B/Sr/iramusu.jpg",

/* ---------- SPAIN ---------- */
"Horchata": "B/Sr/soursop-juice.jpg",
"Café con Leche": "B/In/masala-chai.jpg",
"Granizado": "B/In/mango-lassi.jpg",
"Mosto": "B/In/nimbu-pani.jpg",
"Agua de Valencia": "B/In/thandai.jpg",
"Cacaolat": "B/In/jaljeera.jpg",
"Spanish Hot Chocolate": "B/In/aam-panna.jpg",
"Lemon Granizado": "B/In/badam-milk.jpg",
"Sangria": "B/In/filter-coffee.jpg",
"Tinto de Verano": "B/In/sugarcane-juice.jpg",

/* ---------- GREECE ---------- */
"Greek Coffee": "B/In/rose-milk.jpg",
"Frappé": "B/In/kokum-sharbat.jpg",
"Freddo Espresso": "B/In/sol-kadhi.jpg",
"Freddo Cappuccino": "B/Th/thai-iced-tea.jpg",
"Mountain Tea": "B/Th/thai-iced-coffee.jpg",
"Soumada": "B/Th/coconut-water.jpg",
"Lemonada": "B/Th/butterfly-pea-tea.jpg",
"Mastiha Drink": "B/Th/lemongrass-tea.jpg",
"Greek Hot Chocolate": "B/Th/thai-milk-tea.jpg",
"Tsipouro": "B/Th/pandan-drink.jpg",

/* ---------- TURKEY ---------- */
"Turkish Coffee": "B/Th/chrysanthemum-tea.jpg",
"Turkish Tea": "B/Th/roselle-juice.jpg",
"Ayran": "B/Th/nam-manao.jpg",
"Salep": "B/Jp/matcha.jpg",
"Şalgam": "B/Jp/sencha.jpg",
"Boza": "B/Jp/genmaicha.jpg",
"Sherbet": "B/Jp/hojicha.jpg",
"Pomegranate Juice": "B/Jp/ramune.jpg",
"Turkish Lemonade": "B/Jp/mugicha.jpg",
"Apple Tea": "B/Jp/amazake.jpg",

/* ---------- MEXICO ---------- */
"Horchata (MX)": "B/Jp/calpis.jpg",
"Agua de Jamaica": "B/Jp/yuzu-tea.jpg",
"Agua de Tamarindo": "B/Jp/sakura-tea.jpg",
"Atole": "B/Jp/melon-soda.jpg",
"Champurrado": "B/Jp/umeshu.jpg",
"Agua de Sandía": "B/Cn/Bubble Tea.jpeg",
"Mexican Hot Chocolate": "B/Cn/Chrysanthemum Tea.jpeg",
"Agua de Piña": "B/Cn/Jasmine tea.jpeg",
"Tepache": "B/Cn/Oolong Tea.jpeg",
"Agua de Guayaba": "B/Cn/Osmanthus Tea.jpeg",

/* ---------- USA ---------- */
"Lemonade": "B/Cn/Plum Juice.jpeg",
"Sweet Tea": "B/Cn/Pu-erh Tea.jpeg",
"Root Beer": "B/Cn/Soy Milk.jpeg",
"Apple Cider": "B/Cn/Winter Melon Tea.jpeg",
"Milkshake": "B/Cn/Wong Lo Kat Herbal Tea.jpeg",
"Egg Cream": "B/Kr/Banana Milk.jpeg",
"Arnold Palmer": "B/Kr/Barley Tea.jpeg",
"Iced Coffee": "B/Kr/Citron Tea.jpeg",
"Hot Chocolate (US)": "B/Kr/Corn tea.jpeg",
"Cream Soda": "B/Kr/Korean Pear Juice.jpeg",

/* ---------- CANADA ---------- */
"Maple Latte": "B/Kr/Misugaru.jpeg",
"Caesar": "B/Kr/Omija tea.jpeg",
"Ice Cider": "B/Kr/Sikhye.jpeg",
"Birch Beer": "B/Kr/Sujeonggwa.jpeg",
"Maple Milk": "B/Vn/Vietnamese Coffee.jpeg",
"Blueberry Juice": "B/Vn/Egg Coffee.jpeg",
"Iced Capp": "B/Vn/Coconut Coffee.jpeg",
"Labrador Tea": "B/Vn/Salt Coffee.jpeg",
"Saskatoon Berry Juice": "B/Vn/Sugarcane Juice.jpeg",
"Hot Apple Cider": "B/Vn/Fresh Coconut Water.jpeg",

/* ---------- BRAZIL ---------- */
"Guaraná": "B/Vn/Artichoke Tea.jpeg",
"Açaí Smoothie": "B/Vn/Kumquat Tea.jpeg",
"Caldo de Cana": "B/Vn/Vietnamese Iced Tea.jpeg",
"Chimarrão": "B/Vn/Pennywort Juice.jpeg",
"Tereré": "B/Vn/Gado-Gado.jpeg",
"Vitamina de Abacate": "B/Id/Bajigur.jpeg",
"Suco de Maracujá": "B/Id/Kopi Tubruk.jpeg",
"Água de Coco": "B/Id/Bandrek.jpeg",
"Brazilian Lemonade": "B/Id/Teh Botol.jpeg",
"Cupuaçu Juice": "B/Id/Es Cendol.jpeg",

/* ---------- ARGENTINA ---------- */
"Yerba Mate": "B/Id/Wedang Jahe.jpeg",
"Mate Cocido": "B/Id/Es Doger.jpeg",
"Submarino": "B/Id/Es Teler.jpeg",
"Café Cortado": "B/Id/Jamu.jpeg",
"Licuado de Banana": "B/Id/Kopi Luwak.jpeg",
"Pomelo Soda": "B/My/Air Mata Kucing.jpeg",
"Dulce de Leche Milkshake": "B/My/Sirap Limau.jpeg",
"Hot Chocolate (AR)": "B/My/Bandung.jpeg",
"Fresh Peach Juice": "B/My/Teh Tarik.jpeg",
"Tereré (AR)": "B/My/Barley Water.jpeg",

/* ---------- PERU ---------- */
"Chicha Morada": "B/My/White Coffee.jpeg",
"Emoliente": "B/My/Coconut Shake.jpeg",
"Maracuyá Juice": "B/My/Kopi O.jpeg",
"Lucuma Shake": "B/My/Milo Dinosaur.jpeg",
"Inca Kola": "B/My/Nutmeg Juice.jpeg",
"Peruvian Coffee": "B/Sg/Barley Water.jpeg",
"Aguaymanto Juice": "B/Sg/Sugarcane Juice.jpeg",
"Camu Camu Juice": "B/Sg/Chrysanthemum Tea.jpeg",
"Quinoa Drink": "B/Sg/Teh.jpeg",
"Purple Corn Drink": "B/Sg/Coconut Water.jpeg",

/* ---------- COLOMBIA ---------- */
"Colombian Coffee": "B/Sg/FuáBandung.jpeg",
"Aguapanela": "B/Sg/Kopi.jpeg",
"Chocolate Santafereño": "B/Sg/Lime Juice.jpeg",
"Lulada": "B/Sg/Milo Dinosaur.jpeg",
"Champús": "B/Sg/Soy Milk.jpeg",
"Salpicón": "B/Ph/Buko juice.jpeg",
"Masato": "B/Ph/Salabat.jpeg",
"Guarapo": "B/Ph/Calamansi Juice.jpeg",
"Oat Drink": "B/Ph/Taho.jpeg",
"Borojó Juice": "B/Ph/Guyabano Juice.jpeg",

/* ---------- MOROCCO ---------- */
"Mint Tea": "B/Ph/Tsokolate.jpeg",
"Orange Juice (MA)": "B/Ph/Kapeng Barako.jpeg",
"Avocado Smoothie": "B/Ph/Melon Juice.jpeg",
"Almond Milk": "B/Ph/Pandan Drink.jpeg",
"Spiced Coffee": "B/Ph/Sago't Gulaman.jpeg",
"Lemon Verbena Tea": "B/It/Affogato.jpg",
"Pomegranate Juice (MA)": "B/It/Limoncello.jpg",
"Date Shake": "B/It/Caffe_Latte.jpg",
"Moroccan Herbal Tea": "B/It/Macchiato.jpg",
"Fresh Sugarcane Juice": "B/It/Cappuccino.jpg",

/* ---------- EGYPT ---------- */
"Hibiscus Tea": "B/It/Orzata.jpg",
"Sugarcane Juice (EG)": "B/It/Chinotto.jpg",
"Sahlab": "B/It/Espresso.jpg",
"Karkadeh": "B/It/Granita.jpg",
"Tamarind Juice (EG)": "B/It/Italian_Hot_Chocolate.jpg",
"Qamar al-Din": "B/Sr/ceylon-tea.jpg",
"Sobya": "B/Sr/king-coconut.jpg",
"Licorice Drink": "B/Sr/faluda.jpg",
"Lemon Mint Juice": "B/Sr/wood-apple-juice.jpg",
"Doum Juice": "B/Sr/belimal.jpg",

/* ---------- LEBANON ---------- */
"Jallab": "B/Sr/ranawara-tea.jpg",
"Lemonade (LB)": "B/Sr/ginger-tea.jpg",
"Ayran (LB)": "B/Sr/lime-juice.jpg",
"Tamarind Juice (LB)": "B/Sr/iramusu.jpg",
"Rose Water Drink": "B/Sr/soursop-juice.jpg",
"Licorice Drink (LB)": "B/In/masala-chai.jpg",
"Carob Juice": "B/In/mango-lassi.jpg",
"Orange Blossom Drink": "B/In/nimbu-pani.jpg",
"Fresh Pomegranate Juice (LB)": "B/In/thandai.jpg",
"Mint Lemonade": "B/In/jaljeera.jpg",

/* ---------- SOUTH AFRICA ---------- */
"Rooibos Tea": "B/In/aam-panna.jpg",
"Amarula Cream": "B/In/badam-milk.jpg",
"Mageu": "B/In/filter-coffee.jpg",
"Rock Shandy": "B/In/sugarcane-juice.jpg",
"Honeybush Tea": "B/In/rose-milk.jpg",
"Ginger Beer (ZA)": "B/In/kokum-sharbat.jpg",
"Rooibos Latte": "B/In/sol-kadhi.jpg",
"Hibiscus Tea (ZA)": "B/Th/thai-iced-tea.jpg",
"Amasi": "B/Th/thai-iced-coffee.jpg",
"Appletiser": "B/Th/coconut-water.jpg",

/* ---------- NIGERIA ---------- */
"Zobo Drink": "B/Th/butterfly-pea-tea.jpg",
"Kunu": "B/Th/lemongrass-tea.jpg",
"Chapman": "B/Th/thai-milk-tea.jpg",
"Palm Wine": "B/Th/pandan-drink.jpg",
"Tiger Nut Milk": "B/Th/chrysanthemum-tea.jpg",
"Fura da Nono": "B/Th/roselle-juice.jpg",
"Ginger Drink (NG)": "B/Th/nam-manao.jpg",
"Tamarind Juice (NG)": "B/Jp/matcha.jpg",
"Coconut Water (NG)": "B/Jp/sencha.jpg",
"Nigerian Coffee": "B/Jp/genmaicha.jpg",

/* ---------- KENYA ---------- */
"Kenyan AA Coffee": "B/Jp/hojicha.jpg",
"Chai": "B/Jp/ramune.jpg",
"Dawa": "B/Jp/mugicha.jpg",
"Uji": "B/Jp/amazake.jpg",
"Mursik": "B/Jp/calpis.jpg",
"Sugarcane Juice (KE)": "B/Jp/yuzu-tea.jpg",
"Passion Fruit Juice": "B/Jp/sakura-tea.jpg",
"Tamarind Juice (KE)": "B/Jp/melon-soda.jpg",
"Madafu": "B/Jp/umeshu.jpg",
"Hibiscus Tea (KE)": "B/Cn/Bubble Tea.jpeg",

/* ---------- ETHIOPIA ---------- */
"Ethiopian Coffee": "B/Cn/Chrysanthemum Tea.jpeg",
"Tej": "B/Cn/Jasmine tea.jpeg",
"Spris": "B/Cn/Oolong Tea.jpeg",
"Shai": "B/Cn/Osmanthus Tea.jpeg",
"Buna": "B/Cn/Plum Juice.jpeg",
"Berz": "B/Cn/Pu-erh Tea.jpeg",
"Avocado Juice (ET)": "B/Cn/Soy Milk.jpeg",
"Mango Juice (ET)": "B/Cn/Winter Melon Tea.jpeg",
"Spiced Tea (ET)": "B/Cn/Wong Lo Kat Herbal Tea.jpeg",
"Lemon Ginger Tea": "B/Kr/Banana Milk.jpeg",

/* ---------- GERMANY ---------- */
"Apfelschorle": "B/Kr/Barley Tea.jpeg",
"Spezi": "B/Kr/Citron Tea.jpeg",
"Fassbrause": "B/Kr/Corn tea.jpeg",
"Malzbier": "B/Kr/Korean Pear Juice.jpeg",
"German Coffee": "B/Kr/Misugaru.jpeg",
"Kinderpunsch": "B/Kr/Omija tea.jpeg",
"Eiskaffee": "B/Kr/Sikhye.jpeg",
"Hot Chocolate (DE)": "B/Kr/Sujeonggwa.jpeg",
"Apple Juice (DE)": "B/Vn/Vietnamese Coffee.jpeg",
"Herbal Tea (DE)": "B/Vn/Egg Coffee.jpeg",

/* ---------- UK ---------- */
"English Breakfast Tea": "B/Vn/Coconut Coffee.jpeg",
"Earl Grey": "B/Vn/Salt Coffee.jpeg",
"Lemon Barley Water": "B/Vn/Sugarcane Juice.jpeg",
"Dandelion and Burdock": "B/Vn/Fresh Coconut Water.jpeg",
"Ginger Beer (UK)": "B/Vn/Artichoke Tea.jpeg",
"Hot Chocolate (UK)": "B/Vn/Kumquat Tea.jpeg",
"Apple Cider (UK)": "B/Vn/Vietnamese Iced Tea.jpeg",
"Blackcurrant Cordial": "B/Vn/Pennywort Juice.jpeg",
"Cream Soda (UK)": "B/Vn/Gado-Gado.jpeg",
"Lemonade (UK)": "B/Id/Bajigur.jpeg",

/* ---------- NETHERLANDS ---------- */
"Chocomel": "B/Id/Kopi Tubruk.jpeg",
"Koffie Verkeerd": "B/Id/Bandrek.jpeg",
"Anijsmelk": "B/Id/Teh Botol.jpeg",
"Karnemelk": "B/Id/Es Cendol.jpeg",
"Dutch Hot Chocolate": "B/Id/Wedang Jahe.jpeg",
"Apple Juice (NL)": "B/Id/Es Doger.jpeg",
"Mint Tea (NL)": "B/Id/Es Teler.jpeg",
"Buttermilk (NL)": "B/Id/Jamu.jpeg",
"Lemonade (NL)": "B/Id/Kopi Luwak.jpeg",

/* ---------- RUSSIA ---------- */
"Kvass": "B/My/Air Mata Kucing.jpeg",
"Mors": "B/My/Sirap Limau.jpeg",
"Kompot": "B/My/Bandung.jpeg",
"Sbiten": "B/My/Teh Tarik.jpeg",
"Ryazhenka": "B/My/Barley Water.jpeg",
"Kefir": "B/My/White Coffee.jpeg",
"Kissel": "B/My/Coconut Shake.jpeg",
"Russian Tea": "B/My/Kopi O.jpeg",
"Cranberry Juice": "B/My/Milo Dinosaur.jpeg",
"": "B/My/Nutmeg Juice.jpeg",

/* ---------- AUSTRALIA ---------- */
"Flat White": "B/Sg/Barley Water.jpeg",
"Lemon and Lime Bitters": "B/Sg/Sugarcane Juice.jpeg",
"Ginger Beer (AU)": "B/Sg/Chrysanthemum Tea.jpeg",
"Iced Coffee (AU)": "B/Sg/Teh.jpeg",
"Milo": "B/Sg/Coconut Water.jpeg",
"Lemon Myrtle Tea": "B/Sg/FuáBandung.jpeg",
"Australian Lemonade": "B/Sg/Kopi.jpeg",
"Macadamia Milk": "B/Sg/Lime Juice.jpeg",
"Passion Fruit Juice (AU)": "B/Sg/Milo Dinosaur.jpeg",
"Iced Chocolate": "B/Sg/Soy Milk.jpeg",

/* ---------- NEW ZEALAND ---------- */
"Flat White (NZ)": "B/Ph/Buko juice.jpeg",
"Lemon & Paeroa": "B/Ph/Salabat.jpeg",
"Feijoa Juice": "B/Ph/Calamansi Juice.jpeg",
"Manuka Honey Tea": "B/Ph/Taho.jpeg",
"Kawakawa Tea": "B/Ph/Guyabano Juice.jpeg",
"Ginger Beer (NZ)": "B/Ph/Tsokolate.jpeg",
"Hokey Pokey Milkshake": "B/Ph/Kapeng Barako.jpeg",
"Blackcurrant Juice": "B/Ph/Melon Juice.jpeg",
"Kiwifruit Smoothie": "B/Ph/Pandan Drink.jpeg",
"Lemonade (NZ)": "B/Ph/Sago't Gulaman.jpeg",

/* ---------- SAUDI ARABIA ---------- */
"Saudi Coffee": "B/It/Affogato.jpg",
"Jallab (SA)": "B/It/Limoncello.jpg",
"Qamar al-Din (SA)": "B/It/Caffe_Latte.jpg",
"Tamarind Juice (SA)": "B/It/Macchiato.jpg",
"Mint Tea (SA)": "B/It/Cappuccino.jpg",
"Sobia": "B/It/Orzata.jpg",
"Lemon Mint Juice (SA)": "B/It/Chinotto.jpg",
"Arabic Tea": "B/It/Espresso.jpg",
"Date Milkshake": "B/It/Granita.jpg",
"Rose Milk (SA)": "B/It/Italian_Hot_Chocolate.jpg",

/* ---------- UAE ---------- */
"Karak Chai": "B/Sr/ceylon-tea.jpg",
"Arabic Coffee": "B/Sr/king-coconut.jpg",
"Jallab (UAE)": "B/Sr/faluda.jpg",
"Lemon Mint Juice (UAE)": "B/Sr/wood-apple-juice.jpg",
"Vimto": "B/Sr/belimal.jpg",
"Tamarind Juice (UAE)": "B/Sr/ranawara-tea.jpg",
"Saffron Milk": "B/Sr/ginger-tea.jpg",
"Date Shake (UAE)": "B/Sr/lime-juice.jpg",
"Rose Milk (UAE)": "B/Sr/iramusu.jpg",
"Laban": "B/Sr/soursop-juice.jpg",

/* ---------- IRAN ---------- */
"Doogh": "B/In/masala-chai.jpg",
"Persian Tea": "B/In/mango-lassi.jpg",
"Sharbat-e Sekanjabin": "B/In/nimbu-pani.jpg",
"Khakshir": "B/In/thandai.jpg",
"Tokhme Sharbati": "B/In/jaljeera.jpg",
"Gol Gav Zaban Tea": "B/In/aam-panna.jpg",
"Sour Cherry Juice": "B/In/badam-milk.jpg",
"Persian Saffron Drink": "B/In/filter-coffee.jpg",
"Rosewater Sherbet": "B/In/sugarcane-juice.jpg",
"Carrot Juice (IR)": "B/In/rose-milk.jpg",

/* ---------- PAKISTAN ---------- */
"Doodh Patti": "B/In/kokum-sharbat.jpg",
"Kashmiri Chai": "B/In/sol-kadhi.jpg",
"Lassi": "B/Th/thai-iced-tea.jpg",
"Rooh Afza": "B/Th/thai-iced-coffee.jpg",
"Sugarcane Juice (PK)": "B/Th/coconut-water.jpg",
"Sattu Drink": "B/Th/butterfly-pea-tea.jpg",
"Lemon Soda": "B/Th/lemongrass-tea.jpg",
"Falooda (PK)": "B/Th/thai-milk-tea.jpg",
"Almond Milk (PK)": "B/Th/pandan-drink.jpg",
"Tamarind Sharbat": "B/Th/chrysanthemum-tea.jpg",

/* ---------- BANGLADESH ---------- */
"Borhani": "B/Th/roselle-juice.jpg",
"Lassi (BD)": "B/Th/nam-manao.jpg",
"Seven-Layer Tea": "B/Jp/matcha.jpg",
"Sugarcane Juice (BD)": "B/Jp/sencha.jpg",
"Aam Panna (BD)": "B/Jp/genmaicha.jpg",
"Coconut Water (BD)": "B/Jp/hojicha.jpg",
"Lemon Sherbet": "B/Jp/ramune.jpg",
"Milk Tea (BD)": "B/Jp/mugicha.jpg",
"Tamarind Drink": "B/Jp/amazake.jpg",
"Green Mango Juice": "B/Jp/calpis.jpg",

/* ---------- NEPAL ---------- */
"Chiya": "B/Jp/yuzu-tea.jpg",
"Butter Tea": "B/Jp/sakura-tea.jpg",
"Lassi (NP)": "B/Jp/melon-soda.jpg",
"Mohi": "B/Jp/umeshu.jpg",
"Tongba": "B/Cn/Bubble Tea.jpeg",
"Chhaang": "B/Cn/Chrysanthemum Tea.jpeg",
"Lemon Tea (NP)": "B/Cn/Jasmine tea.jpeg",
"Mango Lassi (NP)": "B/Cn/Oolong Tea.jpeg",
"Sugarcane Juice (NP)": "B/Cn/Osmanthus Tea.jpeg",
"Herbal Tea (NP)": "B/Cn/Plum Juice.jpeg",

/* ---------- MYANMAR ---------- */
"Burmese Milk Tea": "B/Cn/Pu-erh Tea.jpeg",
"Green Tea (MM)": "B/Cn/Soy Milk.jpeg",
"Sugarcane Juice (MM)": "B/Cn/Winter Melon Tea.jpeg",
"Coconut Water (MM)": "B/Cn/Wong Lo Kat Herbal Tea.jpeg",
"Lime Juice (MM)": "B/Kr/Banana Milk.jpeg",
"Tamarind Juice (MM)": "B/Kr/Barley Tea.jpeg",
"Sweet Corn Drink": "B/Kr/Citron Tea.jpeg",
"Myanmar Coffee": "B/Kr/Corn tea.jpeg",
"Roselle Juice (MM)": "B/Kr/Korean Pear Juice.jpeg",
"Lemon Tea (MM)": "B/Kr/Misugaru.jpeg",

/* ---------- POLAND ---------- */
"Kompot (PL)": "B/Kr/Omija tea.jpeg",
"Polish Tea": "B/Kr/Sikhye.jpeg",
"Hot Chocolate (PL)": "B/Kr/Sujeonggwa.jpeg",
"Apple Juice (PL)": "B/Vn/Vietnamese Coffee.jpeg",
"Blackcurrant Juice (PL)": "B/Vn/Egg Coffee.jpeg",
"Mint Tea (PL)": "B/Vn/Coconut Coffee.jpeg",
"Kefir (PL)": "B/Vn/Salt Coffee.jpeg",
"Buttermilk (PL)": "B/Vn/Sugarcane Juice.jpeg",
"Herbal Tea (PL)": "B/Vn/Fresh Coconut Water.jpeg",
"Fruit Kissel": "B/Vn/Artichoke Tea.jpeg",

/* ---------- PORTUGAL ---------- */
"Galão": "B/Vn/Kumquat Tea.jpeg",
"Bica": "B/Vn/Vietnamese Iced Tea.jpeg",
"Mazagran": "B/Vn/Pennywort Juice.jpeg",
"Portuguese Lemonade": "B/Vn/Gado-Gado.jpeg",
"Orange Juice (PT)": "B/Id/Bajigur.jpeg",
"Hot Chocolate (PT)": "B/Id/Kopi Tubruk.jpeg",
"Chá de Camomila": "B/Id/Bandrek.jpeg",
"Apple Juice (PT)": "B/Id/Teh Botol.jpeg",
"Sumol": "B/Id/Es Cendol.jpeg",
"Iced Coffee (PT)": "B/Id/Wedang Jahe.jpeg",

/* ---------- SWEDEN ---------- */
"Swedish Coffee": "B/Id/Es Doger.jpeg",
"Lingonberry Juice": "B/Id/Es Teler.jpeg",
"Elderflower Cordial": "B/Id/Jamu.jpeg",
"Julmust": "B/Id/Kopi Luwak.jpeg",
"Saft": "B/My/Air Mata Kucing.jpeg",
"Swedish Hot Chocolate": "B/My/Sirap Limau.jpeg",
"Blueberry Soup": "B/My/Bandung.jpeg",
"Rosehip Soup": "B/My/Teh Tarik.jpeg",
"Apple Juice (SE)": "B/My/Barley Water.jpeg",
"Herbal Tea (SE)": "B/My/White Coffee.jpeg",

/* ---------- NORWAY ---------- */
"Norwegian Coffee": "B/My/Coconut Shake.jpeg",
"Solbærtoddy": "B/My/Kopi O.jpeg",
"Apple Juice (NO)": "B/My/Milo Dinosaur.jpeg",
"Cloudberry Juice": "B/My/Nutmeg Juice.jpeg",
"Blackcurrant Juice (NO)": "B/Sg/Barley Water.jpeg",
"Herbal Tea (NO)": "B/Sg/Sugarcane Juice.jpeg",
"Hot Chocolate (NO)": "B/Sg/Chrysanthemum Tea.jpeg",
"Berry Smoothie": "B/Sg/Teh.jpeg",
"Rhubarb Juice": "B/Sg/Coconut Water.jpeg",
"Elderflower Cordial (NO)": "B/Sg/FuáBandung.jpeg",

/* ---------- MONGOLIA ---------- */
"Suutei Tsai": "B/Sg/Kopi.jpeg",
"Airag": "B/Sg/Lime Juice.jpeg",
"Tarag": "B/Sg/Milo Dinosaur.jpeg",
"Mongolian Milk Tea": "B/Sg/Soy Milk.jpeg",
"Sea Buckthorn Juice": "B/Ph/Buko juice.jpeg",
"Fermented Milk Drink": "B/Ph/Salabat.jpeg",
"Herbal Tea (MN)": "B/Ph/Calamansi Juice.jpeg",
"Black Tea (MN)": "B/Ph/Taho.jpeg",
"Milk-Based Tea": "B/Ph/Guyabano Juice.jpeg",
"Berry Juice (MN)": "B/Ph/Tsokolate.jpeg"

  

};

const COUNTRY_IMAGES = {
  "Sri Lanka":"G/lk.webp","India":"G/in.webp","Thailand":"G/th.webp","Japan":"G/jp.webp",
  "China":"G/cn.webp","South Korea":"G/kr.webp","Vietnam":"G/vn.webp","Indonesia":"G/id.webp",
  "Malaysia":"G/mv.webp","Singapore":"G/sg.webp","Philippines":"G/ph.webp","Italy":"G/it.webp",
  "France":"G/fr.webp","Spain":"G/es.webp","Greece":"G/gr.webp","Turkey":"G/tr.webp",
  "Mexico":"G/mx.webp","United States":"G/us.webp","Canada":"G/ca.webp","Brazil":"G/br.webp",
  "Argentina":"G/ar.webp","Peru":"G/pe.webp","Colombia":"G/co.webp","Morocco":"G/ma.webp",
  "Egypt":"G/eg.webp","Lebanon":"G/lb.webp","South Africa":"G/za.webp","Nigeria":"G/ng.webp",
  "Kenya":"G/ke.webp","Ethiopia":"G/et.webp","Germany":"G/de.webp","Russia":"G/ru.webp",
  "Australia":"G/au.webp","New Zealand":"G/nz.webp","Saudi Arabia":"G/sa.webp",
  "United Arab Emirates":"G/ae.webp","Iran":"G/ir.webp","Pakistan":"G/pk.webp",
  "Bangladesh":"G/bd.webp","Nepal":"G/np.webp","Myanmar":"G/my.webp","Poland":"G/pl.webp",
  "Portugal":"G/pt.webp","Sweden":"G/se.webp","Norway":"G/no.webp","Mongolia":"G/mn.webp",
  "United Kingdom":"G/gb.webp","USA":"G/us.webp","Netherlands":"G/nl.webp"};

const RESTAURANT_IMAGES = {
"The Curry Leaf": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7wU-jLI6h0gijeTZZxM3Qobdi1DrgcO-vz86XWPIYcIFH8Ai0RqS-rWU&s=10",
"Spice Garden": "https://q-xx.bstatic.com/xdata/images/hotel/max500/740498029.jpg?k=16b9defb52989c8259eddd49fdb1f1e9da979981a13d94e09b06cfa09f6fc146&o=",
"Bombay Bistro": "https://images.squarespace-cdn.com/content/v1/53d5aa4be4b099ad1b67d015/1708801863955-CWTZ03D8QQMNCICF64Y3/IMG_0857small.jpg",
"Sakura House": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/6e/71/2e/caption.jpg?w=500&h=-1&s=1",
"Trattoria Roma": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/30/44/d0/60/caption.jpg?w=1100&h=1100&s=1",
"Le Petit Café": "https://cdn.thefork.com/tf-lab/image/upload/w_1080,c_fill,q_auto,f_auto/restaurant/a798a45e-2dbd-434f-a1ee-f87839f1083e/0a30d3b8-7b5d-4ecd-9ddc-c27751a61495.jpg",
"Taco Loco": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/25/fb/90/welcome-open-24-7.jpg?w=500&h=-1&s=1",
"Siam Orchid": "https://image.kkday.com/v2/image/get/c_fit%2Cq_55%2Ct_webp%2Cw_960/s1.kkday.com/product_145658/20230616072214_ha7x2/jpg",
"Istanbul Grill": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKIbN56D39cjfrcD5FuwDZQVX1VmtbA_IsyTaTJx9LAbQXQz5Lx-JlRdI&s=10",
"Marrakech Nights": "https://q-xx.bstatic.com/xdata/images/hotel/max500/856397672.jpg?k=d1f9c7c99d57459972e0a4f3ac28b11324093026bdd96f25a6ed36a22e4043a9&o=",
"NYC Diner": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbsR0C_KGQ2RnEuAt54fcdJIwhYgmV7AuU8JadYuFCKlz28yOIN2-FhoA&s=10",
"Berlin Currywurst": "https://res.cloudinary.com/hzekpb1cg/image/upload/q_auto:low/c_fill,h_231,w_373,f_auto/s3/public/prod/s3fs-public/hotel-berlin-alexanderplatz_0106_breakfast-room_24.54efc299-56736.jpg",
"London Fish & Chips": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/17/9d/96/79/view-from-the-street.jpg",
"Dubai Shawarma": "https://media-cdn.tripadvisor.com/media/photo-s/0d/3c/a1/a0/shop-front.jpg",
"Madrid Tapas Bar": "https://cemjqsfu7xw4zjzp.public.blob.vercel-storage.com/content-images/madrid-tapas-guide-interior-madrid-tapas-bar-long.jpg",
"Colombo Kottu House": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZgqEEzL5fzm8ro5YL15X1TY8TiALM6peXjuegiNYEzwtyeHfSif12f_0n&s=10",
"Galle Fort Bistro": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg2cq7UE0RwICrQI8_GUTeRq-MZeDY6ZNH-WSHlIqJgOTpQgCUep9C8N0&s=10",
"Nuwara Eliya Tea Lounge": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6mPs8ypAPmOkMfqg-STLGc7DMiIzI-ALk11JTML2UIg&s=10",
"Jaffna Spice Hub": "https://pix10.agoda.net/hotelImages/409399/0/b3f79ecae772c57566dc8e0a7f764d9b.jpeg?va=1&ce=3&s=450x450",
"Negombo Seafood Shack": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlQ-EFJaehZMcfD9fO8_DMCDtiZHuKk4QH1plr5etjFQ&s=10",
"Kandy Village Kitchen": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_vu5hAsneqXDC1aN8n36zw3kxeTxIZD8xDb3EJ1USjQ&s=10",
"Ella Mountain Cafe": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ16UBLs7DPfPcBS0qBuzHX_gV-WjrjTqVLSFqq4YizJQ&s=10",
"Mirissa Beach Bites": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbZUsl39WFJcPFkG2cLh0rZV2ZuQ8u6pYETpdode7QtQ&s=10",
"Anuradhapura Heritage": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwMqLB_4-cJQNIF3R1KTL72RfNarBwG90Eqc0SRbzCRQ&s=10",
"Trinco Bay Grill": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT4fcH-L9nFL8lMii70-5HO8xM5aK6ya3T4DiQjpDTt_Q&s=10",
"Seoul Food Express": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDL3_bXu6Oq38R5NrWfOyeTU3o3a14gCq1UVOuMjrAKQ&s=10",
"Hanoi Pho House": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPft0uk0wGfSOqbVRP9vOpj_iFsJ7UDKt3arKHBkcwng&s=10",
"Bangkok Street Eats": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPHb12ZwXUBXpDJ543uutP8eYKLX-laAZxkhWXWTPVLA&s=10",
"Athens Taverna": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_jOkg7OLQ9FLGTNNDca-aOVLbgPgdySQj3K7RPni6fA&s=10",
"Beijing Duck Palace": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6RyZ9hm-ozPSpEDLSiaEN6dztvWO46O2VidEsKMYFmA&s=10",
"Lima Ceviche Bar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgqltACqtJ0Tn7kriDgoPYcCJy4wgpd_4KOHeilE9e9g&s=10",
"Cairo Koshari Stop": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnsFE43UVyQdw__UHflj4EnU0RO6LDMaFWRKTja37D9g&s=10",
"Moscow Pelmeni Bar": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4_8evDETu5-xqfIImeaAvBnSwpfPD7rdkXuINkipTyA&s=10",
"Sydney Meat Pie Co.": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvrI7EwnM7Elzt4yolmAvselnGtTSfx7wEliXMpWou0A&s=10",
"Lagos Jollof Kitchen": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTi5-5-MJTnnQ_mxcM35r2h8rBGhQ4AVlh43hPWnrf9Tg&s=10"
};



/* ===================================================================
   ⭐ UNIQUE RECIPE DATABASE ⭐
   Every food and beverage has its OWN ingredients & instructions
   =================================================================== */

const FOOD_RECIPES = {
  /* ---------- SRI LANKA ---------- */
  "Kottu Roti": {
    ingredients: ["4 godamba roti (or flatbread), shredded","250g chicken or vegetables, sliced","2 eggs, beaten","1 onion, finely chopped","2 green chilies, sliced","1 tomato, diced","2 tsp curry powder","1 tsp chili powder","1/2 cup chicken stock","2 tbsp oil","Curry leaves & salt to taste"],
    instructions: ["Heat oil in a large wok and sauté onions, curry leaves, and green chilies until fragrant.","Add chicken or vegetables and cook until browned.","Push ingredients to one side, scramble the eggs in the wok.","Add tomatoes, curry powder, and chili powder; mix well.","Toss in the shredded roti and pour in the stock.","Using two metal spatulas, rhythmically chop and mix everything for 3–4 minutes.","Serve hot with a side of curry sauce. Enjoy your Kottu Roti! 🍽️"]
  },
  "Rice & Curry": {
    ingredients: ["2 cups basmati or samba rice","1 cup coconut milk","1 onion, sliced","2 cloves garlic, minced","1 tsp turmeric","1 tsp chili powder","1 sprig curry leaves","2 tbsp oil","Salt to taste","Side curries: dhal, chicken, or fish"],
    instructions: ["Rinse rice until water runs clear.","Heat oil and sauté onion, garlic, and curry leaves.","Add turmeric and chili powder, stir for 30 seconds.","Add rice and toast for 1 minute.","Pour in coconut milk and 1.5 cups water; add salt.","Cover and simmer 15–18 minutes until rice is fluffy.","Serve with dhal, chicken curry, and papadam. Enjoy! 🍛"]
  },
  "Hoppers": {
    ingredients: ["2 cups rice flour","1 cup coconut milk","1 tsp sugar","1/2 tsp salt","1/2 tsp yeast","1 cup warm water","1 egg (for egg hopper)","Oil for greasing pan"],
    instructions: ["Mix yeast, sugar, and warm water; let it froth for 10 minutes.","Combine rice flour, coconut milk, salt, and yeast mixture into a batter.","Let batter ferment for 4–6 hours or overnight.","Heat a hopper pan and grease with oil.","Pour a ladle of batter and swirl to coat the sides.","Cover and cook 2–3 minutes until edges are crispy.","For egg hoppers, crack an egg in the center before covering.","Serve hot with sambal and curry. Enjoy! 🥞"]
  },
  "String Hoppers": {
    ingredients: ["2 cups rice flour","1 cup warm water","1/2 tsp salt","1 tbsp oil","Idiyappam press (string hopper maker)"],
    instructions: ["Mix rice flour, salt, and warm water into a soft dough.","Knead for 3–4 minutes until smooth.","Fill the idiyappam press with dough.","Grease small woven mats or plates with oil.","Press dough in circular nests onto the mats.","Steam for 5–7 minutes until cooked through.","Serve with kiri hodi or coconut sambal. Enjoy! 🍜"]
  },
  "Lamprais": {
    ingredients: ["2 cups cooked rice","1 cup chicken curry","1 cup beef curry","1/2 cup frikkadel (meatballs)","1/2 cup seeni sambal","2 boiled eggs, halved","1 cup eggplant moju","Banana leaves for wrapping","2 tbsp ghee"],
    instructions: ["Prepare all curries and sides separately.","Cut banana leaves into large squares and soften over flame.","Layer rice, then arrange curries, sambal, eggs, and moju on top.","Wrap tightly into parcels and secure with string.","Bake at 180°C for 20–25 minutes.","Unwrap and serve hot. Enjoy your Lamprais! 🍱"]
  },
  "Pol Roti": {
    ingredients: ["2 cups wheat flour","1 cup grated coconut","1 onion, chopped","1 green chili, chopped","1 sprig curry leaves","1/2 tsp salt","Water as needed","Oil for cooking"],
    instructions: ["Mix flour, grated coconut, onion, chili, curry leaves, and salt.","Add water gradually to form a soft dough.","Knead for 3 minutes and divide into balls.","Flatten each ball into a round roti.","Cook on a hot griddle with a little oil until golden on both sides.","Serve warm with lunu miris or curry. Enjoy! 🫓"]
  },
  "Kiribath": {
    ingredients: ["2 cups short-grain rice","1 can (400ml) thick coconut milk","1 tsp salt","Water for cooking rice"],
    instructions: ["Cook rice in water until soft and mushy.","Add coconut milk and salt; stir well.","Cook on low heat until mixture thickens and pulls from sides.","Spread onto a flat tray and smooth the top.","Let it cool and set for 30 minutes.","Cut into diamond shapes and serve with lunu miris. Enjoy! 🍚"]
  },
  "Pittu": {
    ingredients: ["2 cups rice flour","1 cup grated coconut","1/2 tsp salt","Water to moisten","Pittu bamboo cylinders"],
    instructions: ["Mix rice flour and salt; moisten with water until crumbly.","Layer grated coconut and flour mixture into pittu cylinders.","Steam for 10–12 minutes until cooked.","Push out the pittu and slice.","Serve hot with coconut milk or curry. Enjoy! 🥥"]
  },
  "Watalappam": {
    ingredients: ["4 eggs","1 cup jaggery, melted","1 can (400ml) coconut milk","1/2 tsp cardamom powder","1/4 tsp nutmeg","1/2 tsp vanilla","Cashews for garnish"],
    instructions: ["Whisk eggs lightly in a bowl.","Add melted jaggery, coconut milk, cardamom, nutmeg, and vanilla.","Strain the mixture to remove lumps.","Pour into a greased mould.","Steam for 30–40 minutes until set.","Garnish with cashews and serve warm. Enjoy! 🍮"]
  },
  "Fish Ambul Thiyal": {
    ingredients: ["500g firm fish (tuna or mackerel)","1 cup goraka (dried tamarind) paste","1 onion, sliced","2 green chilies","1 tbsp chili powder","1 tsp turmeric","1 sprig curry leaves","2 tbsp oil","Salt to taste"],
    instructions: ["Mix goraka paste, chili powder, turmeric, and salt.","Coat fish pieces well and marinate 15 minutes.","Heat oil and sauté onion, chilies, and curry leaves.","Add fish and cook on low heat without stirring too much.","Cover and cook 20–25 minutes until thick and dark.","Serve with rice. Enjoy! 🐟"]
  },
  "Jaffna Crab Curry": {
    ingredients: ["1kg crab, cleaned","2 onions, chopped","3 tomatoes, chopped","2 tbsp curry powder","1 tsp chili powder","1 cup coconut milk","1 sprig curry leaves","1 pandan leaf","3 tbsp oil","Salt to taste"],
    instructions: ["Heat oil and sauté onions, curry leaves, and pandan leaf.","Add curry powder and chili powder; stir 30 seconds.","Add tomatoes and cook until soft.","Add crab and toss to coat.","Pour in coconut milk and simmer 15–20 minutes.","Adjust salt and serve with rice. Enjoy! 🦀"]
  },
  "Isso Wade": {
    ingredients: ["1 cup lentils (chana dal), soaked","500g prawns, chopped","1 onion, chopped","2 green chilies","1 sprig curry leaves","1 tsp chili powder","1/2 tsp turmeric","Salt to taste","Oil for frying"],
    instructions: ["Grind soaked lentils coarsely.","Mix with prawns, onion, chilies, curry leaves, chili powder, turmeric, and salt.","Shape into small flat discs.","Deep fry until golden brown.","Drain on paper towels.","Serve with ketchup or sambal. Enjoy! 🍤"]
  },
  "Kukul Mas Curry": {
    ingredients: ["1kg chicken, cut into pieces","2 onions, chopped","3 cloves garlic, minced","1 tbsp ginger, minced","2 tbsp curry powder","1 tsp chili powder","1 tsp turmeric","1 cup coconut milk","1 sprig curry leaves","2 pandan leaves","3 tbsp oil","Salt to taste"],
    instructions: ["Heat oil and sauté onions, garlic, ginger, curry leaves, and pandan.","Add chicken and brown on all sides.","Add curry powder, chili powder, and turmeric; stir well.","Add coconut milk and 1 cup water.","Simmer 30–35 minutes until chicken is tender.","Adjust salt and serve with rice or roti. Enjoy! 🍗"]
  },
  "Parippu": {
    ingredients: ["1 cup red lentils, rinsed","1 onion, chopped","2 green chilies","1 sprig curry leaves","1/2 tsp turmeric","1 cup coconut milk","1 tbsp oil","Salt to taste"],
    instructions: ["Heat oil and sauté onion, chilies, and curry leaves.","Add turmeric and lentils; stir 1 minute.","Add 2 cups water and bring to boil.","Simmer 15 minutes until lentils soften.","Add coconut milk and salt; simmer 5 more minutes.","Serve with rice or roti. Enjoy! 🥣"]
  },
  "Lunu Miris": {
    ingredients: ["3 tbsp chili flakes","1 onion, finely chopped","2 tbsp Maldive fish flakes","1 tsp lime juice","Salt to taste"],
    instructions: ["Grind chili flakes, onion, and Maldive fish into a coarse paste.","Add lime juice and salt.","Mix well and serve as a condiment.","Enjoy with rice, roti, or hoppers! 🌶️"]
  },
  "Milk Rice": {
    ingredients: ["2 cups short-grain rice","1 can coconut milk","1 tsp salt","Water for cooking"],
    instructions: ["Cook rice in water until soft.","Add coconut milk and salt; stir.","Cook on low until thick and creamy.","Spread on a tray and cool.","Cut into squares and serve. Enjoy! 🍚"]
  },
  "Manioc Curry": {
    ingredients: ["500g cassava (manioc), peeled and cubed","1 onion, sliced","2 green chilies","1 sprig curry leaves","1/2 tsp turmeric","1 cup coconut milk","1 tbsp oil","Salt to taste"],
    instructions: ["Boil cassava in salted water until tender; drain.","Heat oil and sauté onion, chilies, and curry leaves.","Add turmeric and cassava; stir.","Pour in coconut milk and simmer 10 minutes.","Adjust salt and serve. Enjoy! 🥔"]
  },
  "Achcharu": {
    ingredients: ["2 cups mixed vegetables (carrot, cucumber, pineapple)","1/2 cup vinegar","2 tbsp sugar","1 tsp chili flakes","1 tsp mustard seeds","1 sprig curry leaves","Salt to taste"],
    instructions: ["Cut vegetables into bite-sized pieces.","Heat vinegar, sugar, chili flakes, mustard seeds, and curry leaves.","Bring to a boil, then cool slightly.","Pour over vegetables and mix.","Let marinate 2 hours before serving. Enjoy! 🥒"]
  },
  "Kool": {
    ingredients: ["1 cup mixed vegetables (drumstick, eggplant, okra)","1 cup seafood (prawns, cuttlefish)","1 onion, chopped","2 tbsp curry powder","1 cup coconut milk","1 sprig curry leaves","2 tbsp oil","Salt to taste"],
    instructions: ["Heat oil and sauté onion and curry leaves.","Add curry powder and stir 30 seconds.","Add vegetables and seafood; mix well.","Pour in coconut milk and 2 cups water.","Simmer 20 minutes until thick.","Serve hot with rice. Enjoy! 🍲"]
  },
  "Godamba Roti": {
    ingredients: ["2 cups flour","1/2 tsp salt","1 tbsp oil","1 cup warm water","Oil for stretching and cooking"],
    instructions: ["Mix flour, salt, oil, and warm water into a soft dough.","Knead 5 minutes and rest 30 minutes.","Divide into balls and flatten.","Stretch each ball thin by tossing or rolling.","Fold into layers and cook on a hot griddle.","Serve with curry or as a wrap. Enjoy! 🫓"]
  },

  /* ---------- INDIA ---------- */
  "Butter Chicken": {
    ingredients: ["500g chicken, cubed","1 cup yogurt","2 tbsp ginger-garlic paste","1 tsp chili powder","1 tsp turmeric","2 tbsp butter","1 onion, chopped","2 cups tomato puree","1 cup cream","1 tsp garam masala","Salt to taste"],
    instructions: ["Marinate chicken in yogurt, ginger-garlic, chili, and turmeric for 30 minutes.","Grill or pan-fry chicken until charred; set aside.","Melt butter and sauté onions until soft.","Add tomato puree and simmer 10 minutes.","Stir in cream and garam masala.","Add chicken and simmer 10 minutes.","Serve with naan or rice. Enjoy! 🍛"]
  },
  "Biryani": {
    ingredients: ["2 cups basmati rice, soaked","500g chicken or lamb","1 cup yogurt","2 onions, sliced","2 tbsp biryani masala","1 tsp turmeric","4 cups water","Saffron in milk","Mint leaves","3 tbsp oil","Salt to taste"],
    instructions: ["Fry onions until golden; set aside.","Marinate meat in yogurt, biryani masala, and turmeric.","Cook meat until 70% done.","Boil rice with salt and turmeric until 70% done.","Layer rice and meat in a pot.","Top with fried onions, mint, and saffron milk.","Cover and cook on low heat 20 minutes.","Serve with raita. Enjoy! 🍚"]
  },
  "Masala Dosa": {
    ingredients: ["2 cups dosa batter","3 potatoes, boiled and mashed","1 onion, chopped","1 tsp mustard seeds","1 sprig curry leaves","1/2 tsp turmeric","2 green chilies","Oil for cooking","Salt to taste"],
    instructions: ["Heat oil, add mustard seeds, curry leaves, and chilies.","Add onions and sauté until soft.","Add turmeric and mashed potatoes; mix well.","Spread dosa batter on a hot griddle.","Cook until crispy, then place potato filling inside.","Fold and serve with chutney. Enjoy! 🥞"]
  },
  "Chole Bhature": {
    ingredients: ["2 cups chickpeas, soaked overnight","2 onions, chopped","2 tomatoes, chopped","2 tbsp chole masala","1 tsp chili powder","2 cups flour","1/2 cup yogurt","Oil for frying","Salt to taste"],
    instructions: ["Pressure cook chickpeas until soft.","Sauté onions and tomatoes with spices.","Add chickpeas and simmer 15 minutes.","Mix flour, yogurt, and salt into dough; rest 1 hour.","Roll into discs and deep fry until puffed.","Serve hot with chole. Enjoy! 🫓"]
  },
  "Palak Paneer": {
    ingredients: ["2 cups spinach, blanched","200g paneer, cubed","1 onion, chopped","2 tomatoes, chopped","1 tbsp ginger-garlic paste","1 tsp cumin seeds","1 tsp garam masala","2 tbsp oil","Salt to taste"],
    instructions: ["Blend spinach into a smooth puree.","Heat oil and add cumin seeds.","Sauté onions, ginger-garlic, and tomatoes.","Add spinach puree and spices.","Add paneer cubes and simmer 5 minutes.","Serve with roti or rice. Enjoy! 🥬"]
  },
  "Rogan Josh": {
    ingredients: ["500g lamb, cubed","2 onions, chopped","1 cup yogurt","2 tbsp Kashmiri chili powder","1 tsp fennel powder","1 tsp ginger powder","1 cup water","3 tbsp oil","Salt to taste"],
    instructions: ["Heat oil and brown onions.","Add lamb and sear.","Mix yogurt, chili, fennel, and ginger; add to pot.","Add water and simmer 40 minutes.","Cook until lamb is tender and sauce thick.","Serve with rice. Enjoy! 🍖"]
  },
  "Tandoori Chicken": {
    ingredients: ["1kg chicken pieces","1 cup yogurt","2 tbsp tandoori masala","1 tbsp lemon juice","1 tbsp ginger-garlic paste","1 tsp chili powder","Salt to taste","Oil for grilling"],
    instructions: ["Make deep cuts in chicken.","Mix yogurt, tandoori masala, lemon, ginger-garlic, chili, and salt.","Coat chicken and marinate 4 hours.","Grill or bake at 200°C for 25 minutes.","Brush with oil and grill 5 more minutes.","Serve with lemon and onions. Enjoy! 🍗"]
  },
  "Pav Bhaji": {
    ingredients: ["3 potatoes, boiled","1 cup mixed vegetables, boiled","2 onions, chopped","2 tomatoes, chopped","2 tbsp pav bhaji masala","2 tbsp butter","4 pav buns","Salt to taste"],
    instructions: ["Melt butter and sauté onions and tomatoes.","Add vegetables and mash well.","Add pav bhaji masala and salt.","Cook 10 minutes, stirring.","Toast pav buns with butter.","Serve bhaji with pav and onions. Enjoy! 🍞"]
  },
  "Pani Puri": {
    ingredients: ["20 puri shells","1 cup mint leaves","1 cup coriander","2 green chilies","1 tsp tamarind paste","1 tsp cumin powder","1 boiled potato, mashed","1/2 cup chickpeas, boiled","Salt to taste"],
    instructions: ["Blend mint, coriander, chilies, tamarind, cumin, and salt with water.","Strain to make pani.","Mix potato and chickpeas for filling.","Crack open each puri.","Fill with potato mixture.","Dip in pani and eat immediately. Enjoy! 💥"]
  },
  "Samosa": {
    ingredients: ["2 cups flour","1/4 cup ghee","3 potatoes, boiled","1/2 cup peas","1 tsp cumin seeds","1 tsp coriander powder","1 tsp garam masala","Oil for frying","Salt to taste"],
    instructions: ["Mix flour, ghee, and salt; add water to form dough.","Sauté cumin, peas, potatoes, and spices for filling.","Roll dough and cut into semicircles.","Form cones, fill with potato mixture, and seal.","Deep fry until golden.","Serve with chutney. Enjoy! 🥟"]
  },
  "Idli": {
    ingredients: ["2 cups rice","1 cup urad dal","1/2 tsp fenugreek seeds","Salt to taste","Water for grinding"],
    instructions: ["Soak rice and dal separately for 6 hours.","Grind dal to fluffy batter and rice to smooth.","Mix both with salt and ferment 8 hours.","Pour batter into idli molds.","Steam 10–12 minutes.","Serve with sambar and chutney. Enjoy! 🍥"]
  },
  "Vada": {
    ingredients: ["1 cup urad dal, soaked","1 onion, chopped","2 green chilies","1 sprig curry leaves","Oil for frying","Salt to taste"],
    instructions: ["Grind dal to a coarse batter.","Mix in onion, chilies, curry leaves, and salt.","Shape into small donuts.","Deep fry until golden.","Drain and serve with chutney. Enjoy! 🍩"]
  },
  "Dal Makhani": {
    ingredients: ["1 cup black lentils, soaked","1/2 cup kidney beans, soaked","2 onions, chopped","2 tomatoes, pureed","2 tbsp butter","1/2 cup cream","1 tsp cumin","1 tsp garam masala","Salt to taste"],
    instructions: ["Pressure cook lentils and beans until soft.","Heat butter and sauté cumin and onions.","Add tomato puree and spices.","Add lentils and simmer 30 minutes.","Stir in cream and butter.","Serve with rice or naan. Enjoy! 🥣"]
  },
  "Aloo Paratha": {
    ingredients: ["2 cups wheat flour","3 potatoes, boiled","1 onion, chopped","2 green chilies","1 tsp cumin","1 tsp coriander powder","Ghee for cooking","Salt to taste"],
    instructions: ["Knead flour with water into soft dough.","Mash potatoes with onion, chilies, cumin, coriander, and salt.","Roll dough, add filling, and seal.","Roll gently into paratha.","Cook on griddle with ghee until golden.","Serve with yogurt. Enjoy! 🫓"]
  },
  "Vindaloo": {
    ingredients: ["500g pork or chicken","2 tbsp vindaloo paste","1 onion, chopped","3 cloves garlic","1 tbsp vinegar","1 cup water","2 tbsp oil","Salt to taste"],
    instructions: ["Heat oil and sauté onion and garlic.","Add vindaloo paste and meat.","Stir in vinegar and water.","Simmer 40 minutes until meat is tender.","Adjust seasoning.","Serve with rice. Enjoy! 🌶️"]
  },
  "Malai Kofta": {
    ingredients: ["200g paneer, grated","2 potatoes, boiled","2 tbsp cornflour","1 onion, chopped","2 tomatoes, pureed","1/2 cup cream","1 tsp garam masala","Oil for frying","Salt to taste"],
    instructions: ["Mix paneer, potatoes, cornflour, and salt; shape into balls.","Deep fry until golden.","Sauté onions and tomato puree.","Add cream and garam masala.","Add kofta balls and simmer 5 minutes.","Serve with naan. Enjoy! 🍛"]
  },
  "Dhokla": {
    ingredients: ["1 cup gram flour","1/2 cup yogurt","1 tsp ginger-chili paste","1 tsp baking soda","1 tsp mustard seeds","1 sprig curry leaves","1 tbsp oil","Salt to taste"],
    instructions: ["Mix gram flour, yogurt, ginger-chili, and salt.","Add baking soda and pour into greased tray.","Steam 15 minutes.","Temper mustard seeds and curry leaves in oil.","Pour over dhokla.","Cut and serve. Enjoy! 🍰"]
  },
  "Vada Pav": {
    ingredients: ["4 pav buns","2 potatoes, boiled","1 tsp mustard seeds","1 sprig curry leaves","1 tsp turmeric","1 cup gram flour","Oil for frying","Salt to taste"],
    instructions: ["Make potato filling with mustard, curry leaves, and turmeric.","Shape into balls.","Dip in gram flour batter and fry.","Slit pav buns and add chutney.","Place vada inside.","Serve hot. Enjoy! 🍔"]
  },
  "Hyderabadi Biryani": {
    ingredients: ["2 cups basmati rice","500g mutton","1 cup yogurt","2 onions, fried","2 tbsp biryani masala","Saffron milk","Mint leaves","3 tbsp ghee","Salt to taste"],
    instructions: ["Marinate mutton in yogurt, biryani masala, and fried onions.","Cook mutton 70% done.","Parboil rice with salt.","Layer rice over mutton.","Top with saffron milk and mint.","Cook covered on low 25 minutes.","Serve with raita. Enjoy! 🍚"]
  },
  "Gulab Jamun": {
    ingredients: ["1 cup milk powder","1/4 cup flour","1/4 tsp baking soda","2 tbsp ghee","1/4 cup milk","2 cups sugar","2 cups water","Cardamom pods","Oil for frying"],
    instructions: ["Mix milk powder, flour, baking soda, ghee, and milk into dough.","Shape into small balls.","Fry on low heat until golden.","Make sugar syrup with water and cardamom.","Soak fried balls in syrup 1 hour.","Serve warm. Enjoy! 🍡"]
  },

  /* ---------- THAILAND ---------- */
  "Pad Thai": {
    ingredients: ["200g rice noodles, soaked","200g shrimp or chicken","2 eggs","3 tbsp tamarind paste","2 tbsp fish sauce","1 tbsp sugar","1 cup bean sprouts","2 spring onions","Crushed peanuts","Lime wedges","3 tbsp oil"],
    instructions: ["Heat oil and cook shrimp until pink.","Push aside and scramble eggs.","Add noodles and tamarind, fish sauce, sugar.","Toss well for 3–4 minutes.","Add bean sprouts and spring onions.","Serve with peanuts and lime. Enjoy! 🍜"]
  },
  "Tom Yum": {
    ingredients: ["4 cups water","200g shrimp","1 lemongrass stalk","3 kaffir lime leaves","1 galangal slice","3 tbsp fish sauce","2 tbsp lime juice","1 tsp chili paste","Mushrooms","Coriander"],
    instructions: ["Bring water to boil with lemongrass, lime leaves, and galangal.","Add shrimp and mushrooms.","Stir in fish sauce, lime juice, and chili paste.","Simmer 5 minutes.","Garnish with coriander.","Serve hot. Enjoy! 🍲"]
  },
  "Massaman Curry": {
    ingredients: ["500g beef or chicken","2 tbsp massaman curry paste","1 can coconut milk","2 potatoes, cubed","1 onion, sliced","2 tbsp tamarind","1 tbsp palm sugar","Roasted peanuts","2 tbsp oil"],
    instructions: ["Heat oil and fry curry paste.","Add meat and coat well.","Pour in coconut milk.","Add potatoes, onion, tamarind, and sugar.","Simmer 30 minutes until meat is tender.","Top with peanuts.","Serve with rice. Enjoy! 🍛"]
  },
  "Green Curry": {
    ingredients: ["500g chicken","2 tbsp green curry paste","1 can coconut milk","1 cup Thai eggplant","1/2 cup basil leaves","2 tbsp fish sauce","1 tbsp palm sugar","2 kaffir lime leaves","2 tbsp oil"],
    instructions: ["Fry green curry paste in oil.","Add chicken and cook until white.","Pour in coconut milk.","Add eggplant and lime leaves.","Simmer 15 minutes.","Stir in fish sauce, sugar, and basil.","Serve with rice. Enjoy! 🥥"]
  },
  "Red Curry": {
    ingredients: ["500g chicken or tofu","2 tbsp red curry paste","1 can coconut milk","1 red bell pepper, sliced","1/2 cup bamboo shoots","2 tbsp fish sauce","1 tbsp sugar","Basil leaves","2 tbsp oil"],
    instructions: ["Heat oil and fry red curry paste.","Add chicken and cook through.","Pour in coconut milk.","Add bell pepper and bamboo shoots.","Simmer 10 minutes.","Season with fish sauce and sugar.","Garnish with basil. Enjoy! 🌶️"]
  },
  "Pad See Ew": {
    ingredients: ["200g wide rice noodles","200g chicken","2 eggs","2 cups Chinese broccoli","3 tbsp soy sauce","1 tbsp oyster sauce","1 tsp sugar","3 tbsp oil"],
    instructions: ["Heat oil and cook chicken.","Push aside and scramble eggs.","Add noodles and sauces.","Toss in Chinese broccoli.","Stir-fry on high heat 3 minutes.","Serve hot. Enjoy! 🍝"]
  },
  "Som Tam": {
    ingredients: ["1 green papaya, shredded","2 tomatoes, sliced","3 tbsp fish sauce","2 tbsp lime juice","1 tbsp palm sugar","2 cloves garlic","2 bird's eye chilies","Roasted peanuts","Green beans"],
    instructions: ["Pound garlic and chilies in a mortar.","Add papaya, tomatoes, and beans; lightly pound.","Mix fish sauce, lime juice, and sugar.","Toss everything together.","Top with peanuts.","Serve fresh. Enjoy! 🥗"]
  },
  "Khao Pad": {
    ingredients: ["2 cups cooked rice","2 eggs","1 cup chicken or shrimp","1 onion, chopped","2 tbsp soy sauce","1 tsp fish sauce","Spring onions","Cucumber slices","2 tbsp oil"],
    instructions: ["Heat oil and scramble eggs.","Add chicken and onion; cook.","Add rice and sauces.","Stir-fry 3 minutes.","Add spring onions.","Serve with cucumber. Enjoy! 🍚"]
  },
  "Pad Kra Pao": {
    ingredients: ["500g minced chicken","2 tbsp oyster sauce","1 tbsp soy sauce","1 tsp fish sauce","1 tsp sugar","3 cloves garlic","3 chilies","1 cup basil leaves","2 tbsp oil"],
    instructions: ["Pound garlic and chilies.","Heat oil and fry garlic-chili.","Add chicken and cook through.","Add sauces and sugar.","Stir in basil until wilted.","Serve with rice and fried egg. Enjoy! 🌿"]
  },
  "Mango Sticky Rice": {
    ingredients: ["1 cup glutinous rice, soaked","1 can coconut milk","3 tbsp sugar","1/2 tsp salt","2 ripe mangoes, sliced","Sesame seeds"],
    instructions: ["Steam soaked rice 20 minutes.","Heat coconut milk with sugar and salt (do not boil).","Pour half over cooked rice; mix.","Let rice absorb 15 minutes.","Serve with mango slices.","Drizzle remaining coconut sauce.","Sprinkle sesame seeds. Enjoy! 🥭"]
  },
  "Thai Fish Cakes": {
    ingredients: ["300g white fish fillet","2 tbsp red curry paste","1 egg","2 tbsp cornflour","2 kaffir lime leaves, shredded","1 tbsp fish sauce","Oil for frying","Cucumber relish"],
    instructions: ["Blend fish, curry paste, egg, and cornflour.","Stir in lime leaves and fish sauce.","Shape into small patties.","Deep fry until golden.","Drain on paper towels.","Serve with cucumber relish. Enjoy! 🐟"]
  },
  "Boat Noodles": {
    ingredients: ["200g rice noodles","300g beef slices","2 tbsp red curry paste","1 can coconut milk","2 cups beef stock","1 tbsp fish sauce","1 tsp sugar","Thai basil","Bean sprouts"],
    instructions: ["Fry curry paste in a pot.","Add beef and sear.","Pour in coconut milk and stock.","Season with fish sauce and sugar.","Simmer 20 minutes.","Pour over cooked noodles.","Garnish with basil and sprouts. Enjoy! 🍜"]
  },
  "Khao Soi": {
    ingredients: ["200g egg noodles","300g chicken","2 tbsp khao soi curry paste","1 can coconut milk","2 cups chicken stock","1 tbsp fish sauce","1 tsp sugar","Crispy noodles for topping","Lime and pickles"],
    instructions: ["Fry curry paste in oil.","Add chicken and cook.","Pour in coconut milk and stock.","Season with fish sauce and sugar.","Simmer 20 minutes.","Serve over noodles with crispy topping.","Add lime and pickles. Enjoy! 🍜"]
  },
  "Thai Basil Chicken": {
    ingredients: ["500g minced chicken","4 cloves garlic","3 chilies","2 tbsp oyster sauce","1 tbsp soy sauce","1 tsp fish sauce","1 tsp sugar","1 cup Thai basil","2 tbsp oil"],
    instructions: ["Pound garlic and chilies.","Heat oil and fry garlic-chili.","Add chicken and cook through.","Add sauces and sugar.","Stir in basil until wilted.","Serve with rice and fried egg. Enjoy! 🌿"]
  },
  "Panang Curry": {
    ingredients: ["500g beef","2 tbsp panang curry paste","1 can coconut milk","2 tbsp fish sauce","1 tbsp palm sugar","Kaffir lime leaves","Red chili slices","2 tbsp oil"],
    instructions: ["Fry panang paste in oil.","Add beef and cook.","Pour in coconut milk.","Season with fish sauce and sugar.","Add lime leaves.","Simmer 25 minutes.","Garnish with chili. Enjoy! 🍛"]
  },

  /* ---------- JAPAN ---------- */
  "Sushi": {
    ingredients: ["2 cups sushi rice","3 tbsp rice vinegar","2 tbsp sugar","1 tsp salt","Nori sheets","Fresh salmon/tuna","Cucumber","Avocado","Soy sauce, wasabi, ginger"],
    instructions: ["Cook rice and season with vinegar, sugar, and salt.","Place nori on a bamboo mat.","Spread rice evenly.","Add fish, cucumber, and avocado.","Roll tightly.","Slice into pieces.","Serve with soy, wasabi, and ginger. Enjoy! 🍣"]
  },
  "Ramen": {
    ingredients: ["4 cups chicken broth","2 tbsp soy sauce","1 tbsp miso paste","200g ramen noodles","2 boiled eggs","Sliced pork","Spring onions","Nori sheets","1 tsp sesame oil"],
    instructions: ["Heat broth with soy sauce, miso, and sesame oil.","Cook noodles separately.","Place noodles in bowls.","Pour hot broth over.","Top with pork, egg halves, and spring onions.","Add nori.","Serve immediately. Enjoy! 🍜"]
  },
  "Tempura": {
    ingredients: ["1 cup flour","1/2 cup cornflour","1 egg","1 cup ice-cold water","Shrimp","Sweet potato slices","Broccoli","Oil for frying","Tempura dipping sauce"],
    instructions: ["Whisk flour, cornflour, egg, and ice water into batter.","Dip shrimp and vegetables in batter.","Deep fry at 180°C until light golden.","Drain on paper towels.","Serve with dipping sauce. Enjoy! 🍤"]
  },
  "Takoyaki": {
    ingredients: ["1 cup flour","1 egg","1 cup dashi stock","1/2 cup cooked octopus, diced","Spring onions","Pickled ginger","Takoyaki sauce","Mayonnaise","Bonito flakes"],
    instructions: ["Mix flour, egg, and dashi into batter.","Heat takoyaki pan and oil it.","Pour batter into holes.","Add octopus, spring onion, and ginger.","Cook and rotate with a pick.","Cook until golden.","Top with sauce, mayo, and bonito. Enjoy! 🐙"]
  },
  "Okonomiyaki": {
    ingredients: ["1 cup flour","1 egg","1/2 cup dashi stock","2 cups shredded cabbage","Sliced pork","Okonomiyaki sauce","Mayonnaise","Bonito flakes","Aonori"],
    instructions: ["Mix flour, egg, and dashi into batter.","Stir in cabbage.","Pour onto hot oiled pan.","Add pork slices on top.","Cook 5 minutes, flip, cook 5 more.","Top with sauce, mayo, and bonito.","Serve hot. Enjoy! 🥞"]
  },
  "Udon": {
    ingredients: ["2 cups udon noodles","3 cups dashi stock","2 tbsp soy sauce","1 tbsp mirin","Spring onions","Tempura flakes","Sliced fish cake"],
    instructions: ["Heat dashi with soy sauce and mirin.","Cook udon noodles separately.","Place noodles in bowls.","Pour hot broth over.","Top with fish cake and spring onions.","Sprinkle tempura flakes.","Serve hot. Enjoy! 🍜"]
  },
  "Soba": {
    ingredients: ["200g soba noodles","3 cups dashi stock","3 tbsp soy sauce","1 tbsp mirin","Spring onions","Wasabi","Nori strips"],
    instructions: ["Cook soba noodles, then rinse in cold water.","Make dipping sauce with dashi, soy, and mirin.","Chill the sauce.","Serve noodles on bamboo mat.","Garnish with spring onions, wasabi, and nori.","Dip and enjoy! 🍜"]
  },
  "Onigiri": {
    ingredients: ["2 cups cooked sushi rice","1 tsp salt","Nori sheets","Fillings: pickled plum, tuna mayo, or salmon"],
    instructions: ["Wet hands and rub with salt.","Take a handful of rice and flatten.","Place filling in center.","Shape into triangle or ball.","Wrap with nori strip.","Serve immediately. Enjoy! 🍙"]
  },
  "Tonkatsu": {
    ingredients: ["2 pork cutlets","1/2 cup flour","1 egg, beaten","1 cup panko breadcrumbs","Oil for frying","Tonkatsu sauce","Shredded cabbage"],
    instructions: ["Pound pork cutlets thin.","Coat in flour, then egg, then panko.","Deep fry at 170°C until golden.","Drain and slice.","Serve with tonkatsu sauce and cabbage. Enjoy! 🍖"]
  },
  "Yakitori": {
    ingredients: ["500g chicken thigh, cubed","Skewers","3 tbsp soy sauce","2 tbsp mirin","1 tbsp sake","1 tbsp sugar","Spring onions"],
    instructions: ["Thread chicken and spring onion onto skewers.","Mix soy, mirin, sake, and sugar for tare sauce.","Grill skewers over high heat.","Brush with tare and grill again.","Repeat 2–3 times.","Serve hot. Enjoy! 🍢"]
  },
  "Gyoza": {
    ingredients: ["20 gyoza wrappers","300g minced pork","1 cup cabbage, finely chopped","1 tbsp ginger, minced","2 tbsp soy sauce","1 tsp sesame oil","Oil for frying"],
    instructions: ["Mix pork, cabbage, ginger, soy, and sesame oil.","Place filling in wrapper.","Fold and pleat edges to seal.","Fry flat side down in oil.","Add water, cover, and steam 5 minutes.","Remove lid and cook until crispy.","Serve with dipping sauce. Enjoy! 🥟"]
  },
  "Sukiyaki": {
    ingredients: ["300g thinly sliced beef","1/2 cup soy sauce","1/4 cup mirin","2 tbsp sugar","1 cup dashi stock","Tofu","Napa cabbage","Enoki mushrooms","Udon noodles"],
    instructions: ["Mix soy, mirin, sugar, and dashi in a pan.","Bring to a simmer.","Add tofu, cabbage, and mushrooms.","Cook 5 minutes.","Add beef slices and cook until just done.","Serve with udon noodles. Enjoy! 🍲"]
  },
  "Shabu-Shabu": {
    ingredients: ["400g thinly sliced beef","4 cups dashi stock","Tofu","Napa cabbage","Mushrooms","Ponzu sauce","Sesame sauce"],
    instructions: ["Heat dashi stock in a pot.","Dip beef slices into hot stock briefly.","Remove and dip in ponzu or sesame sauce.","Cook vegetables in the same stock.","Serve as a shared meal.","Enjoy! 🥩"]
  },
  "Japanese Curry": {
    ingredients: ["500g chicken or beef","2 onions, sliced","2 potatoes, cubed","2 carrots, chopped","1 box Japanese curry roux","3 cups water","2 tbsp oil"],
    instructions: ["Heat oil and brown meat.","Add onions and cook until soft.","Add potatoes and carrots.","Pour in water and bring to boil.","Simmer 20 minutes.","Add curry roux blocks; stir until thick.","Serve with rice. Enjoy! 🍛"]
  },
  "Unagi Don": {
    ingredients: ["2 eel fillets","3 tbsp soy sauce","2 tbsp mirin","1 tbsp sake","1 tbsp sugar","2 cups cooked rice","Sansho pepper","Nori strips"],
    instructions: ["Mix soy, mirin, sake, and sugar for sauce.","Grill eel skin-side down 5 minutes.","Flip, brush with sauce, and grill 5 more minutes.","Slice eel and place over rice.","Drizzle more sauce.","Sprinkle sansho and nori.","Enjoy! 🍣"]
  },
  "Miso Soup": {
    ingredients: ["4 cups dashi stock","3 tbsp miso paste","1/2 cup tofu cubes","2 tbsp wakame seaweed","Spring onions"],
    instructions: ["Heat dashi until simmering (do not boil).","Dissolve miso in a little stock.","Add tofu and wakame to pot.","Stir in miso mixture.","Serve immediately.","Garnish with spring onions. Enjoy! 🍲"]
  },
  "Karaage": {
    ingredients: ["500g chicken thigh, cubed","2 tbsp soy sauce","1 tbsp sake","1 tbsp ginger, grated","1 tbsp garlic, grated","1/2 cup cornflour","Oil for frying","Lemon wedges"],
    instructions: ["Marinate chicken in soy, sake, ginger, and garlic for 20 minutes.","Coat chicken in cornflour.","Deep fry at 170°C for 4 minutes.","Drain and rest 2 minutes.","Fry again at 190°C for 1 minute.","Serve with lemon wedges. Enjoy! 🍗"]
  },
  "Tamagoyaki": {
    ingredients: ["3 eggs","1 tbsp sugar","1 tbsp mirin","1/2 tsp soy sauce","Oil for pan","Tamagoyaki pan"],
    instructions: ["Beat eggs with sugar, mirin, and soy.","Heat oiled rectangular pan.","Pour a thin layer of egg.","When set, roll to one side.","Pour another layer and roll again.","Repeat until egg mixture is used.","Slice and serve. Enjoy! 🥚"]
  },
  "Mochi": {
    ingredients: ["1 cup glutinous rice flour","1/2 cup sugar","1 cup water","Cornflour for dusting","Fillings: red bean paste or ice cream"],
    instructions: ["Mix rice flour, sugar, and water in a bowl.","Microwave 2 minutes, stir, microwave 2 more minutes.","Knead on a surface dusted with cornflour.","Flatten and add filling.","Wrap and seal into balls.","Dust with cornflour.","Serve. Enjoy! 🍡"]
  },
  "Taiyaki": {
    ingredients: ["1 cup flour","1 tsp baking powder","1 egg","1/2 cup milk","2 tbsp sugar","Red bean paste","Oil for pan"],
    instructions: ["Mix flour, baking powder, egg, milk, and sugar into batter.","Heat oiled taiyaki pan.","Pour batter into fish shape.","Add red bean paste in center.","Add more batter to close.","Cook 3–4 minutes, flip, cook 3 more.","Serve warm. Enjoy! 🐟"]
  },

  /* ---------- CHINA ---------- */
  "Peking Duck": {
    ingredients: ["1 whole duck","2 tbsp honey","2 tbsp soy sauce","1 tbsp rice vinegar","5-spice powder","Pancakes","Spring onions","Cucumber","Hoisin sauce"],
    instructions: ["Clean and dry duck.","Mix honey, soy, vinegar, and 5-spice; brush on duck.","Hang duck to dry 4 hours.","Roast at 200°C for 1 hour, turning once.","Let rest 15 minutes, then carve.","Serve with pancakes, vegetables, and hoisin. Enjoy! 🦆"]
  },
  "Dim Sum": {
    ingredients: ["20 dumpling wrappers","300g shrimp, chopped","1 tbsp cornflour","1 tsp sesame oil","1 tbsp soy sauce","1 tsp ginger, grated","Bamboo steamer"],
    instructions: ["Mix shrimp, cornflour, sesame oil, soy, and ginger.","Place filling in wrappers.","Seal with pleats.","Arrange in steamer.","Steam 8–10 minutes.","Serve with chili oil. Enjoy! 🥟"]
  },
  "Kung Pao Chicken": {
    ingredients: ["500g chicken, cubed","1/2 cup peanuts","5 dried red chilies","2 tbsp soy sauce","1 tbsp vinegar","1 tbsp sugar","1 tbsp cornflour","3 tbsp oil","Spring onions"],
    instructions: ["Marinate chicken in soy and cornflour.","Heat oil and fry chilies until dark.","Add chicken and stir-fry until golden.","Add soy, vinegar, and sugar.","Toss in peanuts and spring onions.","Serve hot with rice. Enjoy! 🥜"]
  },
  "Mapo Tofu": {
    ingredients: ["400g soft tofu, cubed","200g minced pork","1 tbsp Sichuan peppercorns","2 tbsp chili bean paste","1 tbsp soy sauce","1 tbsp cornflour","3 tbsp oil","Spring onions"],
    instructions: ["Heat oil and toast peppercorns; set aside.","Fry pork until browned.","Add chili bean paste and soy.","Add tofu gently.","Mix cornflour with water and stir in.","Simmer 3 minutes.","Top with peppercorns and spring onions. Enjoy! 🌶️"]
  },
  "Chow Mein": {
    ingredients: ["200g egg noodles","200g chicken or vegetables","2 tbsp soy sauce","1 tbsp oyster sauce","1 tsp sesame oil","2 cloves garlic","2 tbsp oil","Spring onions"],
    instructions: ["Cook noodles and drain.","Heat oil and sauté garlic.","Add meat/vegetables and cook.","Add noodles and sauces.","Stir-fry 3 minutes.","Garnish with spring onions. Enjoy! 🍜"]
  },
  "Fried Rice": {
    ingredients: ["3 cups cooked rice","2 eggs","1 cup mixed vegetables","2 tbsp soy sauce","1 tsp sesame oil","2 cloves garlic","2 tbsp oil","Spring onions"],
    instructions: ["Heat oil and scramble eggs.","Add garlic and vegetables.","Add rice and soy sauce.","Stir-fry on high 3 minutes.","Drizzle sesame oil.","Garnish with spring onions. Enjoy! 🍚"]
  },
  "Hot Pot": {
    ingredients: ["4 cups broth","Thinly sliced beef","Tofu","Mushrooms","Napa cabbage","Noodles","Chili oil","Soy sauce"],
    instructions: ["Bring broth to boil in a pot.","Arrange raw ingredients on plates.","Dip meat and vegetables into broth to cook.","Remove when cooked.","Dip in sauces.","Enjoy communally! 🍲"]
  },
  "Xiaolongbao": {
    ingredients: ["20 dumpling wrappers","300g minced pork","1/2 cup chicken stock","1 tbsp ginger, grated","1 tbsp soy sauce","1 tsp sesame oil","Bamboo steamer"],
    instructions: ["Mix pork, ginger, soy, and sesame oil.","Chill stock until jellied; fold into filling.","Place filling in wrappers.","Pleat and seal.","Steam 8–10 minutes.","Serve with black vinegar. Enjoy! 🥟"]
  },
  "Char Siu": {
    ingredients: ["500g pork shoulder","2 tbsp hoisin sauce","1 tbsp soy sauce","1 tbsp honey","1 tsp five-spice","1 tsp red food coloring (optional)","2 cloves garlic, minced"],
    instructions: ["Mix hoisin, soy, honey, five-spice, and garlic.","Marinate pork 4 hours.","Roast at 200°C for 25 minutes.","Brush with honey and roast 10 more minutes.","Rest and slice.","Serve with rice. Enjoy! 🍖"]
  },
  "Sweet and Sour Pork": {
    ingredients: ["500g pork, cubed","1/2 cup cornflour","1 egg","1 bell pepper, cubed","1/2 cup pineapple chunks","3 tbsp ketchup","2 tbsp vinegar","2 tbsp sugar","Oil for frying"],
    instructions: ["Coat pork in egg and cornflour.","Deep fry until golden.","Sauté bell pepper and pineapple.","Mix ketchup, vinegar, and sugar in a pan.","Add pork and toss.","Serve with rice. Enjoy! 🍍"]
  },
  "Dan Dan Noodles": {
    ingredients: ["200g noodles","200g minced pork","2 tbsp chili oil","1 tbsp sesame paste","1 tbsp soy sauce","1 tsp Sichuan peppercorns","2 cloves garlic","Spring onions"],
    instructions: ["Cook noodles and set aside.","Fry pork with garlic.","Mix chili oil, sesame paste, and soy in bowls.","Add noodles and pork.","Top with peppercorns and spring onions.","Mix before eating. Enjoy! 🍜"]
  },
  "Wonton Soup": {
    ingredients: ["20 wonton wrappers","200g minced pork","1 tbsp ginger","1 tbsp soy sauce","4 cups chicken broth","Spring onions","Sesame oil"],
    instructions: ["Mix pork, ginger, and soy.","Fill wrappers and seal.","Bring broth to a boil.","Add wontons and cook 3–4 minutes.","Garnish with spring onions and sesame oil.","Serve hot. Enjoy! 🍲"]
  },
  "Spring Rolls": {
    ingredients: ["10 spring roll wrappers","1 cup shredded cabbage","1 cup shredded carrot","100g chicken, cooked","2 tbsp soy sauce","1 tsp sesame oil","Oil for frying"],
    instructions: ["Stir-fry cabbage, carrot, and chicken with soy and sesame oil.","Let filling cool.","Place filling on wrappers and roll.","Seal with water.","Deep fry until golden.","Serve with sweet chili sauce. Enjoy! 🥢"]
  },
  "Jianbing": {
    ingredients: ["1 cup flour","1 egg","1 cup water","1 tbsp soy sauce","1 tsp chili paste","Coriander","Spring onions","Crispy cracker"],
    instructions: ["Mix flour, egg, and water into thin batter.","Spread on hot griddle.","Crack egg on top and spread.","Brush with soy and chili paste.","Add coriander and spring onions.","Place crispy cracker and fold.","Serve hot. Enjoy! 🥞"]
  },
  "Scallion Pancakes": {
    ingredients: ["2 cups flour","3/4 cup warm water","1 tsp salt","3 spring onions, chopped","3 tbsp oil"],
    instructions: ["Mix flour, water, and salt into dough.","Rest 30 minutes.","Roll thin and brush with oil.","Sprinkle spring onions and salt.","Roll up and coil into a disc.","Roll flat again.","Pan-fry until golden. Enjoy! 🫓"]
  },
  "Twice-Cooked Pork": {
    ingredients: ["400g pork belly","2 tbsp chili bean paste","1 tbsp soy sauce","1 tsp sugar","2 leeks, sliced","3 cloves garlic","2 tbsp oil"],
    instructions: ["Boil pork belly 30 minutes; slice thin.","Heat oil and fry pork until browned.","Add garlic and chili bean paste.","Add leeks, soy, and sugar.","Stir-fry 2 minutes.","Serve hot. Enjoy! 🥓"]
  },
  "Congee": {
    ingredients: ["1 cup rice","8 cups water or stock","1 tsp salt","Ginger slices","Spring onions","Sesame oil","Century egg (optional)"],
    instructions: ["Rinse rice and combine with water.","Bring to boil, then simmer 1 hour.","Stir occasionally until creamy.","Add salt and ginger.","Top with spring onions and sesame oil.","Serve with century egg if desired. Enjoy! 🥣"]
  },
  "Biang Biang Noodles": {
    ingredients: ["2 cups flour","1 cup water","1 tsp salt","2 tbsp chili flakes","2 cloves garlic","2 tbsp soy sauce","1 tbsp vinegar","Hot oil"],
    instructions: ["Mix flour, water, and salt into dough.","Rest 30 minutes.","Roll and stretch into wide noodles.","Boil until cooked.","Top with chili, garlic, soy, and vinegar.","Pour hot oil over.","Mix and serve. Enjoy! 🍜"]
  },
  "Steamed Fish": {
    ingredients: ["1 whole fish","3 tbsp soy sauce","1 tbsp sesame oil","1 tbsp ginger, sliced","3 spring onions","Coriander","Steamer"],
    instructions: ["Clean fish and score sides.","Place ginger and spring onions on fish.","Steam 10–12 minutes.","Pour soy and sesame oil over.","Top with coriander.","Serve hot. Enjoy! 🐟"]
  },
  "Mooncakes": {
    ingredients: ["2 cups flour","1/2 cup golden syrup","1/2 tsp baking soda","1/4 cup oil","2 cups lotus seed paste","4 salted egg yolks","Mooncake mold"],
    instructions: ["Mix syrup, oil, and baking soda.","Add flour and form dough; rest 30 minutes.","Wrap lotus paste and egg yolk in dough.","Press into mold.","Bake at 180°C for 20 minutes.","Cool and serve. Enjoy! 🥮"]
  },

  /* ---------- SOUTH KOREA ---------- */
  "Bibimbap": {
    ingredients: ["2 cups cooked rice","200g beef, sliced","1 cup spinach","1 carrot, shredded","1 cup bean sprouts","2 eggs","2 tbsp gochujang","1 tbsp sesame oil","Sesame seeds"],
    instructions: ["Sauté spinach, carrot, and sprouts separately.","Cook beef with soy and garlic.","Fry eggs sunny-side up.","Place rice in bowls.","Arrange toppings in sections.","Add gochujang and sesame oil.","Mix before eating. Enjoy! 🍚"]
  },
  "Korean BBQ": {
    ingredients: ["500g beef or pork belly","3 tbsp soy sauce","2 tbsp sugar","1 tbsp sesame oil","3 cloves garlic","1 onion","Lettuce leaves","Ssamjang sauce"],
    instructions: ["Marinate meat in soy, sugar, sesame oil, and garlic.","Grill meat on a hot plate.","Cook onions alongside.","Wrap meat in lettuce with ssamjang.","Enjoy with sides! 🥩"]
  },
  "Tteokbokki": {
    ingredients: ["300g rice cakes","2 cups water","3 tbsp gochujang","1 tbsp sugar","1 tbsp soy sauce","2 fish cakes, sliced","2 boiled eggs","Spring onions"],
    instructions: ["Bring water, gochujang, sugar, and soy to a boil.","Add rice cakes and fish cakes.","Simmer 10 minutes, stirring.","Add boiled eggs.","Garnish with spring onions.","Serve hot. Enjoy! 🌶️"]
  },
  "Kimchi Jjigae": {
    ingredients: ["2 cups kimchi","200g pork belly","1 tbsp gochujang","1 tbsp gochugaru","3 cups water","1/2 tofu, cubed","Spring onions"],
    instructions: ["Fry pork until browned.","Add kimchi and cook 3 minutes.","Stir in gochujang and gochugaru.","Add water and bring to boil.","Add tofu and simmer 15 minutes.","Garnish with spring onions. Enjoy! 🍲"]
  },
  "Bulgogi": {
    ingredients: ["500g beef, thinly sliced","3 tbsp soy sauce","2 tbsp sugar","1 tbsp sesame oil","1/2 pear, grated","3 cloves garlic","1 onion, sliced","Spring onions"],
    instructions: ["Mix soy, sugar, sesame oil, pear, and garlic.","Marinate beef 2 hours.","Grill or stir-fry beef with onion.","Cook until caramelized.","Garnish with spring onions.","Serve with rice. Enjoy! 🥩"]
  },
  "Japchae": {
    ingredients: ["200g glass noodles","200g beef, sliced","1 carrot, shredded","1 onion, sliced","1 cup spinach","3 tbsp soy sauce","1 tbsp sesame oil","1 tbsp sugar"],
    instructions: ["Cook noodles and drain.","Stir-fry beef and vegetables separately.","Mix soy, sesame oil, and sugar.","Toss noodles with sauce.","Add beef and vegetables.","Serve warm. Enjoy! 🍜"]
  },
  "Kimchi Fried Rice": {
    ingredients: ["3 cups cooked rice","1 cup kimchi, chopped","2 tbsp kimchi juice","2 eggs","1 tbsp gochujang","2 tbsp oil","Spring onions","Sesame seeds"],
    instructions: ["Heat oil and fry kimchi 2 minutes.","Add rice and gochujang.","Pour in kimchi juice.","Stir-fry 3 minutes.","Top with fried egg.","Garnish with spring onions. Enjoy! 🍚"]
  },
  "Samgyeopsal": {
    ingredients: ["500g pork belly, sliced","Lettuce leaves","Garlic slices","Ssamjang sauce","Sesame oil","Salt"],
    instructions: ["Heat grill and cook pork belly.","Flip when golden.","Cook garlic slices alongside.","Dip meat in sesame oil and salt.","Wrap in lettuce with ssamjang.","Enjoy! 🥓"]
  },
  "Kimbap": {
    ingredients: ["2 cups cooked rice","4 nori sheets","2 eggs, fried and sliced","1 carrot, shredded","1 cucumber, sliced","Pickled radish","Beef or tuna"],
    instructions: ["Season rice with sesame oil and salt.","Place nori on bamboo mat.","Spread rice evenly.","Arrange fillings in a line.","Roll tightly.","Slice into rounds.","Serve. Enjoy! 🍙"]
  },
  "Sundubu Jjigae": {
    ingredients: ["1 pack silken tofu","1 tbsp gochugaru","1 tbsp gochujang","200g pork or seafood","3 cups water","2 eggs","Spring onions","2 tbsp oil"],
    instructions: ["Heat oil and fry gochugaru and gochujang.","Add pork and cook.","Pour in water.","Add tofu and simmer 10 minutes.","Crack eggs into the stew.","Garnish with spring onions. Enjoy! 🍲"]
  },
  "Korean Fried Chicken": {
    ingredients: ["500g chicken wings","1/2 cup cornflour","1/2 cup flour","2 tbsp gochujang","2 tbsp soy sauce","2 tbsp honey","3 cloves garlic","Oil for frying"],
    instructions: ["Coat chicken in flour and cornflour.","Deep fry at 170°C for 8 minutes.","Rest 2 minutes and fry again 2 minutes.","Mix gochujang, soy, honey, and garlic.","Toss chicken in sauce.","Sprinkle sesame seeds. Enjoy! 🍗"]
  },
  "Jajangmyeon": {
    ingredients: ["200g noodles","200g pork, cubed","3 tbsp black bean paste","1 onion, diced","1 potato, diced","1 cup water","1 tbsp cornflour","2 tbsp oil"],
    instructions: ["Heat oil and fry black bean paste 1 minute.","Add pork and cook.","Add onion and potato.","Pour in water and simmer 15 minutes.","Thicken with cornflour.","Pour over cooked noodles.","Serve. Enjoy! 🍜"]
  },
  "Naengmyeon": {
    ingredients: ["200g buckwheat noodles","2 cups beef broth","1 tbsp vinegar","1 tsp sugar","Cucumber slices","Boiled egg","Sesame seeds","Ice cubes"],
    instructions: ["Chill beef broth.","Add vinegar and sugar.","Cook noodles and rinse in cold water.","Place noodles in bowls.","Pour chilled broth over.","Top with cucumber, egg, and sesame seeds.","Add ice and serve. Enjoy! 🍜"]
  },
  "Mandu": {
    ingredients: ["20 dumpling wrappers","200g minced pork","1 cup cabbage, chopped","1 tbsp ginger","1 tbsp soy sauce","1 tsp sesame oil","Oil for frying"],
    instructions: ["Mix pork, cabbage, ginger, soy, and sesame oil.","Fill wrappers and seal.","Pan-fry flat side down.","Add water, cover, and steam 5 minutes.","Remove lid and cook until crispy.","Serve with dipping sauce. Enjoy! 🥟"]
  },
  "Galbi": {
    ingredients: ["500g beef short ribs","3 tbsp soy sauce","2 tbsp sugar","1 tbsp sesame oil","1/2 pear, grated","3 cloves garlic","1 onion","Spring onions"],
    instructions: ["Mix soy, sugar, sesame oil, pear, and garlic.","Marinate ribs 4 hours.","Grill on high heat 3–4 minutes per side.","Brush with marinade while grilling.","Garnish with spring onions.","Serve with rice. Enjoy! 🥩"]
  },
  "Samgyetang": {
    ingredients: ["1 whole small chicken","1/2 cup glutinous rice, soaked","5 cloves garlic","2 ginseng roots","5 jujubes","4 cups water","Salt and pepper"],
    instructions: ["Stuff chicken with rice, garlic, ginseng, and jujubes.","Place in a pot and cover with water.","Bring to boil, then simmer 1 hour.","Season with salt and pepper.","Serve in the pot. Enjoy! 🍲"]
  },
  "Hotteok": {
    ingredients: ["2 cups flour","1 tsp yeast","1 cup warm milk","2 tbsp sugar","1/2 cup brown sugar","1 tsp cinnamon","Nuts, chopped","Oil for frying"],
    instructions: ["Mix flour, yeast, milk, and sugar into dough; rest 1 hour.","Mix brown sugar, cinnamon, and nuts for filling.","Roll dough into balls and flatten.","Add filling and seal.","Pan-fry in oil until golden.","Serve warm. Enjoy! 🥞"]
  },
  "Bingsu": {
    ingredients: ["4 cups milk, frozen and shaved","2 tbsp condensed milk","Red bean paste","Fresh fruit","Mochi pieces","Ice cream"],
    instructions: ["Freeze milk overnight.","Shave into fine ice using a shaver.","Place in bowls.","Drizzle condensed milk.","Top with red bean, fruit, mochi, and ice cream.","Serve immediately. Enjoy! 🍧"]
  },
  "Gochujang Chicken": {
    ingredients: ["500g chicken","3 tbsp gochujang","1 tbsp honey","1 tbsp soy sauce","3 cloves garlic","1 tbsp sesame oil","Sesame seeds"],
    instructions: ["Mix gochujang, honey, soy, garlic, and sesame oil.","Marinate chicken 1 hour.","Grill or bake at 200°C for 25 minutes.","Brush with extra sauce.","Sprinkle sesame seeds.","Serve with rice. Enjoy! 🍗"]
  },
  "Kimchi Pancakes": {
    ingredients: ["1 cup kimchi, chopped","1/2 cup kimchi juice","1 cup flour","1/2 cup water","1 egg","2 tbsp oil","Soy dipping sauce"],
    instructions: ["Mix kimchi, juice, flour, water, and egg.","Heat oil in a pan.","Pour batter and spread.","Cook 3–4 minutes until crispy.","Flip and cook 2 more minutes.","Serve with soy dipping sauce. Enjoy! 🥞"]
  },

  /* ---------- VIETNAM ---------- */
  "Pho": {
    ingredients: ["4 cups beef broth","200g rice noodles","200g thinly sliced beef","1 onion, sliced","1 tbsp fish sauce","Star anise","Cinnamon stick","Ginger slices","Fresh herbs","Lime and chili"],
    instructions: ["Simmer broth with onion, star anise, cinnamon, and ginger 30 minutes.","Strain and add fish sauce.","Cook noodles and place in bowls.","Top with raw beef slices.","Pour boiling broth over.","Garnish with herbs, lime, and chili. Enjoy! 🍜"]
  },
  "Banh Mi": {
    ingredients: ["1 baguette","200g pork or chicken","1 carrot, shredded","1 daikon, shredded","Coriander","2 tbsp mayonnaise","1 tbsp soy sauce","Chili slices"],
    instructions: ["Marinate meat in soy and grill.","Slice baguette and toast.","Spread mayonnaise.","Add meat, pickled carrot and daikon.","Top with coriander and chili.","Serve immediately. Enjoy! 🥖"]
  },
  "Goi Cuon": {
    ingredients: ["10 rice paper wrappers","200g cooked shrimp","100g pork, sliced","Rice vermicelli","Lettuce","Mint leaves","Peanut dipping sauce"],
    instructions: ["Dip rice paper in water to soften.","Layer lettuce, vermicelli, shrimp, and pork.","Add mint leaves.","Roll tightly.","Serve with peanut sauce. Enjoy! 🥗"]
  },
  "Bun Cha": {
    ingredients: ["200g ground pork","2 tbsp fish sauce","1 tbsp sugar","3 cloves garlic","Rice vermicelli","Lettuce","Mint","Nuoc cham sauce"],
    instructions: ["Mix pork, fish sauce, sugar, and garlic; form patties.","Grill patties until cooked.","Cook vermicelli.","Serve with lettuce, mint, and nuoc cham.","Enjoy! 🍢"]
  },
  "Bun Bo Hue": {
    ingredients: ["200g rice noodles","300g beef shank","2 tbsp lemongrass paste","1 tbsp chili oil","4 cups beef broth","1 tbsp fish sauce","Banana blossom","Lime"],
    instructions: ["Simmer broth with lemongrass, chili oil, and fish sauce.","Cook beef shank until tender; slice.","Cook noodles and place in bowls.","Top with beef and broth.","Garnish with banana blossom and lime.","Enjoy! 🍜"]
  },
  "Cao Lau": {
    ingredients: ["200g thick noodles","200g pork belly","1 tbsp soy sauce","1 tbsp fish sauce","Bean sprouts","Fresh herbs","Crispy croutons"],
    instructions: ["Marinate pork in soy and fish sauce.","Roast or grill until cooked; slice.","Cook noodles.","Top with pork, sprouts, and herbs.","Add croutons.","Drizzle with sauce. Enjoy! 🍜"]
  },
  "Banh Xeo": {
    ingredients: ["1 cup rice flour","1/2 cup coconut milk","1/2 tsp turmeric","200g shrimp","Bean sprouts","Lettuce","Mint","Nuoc cham"],
    instructions: ["Mix rice flour, coconut milk, turmeric, and water into batter.","Heat oiled pan.","Pour batter and swirl.","Add shrimp and sprouts.","Cover and cook 3 minutes.","Fold and serve with lettuce and herbs. Enjoy! 🥞"]
  },
  "Com Tam": {
    ingredients: ["2 cups broken rice","200g pork chop","1 tbsp soy sauce","1 tbsp fish sauce","1 fried egg","Pickled vegetables","Nuoc cham"],
    instructions: ["Cook broken rice.","Marinate pork in soy and fish sauce; grill.","Fry egg.","Plate rice with pork and egg.","Add pickled vegetables.","Drizzle nuoc cham. Enjoy! 🍚"]
  },
  "Bun Thit Nuong": {
    ingredients: ["200g rice vermicelli","200g grilled pork","Lettuce","Mint","Cucumber","Peanuts","Nuoc cham"],
    instructions: ["Cook vermicelli.","Grill pork and slice.","Arrange noodles, pork, and vegetables in bowls.","Top with peanuts.","Drizzle nuoc cham.","Mix and enjoy! 🍜"]
  },
  "Cha Ca": {
    ingredients: ["300g white fish","1 tsp turmeric","1 tbsp fish sauce","Dill","Spring onions","Rice noodles","Peanuts","Shrimp paste"],
    instructions: ["Marinate fish in turmeric and fish sauce.","Pan-fry with dill and spring onions.","Cook noodles.","Serve fish over noodles.","Top with peanuts.","Add shrimp paste to taste. Enjoy! 🐟"]
  },
  "Bo Kho": {
    ingredients: ["500g beef, cubed","2 tbsp lemongrass paste","2 tbsp tomato paste","1 tbsp fish sauce","2 carrots, chopped","4 cups water","Star anise","Baguette"],
    instructions: ["Sear beef.","Add lemongrass, tomato paste, and fish sauce.","Pour in water and add star anise.","Simmer 1.5 hours.","Add carrots and cook 20 minutes.","Serve with baguette. Enjoy! 🍲"]
  },
  "Banh Cuon": {
    ingredients: ["1 cup rice flour","2 cups water","200g minced pork","Wood ear mushrooms","Fish sauce","Fried shallots"],
    instructions: ["Mix rice flour and water into thin batter.","Steam thin layers on a cloth.","Cook pork with mushrooms.","Place filling on steamed sheets.","Roll up.","Top with fried shallots and fish sauce. Enjoy! 🥟"]
  },
  "Hu Tieu": {
    ingredients: ["200g rice noodles","200g pork","200g shrimp","4 cups pork broth","1 tbsp fish sauce","Garlic chives","Fried garlic"],
    instructions: ["Simmer broth with fish sauce.","Cook pork and shrimp; slice.","Cook noodles.","Place noodles in bowls.","Top with pork and shrimp.","Pour broth over.","Garnish with chives and garlic. Enjoy! 🍜"]
  },
  "Vietnamese Spring Rolls": {
    ingredients: ["10 rice paper wrappers","200g shrimp","Rice vermicelli","Lettuce","Mint","Peanut sauce"],
    instructions: ["Soften rice paper.","Layer lettuce, vermicelli, shrimp, and mint.","Roll tightly.","Serve with peanut sauce. Enjoy! 🥗"]
  },
  "Che Ba Mau": {
    ingredients: ["1/2 cup mung beans, cooked","1/2 cup red beans, cooked","1/2 cup pandan jelly","1 cup coconut milk","Ice","Sugar"],
    instructions: ["Sweeten coconut milk with sugar.","Layer beans and jelly in a glass.","Add ice.","Pour coconut milk over.","Serve with a spoon. Enjoy! 🍧"]
  },

  /* ---------- INDONESIA ---------- */
  "Nasi Goreng": {
    ingredients: ["3 cups cooked rice","2 eggs","1 cup chicken, cooked","2 tbsp kecap manis","1 tbsp soy sauce","3 cloves garlic","2 shallots","Chili","Fried shallots"],
    instructions: ["Heat oil and fry garlic, shallots, and chili.","Add chicken and cook.","Add rice and sauces.","Stir-fry 3 minutes.","Top with fried egg.","Sprinkle fried shallots. Enjoy! 🍚"]
  },
  "Satay": {
    ingredients: ["500g chicken, cubed","3 tbsp soy sauce","2 tbsp kecap manis","3 cloves garlic","1 tsp coriander","Peanut sauce","Skewers"],
    instructions: ["Marinate chicken in soy, kecap, garlic, and coriander.","Thread onto skewers.","Grill 3–4 minutes per side.","Brush with marinade.","Serve with peanut sauce. Enjoy! 🍢"]
  },
  "Rendang": {
    ingredients: ["500g beef","2 cans coconut milk","2 tbsp rendang paste","3 kaffir lime leaves","1 turmeric leaf","3 tbsp oil"],
    instructions: ["Fry rendang paste in oil.","Add beef and coat.","Pour in coconut milk.","Add lime and turmeric leaves.","Simmer 2 hours until thick and dark.","Serve with rice. Enjoy! 🍛"]
  },
  "Gado-Gado": {
    ingredients: ["1 cup mixed vegetables, blanched","1 boiled potato","1 boiled egg","Tofu, fried","Peanut sauce","Crackers"],
    instructions: ["Arrange vegetables, potato, egg, and tofu on a plate.","Make peanut sauce with ground peanuts, chili, and soy.","Pour sauce over.","Add crackers.","Mix and enjoy! 🥗"]
  },
  "Soto Ayam": {
    ingredients: ["4 cups chicken broth","200g chicken","1 tbsp turmeric","2 lemongrass stalks","3 kaffir lime leaves","Bean sprouts","Boiled egg","Fried shallots","Lime"],
    instructions: ["Simmer broth with turmeric, lemongrass, and lime leaves.","Cook chicken and shred.","Add sprouts and noodles.","Top with chicken and egg.","Garnish with shallots and lime. Enjoy! 🍲"]
  },
  "Bakso": {
    ingredients: ["300g minced beef","2 tbsp cornflour","1 tsp baking powder","3 cloves garlic","4 cups beef broth","Noodles","Fried shallots"],
    instructions: ["Mix beef, cornflour, baking powder, and garlic.","Shape into balls.","Boil in broth until they float.","Cook noodles.","Serve meatballs and noodles in broth.","Garnish with shallots. Enjoy! 🍜"]
  },
  "Nasi Padang": {
    ingredients: ["2 cups cooked rice","1 cup rendang","1 cup chicken curry","1 cup vegetables","Sambal","Kerupuk"],
    instructions: ["Arrange rice on a plate.","Add rendang, curry, and vegetables.","Add sambal.","Serve with kerupuk.","Enjoy! 🍛"]
  },
  "Gudeg": {
    ingredients: ["2 cups young jackfruit, chopped","2 cups coconut milk","2 tbsp palm sugar","3 kaffir lime leaves","3 cloves garlic","Boiled egg","Rice"],
    instructions: ["Simmer jackfruit in coconut milk.","Add sugar, lime leaves, and garlic.","Cook 1 hour until tender and dark.","Serve with rice and egg. Enjoy! 🍛"]
  },
  "Ayam Penyet": {
    ingredients: ["500g chicken","1 tbsp turmeric","Sambal","Fried tofu","Cucumber","Rice"],
    instructions: ["Marinate chicken in turmeric.","Deep fry until golden.","Smash chicken lightly.","Serve with sambal, tofu, and cucumber.","Add rice. Enjoy! 🍗"]
  },
  "Pempek": {
    ingredients: ["300g fish paste","1 cup tapioca flour","1 egg","Cucumber","Cuko sauce (palm sugar, vinegar, chili)"],
    instructions: ["Mix fish, tapioca, and egg into dough.","Shape into rolls.","Boil until they float.","Deep fry until golden.","Serve with cuko sauce and cucumber. Enjoy! 🐟"]
  },
  "Rawon": {
    ingredients: ["500g beef","2 tbsp keluak paste","3 cloves garlic","2 shallots","4 cups water","Bean sprouts","Boiled egg"],
    instructions: ["Sauté garlic and shallots.","Add keluak paste and beef.","Pour in water.","Simmer 1.5 hours.","Serve with sprouts and egg. Enjoy! 🍲"]
  },
  "Nasi Uduk": {
    ingredients: ["2 cups rice","1 can coconut milk","2 lemongrass stalks","3 kaffir lime leaves","Fried shallots","Fried chicken"],
    instructions: ["Cook rice with coconut milk, lemongrass, and lime leaves.","Fluff and serve.","Top with fried shallots.","Serve with fried chicken. Enjoy! 🍚"]
  },
  "Mie Goreng": {
    ingredients: ["200g egg noodles","2 eggs","1 cup chicken","2 tbsp kecap manis","1 tbsp soy sauce","3 cloves garlic","Chili","Fried shallots"],
    instructions: ["Heat oil and fry garlic and chili.","Add chicken and cook.","Add noodles and sauces.","Stir-fry 3 minutes.","Top with fried egg.","Sprinkle shallots. Enjoy! 🍜"]
  },
  "Bebek Betutu": {
    ingredients: ["1 duck","3 tbsp betutu spice paste","Banana leaves","2 cups coconut milk","Lemongrass","Kaffir lime leaves"],
    instructions: ["Rub duck with betutu paste.","Wrap in banana leaves.","Bake at 180°C for 2 hours.","Baste with coconut milk.","Serve with rice. Enjoy! 🦆"]
  },
  "Martabak": {
    ingredients: ["2 cups flour","1 egg","1 cup milk","200g minced meat","3 eggs","Spring onions","Butter"],
    instructions: ["Mix flour, egg, and milk into batter.","Cook meat with spring onions.","Pour batter on griddle.","Add meat and crack eggs over.","Fold and cook until golden.","Brush with butter. Enjoy! 🥞"]
  },
  "Opor Ayam": {
    ingredients: ["500g chicken","1 can coconut milk","2 tbsp opor paste","Lemongrass","Kaffir lime leaves","3 cloves garlic","Shallots"],
    instructions: ["Sauté garlic, shallots, and opor paste.","Add chicken and coat.","Pour in coconut milk.","Add lemongrass and lime leaves.","Simmer 30 minutes.","Serve with rice. Enjoy! 🍗"]
  },
  "Pecel Lele": {
    ingredients: ["2 catfish","1 tbsp turmeric","Sambal","Fried tofu","Cucumber","Rice"],
    instructions: ["Marinate fish in turmeric.","Deep fry until crispy.","Serve with sambal, tofu, and cucumber.","Add rice. Enjoy! 🐟"]
  },
  "Sambal Goreng": {
    ingredients: ["2 cups mixed vegetables","1 cup tofu, fried","1 tbsp sambal","1 cup coconut milk","Kaffir lime leaves"],
    instructions: ["Sauté sambal and lime leaves.","Add vegetables and tofu.","Pour in coconut milk.","Simmer 10 minutes.","Serve. Enjoy! 🌶️"]
  },
  "Sate Padang": {
    ingredients: ["500g beef, cubed","2 tbsp rendang paste","1 tbsp rice flour","4 cups beef broth","Skewers","Fried shallots"],
    instructions: ["Simmer beef in broth with rendang paste.","Cook until tender; thread onto skewers.","Thicken broth with rice flour.","Grill skewers.","Pour sauce over.","Top with fried shallots. Enjoy! 🍢"]
  },
  "Serabi": {
    ingredients: ["1 cup rice flour","1/2 cup coconut milk","1 tsp yeast","2 tbsp sugar","Pandan leaves","Coconut cream"],
    instructions: ["Mix rice flour, coconut milk, yeast, and sugar.","Rest 1 hour.","Heat small pan with pandan leaf.","Pour batter and cook until bubbly.","Drizzle coconut cream.","Serve warm. Enjoy! 🥞"]
  }
};

const DRINK_RECIPES = {
  /* ---------- SRI LANKA ---------- */
  "Ceylon Tea": {
    ingredients: ["1 tsp Ceylon black tea leaves","1 cup boiling water","Sugar or honey to taste","Milk (optional)"],
    instructions: ["Boil fresh water.","Place tea leaves in a teapot.","Pour boiling water over and steep 3–5 minutes.","Strain into a cup.","Add sugar, honey, or milk to taste.","Enjoy your authentic Ceylon Tea! 🍵"]
  },
  "King Coconut Water": {
    ingredients: ["1 fresh king coconut (orange variety)","Straw","Knife for opening"],
    instructions: ["Hold the king coconut firmly.","Slice off the top with a sharp knife.","Insert a straw.","Enjoy fresh and chilled! 🥥"]
  },
  "Faluda": {
    ingredients: ["1 cup rose syrup","2 cups milk","1/2 cup basil seeds (soaked)","1/2 cup vermicelli, cooked","Ice cream","Cashews and pistachios"],
    instructions: ["Soak basil seeds in water 15 minutes.","Cook vermicelli and chill.","In a tall glass, layer rose syrup and basil seeds.","Add vermicelli.","Pour chilled milk over.","Top with ice cream and nuts.","Serve with a long spoon. Enjoy! 🍨"]
  },
  "Wood Apple Juice": {
    ingredients: ["1 wood apple","3 cups water","3 tbsp sugar","Ice cubes"],
    instructions: ["Crack the wood apple and scoop out pulp.","Soak pulp in water 15 minutes.","Mash and strain through a sieve.","Add sugar and stir.","Serve chilled with ice. Enjoy! 🥤"]
  },
  "Belimal": {
    ingredients: ["2 tbsp belimal (bael flower)","2 cups boiling water","Honey or sugar","Lime juice (optional)"],
    instructions: ["Place belimal in a cup.","Pour boiling water over.","Steep 5 minutes.","Strain and sweeten with honey.","Add lime juice if desired.","Serve warm. Enjoy! 🌸"]
  },
  "Ranawara Tea": {
    ingredients: ["1 tbsp dried ranawara flowers","2 cups boiling water","Honey to taste"],
    instructions: ["Place flowers in a teapot.","Pour boiling water over.","Steep 5–7 minutes.","Strain into cups.","Sweeten with honey.","Serve warm. Enjoy! 🌿"]
  },
  "Ginger Tea": {
    ingredients: ["1-inch ginger, sliced","2 cups water","1 tsp tea leaves","Honey to taste","Lemon slice"],
    instructions: ["Boil ginger in water for 5 minutes.","Add tea leaves and steep 2 minutes.","Strain into a cup.","Add honey and lemon.","Serve hot. Enjoy! 🫚"]
  },
  "Lime Juice": {
    ingredients: ["2 limes, juiced","2 cups cold water","2 tbsp sugar","Ice cubes","Mint leaves"],
    instructions: ["Squeeze lime juice into a pitcher.","Add water and sugar; stir.","Add ice cubes.","Garnish with mint.","Serve chilled. Enjoy! 🍋"]
  },
  "Iramusu Drink": {
    ingredients: ["2 tbsp iramusu (herbal root)","2 cups water","Honey or sugar","Lime juice"],
    instructions: ["Boil iramusu in water 10 minutes.","Strain and cool.","Sweeten with honey.","Add lime juice.","Serve at room temperature. Enjoy! 🌿"]
  },
  "Soursop Juice": {
    ingredients: ["1 soursop fruit","3 cups water","3 tbsp sugar","Ice cubes"],
    instructions: ["Scoop out soursop pulp.","Blend with water and strain.","Add sugar and stir.","Serve chilled with ice.","Enjoy! 🥤"]
  },

  /* ---------- INDIA ---------- */
  "Masala Chai": {
    ingredients: ["2 cups water","1 cup milk","2 tsp black tea","2 cloves","1 cardamom pod","1 cinnamon stick","1-inch ginger","2 tbsp sugar"],
    instructions: ["Boil water with cloves, cardamom, cinnamon, and ginger.","Add tea leaves and boil 2 minutes.","Pour in milk and sugar.","Boil 3–4 minutes.","Strain into cups.","Serve hot. Enjoy! ☕"]
  },
  "Mango Lassi": {
    ingredients: ["1 cup yogurt","1 cup mango pulp","1/4 cup milk","2 tbsp sugar","Ice cubes","Cardamom powder"],
    instructions: ["Blend yogurt, mango, milk, and sugar.","Add ice and blend until smooth.","Sprinkle cardamom powder.","Pour into glasses.","Serve chilled. Enjoy! 🥭"]
  },
  "Nimbu Pani": {
    ingredients: ["1 lemon, juiced","2 cups cold water","2 tbsp sugar","1/4 tsp salt","Ice cubes","Mint leaves"],
    instructions: ["Mix lemon juice, water, sugar, and salt.","Stir until dissolved.","Add ice and mint.","Serve chilled. Enjoy! 🍋"]
  },
  "Thandai": {
    ingredients: ["2 cups milk","2 tbsp thandai powder","2 tbsp sugar","Saffron strands","Chopped almonds","Ice"],
    instructions: ["Blend milk, thandai powder, and sugar.","Add saffron and blend.","Pour into glasses over ice.","Top with almonds.","Serve chilled. Enjoy! 🥛"]
  },
  "Jaljeera": {
    ingredients: ["1 tbsp jaljeera powder","2 cups cold water","1 tsp lemon juice","1/2 tsp black salt","Mint leaves","Ice"],
    instructions: ["Mix jaljeera powder, water, lemon, and black salt.","Stir well.","Add ice and mint.","Serve chilled. Enjoy! 🌿"]
  },
  "Aam Panna": {
    ingredients: ["1 raw mango, boiled","3 tbsp sugar","1/2 tsp roasted cumin","1/2 tsp black salt","2 cups water","Mint leaves"],
    instructions: ["Extract pulp from boiled mango.","Blend with sugar, cumin, salt, and water.","Strain into a pitcher.","Add mint leaves.","Serve chilled. Enjoy! 🥭"]
  },
  "Badam Milk": {
    ingredients: ["10 almonds, soaked","2 cups milk","2 tbsp sugar","Saffron strands","Cardamom powder"],
    instructions: ["Blend soaked almonds with a little milk into paste.","Boil milk and add almond paste.","Stir in sugar, saffron, and cardamom.","Simmer 5 minutes.","Serve warm or chilled. Enjoy! 🥛"]
  },
  "Filter Coffee": {
    ingredients: ["2 tbsp coffee powder","1 cup boiling water","1 cup milk","Sugar to taste"],
    instructions: ["Place coffee in a filter.","Pour boiling water over and let drip.","Boil milk.","Mix coffee decoction with milk.","Add sugar.","Serve hot. Enjoy! ☕"]
  },
  "Sugarcane Juice": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","1/2 tsp ginger juice","Ice cubes"],
    instructions: ["Extract juice from fresh sugarcane.","Mix with lemon and ginger juice.","Add ice.","Serve immediately. Enjoy! 🥤"]
  },
  "Rose Milk": {
    ingredients: ["2 cups milk","2 tbsp rose syrup","1 tbsp sugar","Rose petals for garnish"],
    instructions: ["Chill milk.","Mix in rose syrup and sugar.","Stir well.","Pour into glasses.","Garnish with rose petals.","Serve chilled. Enjoy! 🌹"]
  },
  "Kokum Sharbat": {
    ingredients: ["2 tbsp kokum syrup","2 cups cold water","1/2 tsp roasted cumin","1/4 tsp salt","Ice"],
    instructions: ["Mix kokum syrup, water, cumin, and salt.","Stir well.","Add ice.","Serve chilled. Enjoy! 🍹"]
  },
  "Sol Kadhi": {
    ingredients: ["1 cup coconut milk","2 tbsp kokum syrup","1 green chili, minced","1 clove garlic, minced","Coriander","Salt"],
    instructions: ["Mix coconut milk and kokum syrup.","Add chili, garlic, and salt.","Stir well.","Garnish with coriander.","Serve chilled. Enjoy! 🥥"]
  },

  /* ---------- THAILAND ---------- */
  "Thai Iced Tea": {
    ingredients: ["2 tbsp Thai tea leaves","2 cups boiling water","3 tbsp condensed milk","1/2 cup evaporated milk","Ice"],
    instructions: ["Steep tea leaves in boiling water 5 minutes.","Strain and stir in condensed milk.","Cool completely.","Fill glasses with ice.","Pour tea over.","Top with evaporated milk. Enjoy! 🧋"]
  },
  "Thai Iced Coffee": {
    ingredients: ["2 tbsp coffee powder","2 cups boiling water","3 tbsp condensed milk","1/2 cup evaporated milk","Ice"],
    instructions: ["Brew coffee and strain.","Stir in condensed milk.","Cool completely.","Fill glasses with ice.","Pour coffee over.","Top with evaporated milk. Enjoy! ☕"]
  },
  "Coconut Water": {
    ingredients: ["1 fresh young coconut","Straw"],
    instructions: ["Cut open the top of a young coconut.","Insert a straw.","Drink fresh and chilled.","Enjoy! 🥥"]
  },
  "Butterfly Pea Tea": {
    ingredients: ["1 tbsp dried butterfly pea flowers","2 cups boiling water","Honey to taste","Lemon juice"],
    instructions: ["Place flowers in a teapot.","Pour boiling water over.","Steep 5 minutes until blue.","Strain and add honey.","Add lemon juice to change color.","Serve warm. Enjoy! 🦋"]
  },
  "Lemongrass Tea": {
    ingredients: ["2 lemongrass stalks, crushed","2 cups boiling water","Honey to taste"],
    instructions: ["Crush lemongrass to release flavor.","Place in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and sweeten with honey.","Serve warm. Enjoy! 🌿"]
  },
  "Thai Milk Tea": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","3 tbsp condensed milk","1/2 cup milk","Ice"],
    instructions: ["Brew tea and strain.","Stir in condensed milk.","Add regular milk.","Cool completely.","Fill glasses with ice.","Pour tea over. Enjoy! 🧋"]
  },
  "Pandan Drink": {
    ingredients: ["3 pandan leaves, chopped","3 cups water","2 tbsp sugar","Ice"],
    instructions: ["Boil pandan leaves in water 10 minutes.","Strain and add sugar.","Cool completely.","Serve over ice.","Enjoy! 🌿"]
  },
  "Chrysanthemum Tea": {
    ingredients: ["1 tbsp dried chrysanthemum flowers","2 cups boiling water","Rock sugar to taste"],
    instructions: ["Place flowers in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add sugar.","Serve warm or chilled. Enjoy! 🌼"]
  },
  "Roselle Juice": {
    ingredients: ["1 cup dried roselle flowers","4 cups water","1/2 cup sugar","Ice"],
    instructions: ["Boil roselle in water 15 minutes.","Strain and add sugar.","Cool completely.","Serve over ice.","Enjoy! 🌺"]
  },
  "Nam Manao": {
    ingredients: ["3 limes, juiced","3 cups cold water","3 tbsp sugar","1/2 tsp salt","Ice"],
    instructions: ["Mix lime juice, water, sugar, and salt.","Stir until dissolved.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },

  /* ---------- JAPAN ---------- */
  "Matcha": {
    ingredients: ["1 tsp matcha powder","1/2 cup hot water (80°C)","Bamboo whisk"],
    instructions: ["Sift matcha into a bowl.","Pour hot water over.","Whisk in a zigzag motion until frothy.","Drink immediately.","Enjoy! 🍵"]
  },
  "Sencha": {
    ingredients: ["1 tsp sencha tea leaves","1 cup hot water (80°C)"],
    instructions: ["Place tea leaves in a teapot.","Pour hot water over.","Steep 1–2 minutes.","Strain into a cup.","Serve hot. Enjoy! 🍵"]
  },
  "Genmaicha": {
    ingredients: ["1 tsp genmaicha tea","1 cup hot water (85°C)"],
    instructions: ["Place tea in a teapot.","Pour hot water over.","Steep 1–2 minutes.","Strain into a cup.","Serve hot. Enjoy! 🍵"]
  },
  "Hojicha": {
    ingredients: ["1 tsp hojicha tea","1 cup hot water (90°C)"],
    instructions: ["Place tea in a teapot.","Pour hot water over.","Steep 1–2 minutes.","Strain into a cup.","Serve hot. Enjoy! 🍵"]
  },
  "Ramune": {
    ingredients: ["1 bottle ramune soda","Ramune opener","Chilled"],
    instructions: ["Remove the wrapper and cap.","Use the opener to push the marble into the bottle.","Wait for the fizz.","Drink chilled.","Enjoy! 🥤"]
  },
  "Mugicha": {
    ingredients: ["2 tbsp roasted barley","4 cups boiling water"],
    instructions: ["Place barley in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and chill.","Serve over ice. Enjoy! 🍺"]
  },
  "Amazake": {
    ingredients: ["1 cup sweet rice","4 cups water","1/2 cup sugar","1 tsp salt"],
    instructions: ["Cook rice until soft.","Blend with water until smooth.","Add sugar and salt.","Simmer 10 minutes.","Serve warm or chilled. Enjoy! 🥛"]
  },
  "Calpis": {
    ingredients: ["3 tbsp Calpis concentrate","1 cup cold water","Ice"],
    instructions: ["Pour Calpis into a glass.","Add cold water and stir.","Add ice.","Enjoy! 🥛"]
  },
  "Yuzu Tea": {
    ingredients: ["2 tbsp yuzu marmalade","1 cup hot water","Yuzu slice"],
    instructions: ["Place yuzu marmalade in a cup.","Pour hot water over.","Stir until dissolved.","Garnish with yuzu slice.","Serve warm. Enjoy! 🍊"]
  },
  "Sakura Tea": {
    ingredients: ["1 tbsp pickled cherry blossoms","1 cup hot water","Salt (to rinse)"],
    instructions: ["Rinse blossoms to remove excess salt.","Place in a cup.","Pour hot water over.","Steep 2 minutes.","Serve warm. Enjoy! 🌸"]
  },
  "Melon Soda": {
    ingredients: ["3 tbsp melon syrup","1 cup soda water","Ice","Maraschino cherry"],
    instructions: ["Pour melon syrup into a glass.","Add ice.","Pour soda water over.","Top with a cherry.","Serve chilled. Enjoy! 🍈"]
  },
  "Umeshu": {
    ingredients: ["1 cup umeshu (plum wine)","Ice","Soda water (optional)"],
    instructions: ["Pour umeshu into a glass.","Add ice.","Top with soda water if desired.","Stir gently.","Serve. Enjoy! 🍑"]
  },

  /* ---------- CHINA ---------- */
  "Jasmine Tea": {
    ingredients: ["1 tsp jasmine tea leaves","1 cup hot water (80°C)"],
    instructions: ["Place tea in a teapot.","Pour hot water over.","Steep 2–3 minutes.","Strain into a cup.","Serve hot. Enjoy! 🌼"]
  },
  "Oolong Tea": {
    ingredients: ["1 tsp oolong tea leaves","1 cup hot water (90°C)"],
    instructions: ["Place tea in a teapot.","Pour hot water over.","Steep 2–3 minutes.","Strain into a cup.","Serve hot. Enjoy! 🍵"]
  },
  "Pu-erh Tea": {
    ingredients: ["1 tsp pu-erh tea leaves","1 cup boiling water"],
    instructions: ["Rinse tea leaves with hot water.","Place in a teapot.","Pour boiling water over.","Steep 3–5 minutes.","Strain and serve. Enjoy! 🍵"]
  },
  "Bubble Tea": {
    ingredients: ["2 tbsp tapioca pearls","1 cup brewed black tea","2 tbsp milk","2 tbsp sugar","Ice"],
    instructions: ["Cook tapioca pearls per package.","Brew tea and sweeten.","Add milk and stir.","Place pearls in a glass.","Pour tea over.","Add ice and a wide straw. Enjoy! 🧋"]
  },
  "Chrysanthemum Tea (China)": {
    ingredients: ["1 tbsp dried chrysanthemum flowers","2 cups boiling water","Rock sugar"],
    instructions: ["Place flowers in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add sugar.","Serve warm. Enjoy! 🌼"]
  },
  "Soy Milk": {
    ingredients: ["1 cup soybeans, soaked overnight","4 cups water","Sugar to taste"],
    instructions: ["Blend soaked soybeans with water.","Strain through a cheesecloth.","Boil the soy milk 10 minutes.","Add sugar.","Serve warm or chilled. Enjoy! 🥛"]
  },
  "Plum Juice": {
    ingredients: ["1/2 cup plum syrup","2 cups cold water","Ice"],
    instructions: ["Mix plum syrup with water.","Stir well.","Add ice.","Serve chilled. Enjoy! 🍑"]
  },
  "Wong Lo Kat Herbal Tea": {
    ingredients: ["1 tbsp herbal tea mix","2 cups water","Rock sugar"],
    instructions: ["Boil herbs in water 15 minutes.","Strain and add sugar.","Cool slightly.","Serve warm or chilled. Enjoy! 🌿"]
  },
  "Winter Melon Tea": {
    ingredients: ["1 cup winter melon, cubed","4 cups water","3 tbsp brown sugar"],
    instructions: ["Boil winter melon in water 20 minutes.","Mash and strain.","Add brown sugar.","Stir until dissolved.","Serve chilled. Enjoy! 🍈"]
  },
  "Osmanthus Tea": {
    ingredients: ["1 tbsp dried osmanthus flowers","2 cups hot water","Honey"],
    instructions: ["Place flowers in a teapot.","Pour hot water over.","Steep 3 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌼"]
  },

  /* ---------- SOUTH KOREA ---------- */
  "Sikhye": {
    ingredients: ["1 cup cooked rice","4 cups water","2 tbsp malt powder","2 tbsp sugar","Pine nuts"],
    instructions: ["Mix malt powder with water; let settle.","Strain the clear liquid.","Add cooked rice and sugar.","Keep warm 4 hours to ferment.","Chill and serve with pine nuts. Enjoy! 🥛"]
  },
  "Sujeonggwa": {
    ingredients: ["1 tbsp dried persimmon","1 cinnamon stick","1-inch ginger","3 tbsp brown sugar","4 cups water","Pine nuts"],
    instructions: ["Boil water with persimmon, cinnamon, and ginger 20 minutes.","Strain and add sugar.","Cool completely.","Serve with pine nuts. Enjoy! 🍑"]
  },
  "Citron Tea": {
    ingredients: ["2 tbsp citron marmalade","1 cup hot water"],
    instructions: ["Place citron marmalade in a cup.","Pour hot water over.","Stir until dissolved.","Serve warm. Enjoy! 🍊"]
  },
  "Barley Tea": {
    ingredients: ["2 tbsp roasted barley","4 cups boiling water"],
    instructions: ["Place barley in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and chill.","Serve over ice. Enjoy! 🍺"]
  },
  "Corn Tea": {
    ingredients: ["2 tbsp roasted corn kernels","4 cups boiling water"],
    instructions: ["Place corn in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and serve warm.","Enjoy! 🌽"]
  },
  "Omija Tea": {
    ingredients: ["1 tbsp omija berries","2 cups hot water","Honey"],
    instructions: ["Place berries in a teapot.","Pour hot water over.","Steep 10 minutes.","Strain and add honey.","Serve warm. Enjoy! 🍒"]
  },
  "Banana Milk": {
    ingredients: ["1 ripe banana","2 cups milk","1 tbsp sugar","Ice"],
    instructions: ["Blend banana, milk, and sugar.","Add ice and blend until smooth.","Pour into glasses.","Serve chilled. Enjoy! 🍌"]
  },
  "Misugaru": {
    ingredients: ["2 tbsp misugaru powder","1 cup milk","1 tbsp sugar","Ice"],
    instructions: ["Mix misugaru and milk.","Add sugar and stir.","Pour over ice.","Serve chilled. Enjoy! 🥛"]
  },
  "Korean Pear Juice": {
    ingredients: ["1 Korean pear","1 cup cold water","1 tbsp honey","Ice"],
    instructions: ["Peel and core pear; chop.","Blend with water and honey.","Strain if desired.","Serve over ice. Enjoy! 🍐"]
  },

  /* ---------- VIETNAM ---------- */
  "Vietnamese Coffee": {
    ingredients: ["2 tbsp dark roast coffee","1 cup hot water","3 tbsp condensed milk","Phin filter"],
    instructions: ["Place coffee in a phin filter.","Pour hot water over.","Let drip into a cup with condensed milk.","Stir well.","Serve hot or over ice. Enjoy! ☕"]
  },
  "Egg Coffee": {
    ingredients: ["2 tbsp strong coffee","1 egg yolk","2 tbsp condensed milk","Hot water"],
    instructions: ["Brew strong coffee.","Whisk egg yolk with condensed milk until thick.","Pour coffee into a cup.","Top with egg cream.","Serve immediately. Enjoy! 🥚"]
  },
  "Coconut Coffee": {
    ingredients: ["2 tbsp coffee","1/2 cup coconut milk","1 tbsp condensed milk","Ice"],
    instructions: ["Brew coffee and cool.","Mix coconut milk and condensed milk.","Fill glass with ice.","Pour coffee over.","Add coconut mixture.","Stir and enjoy! 🥥"]
  },
  "Salt Coffee": {
    ingredients: ["2 tbsp coffee","1 tbsp condensed milk","1/2 tsp salt","1/4 cup cream","Ice"],
    instructions: ["Brew coffee and cool.","Mix condensed milk, salt, and cream.","Fill glass with ice.","Pour coffee over.","Top with salted cream.","Stir and enjoy! 🧂"]
  },
  "Sugarcane Juice (Vietnam)": {
    ingredients: ["2 cups sugarcane juice","1 kumquat, juiced","Ice"],
    instructions: ["Extract sugarcane juice.","Mix with kumquat juice.","Add ice.","Serve immediately. Enjoy! 🥤"]
  },
  "Fresh Coconut Water": {
    ingredients: ["1 fresh young coconut","Straw"],
    instructions: ["Cut open the top.","Insert a straw.","Drink fresh.","Enjoy! 🥥"]
  },
  "Artichoke Tea": {
    ingredients: ["1 tbsp dried artichoke leaves","2 cups boiling water","Honey"],
    instructions: ["Place leaves in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Kumquat Tea": {
    ingredients: ["3 kumquats, halved","2 tbsp honey","1 cup hot water"],
    instructions: ["Place kumquats and honey in a cup.","Pour hot water over.","Steep 5 minutes.","Serve warm. Enjoy! 🍊"]
  },
  "Vietnamese Iced Tea": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","Sugar","Ice","Lemon"],
    instructions: ["Brew tea and sweeten.","Cool completely.","Fill glasses with ice.","Pour tea over.","Add lemon slice.","Enjoy! 🧊"]
  },
  "Pennywort Juice": {
    ingredients: ["1 cup pennywort leaves","2 cups water","1 tbsp sugar","Ice"],
    instructions: ["Blend pennywort with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🌿"]
  },

  /* ---------- INDONESIA ---------- */
  "Es Cendol": {
    ingredients: ["1 cup cendol jelly","1 cup coconut milk","3 tbsp palm sugar syrup","Ice"],
    instructions: ["Place cendol in a glass.","Add ice.","Pour coconut milk over.","Drizzle palm sugar syrup.","Stir and enjoy! 🍧"]
  },
  "Es Teler": {
    ingredients: ["1/2 cup avocado, cubed","1/2 cup young coconut meat","1/2 cup pineapple, cubed","1 cup coconut milk","3 tbsp condensed milk","Ice"],
    instructions: ["Layer fruits in a glass.","Add ice.","Pour coconut milk and condensed milk over.","Stir gently.","Serve chilled. Enjoy! 🥑"]
  },
  "Jamu": {
    ingredients: ["1 tsp turmeric powder","1 tbsp tamarind paste","2 tbsp honey","1 cup water","Lemon juice"],
    instructions: ["Mix turmeric, tamarind, and water.","Strain into a glass.","Add honey and lemon.","Stir well.","Serve at room temperature. Enjoy! 🌿"]
  },
  "Kopi Luwak": {
    ingredients: ["2 tbsp kopi luwak coffee","1 cup hot water","Sugar to taste"],
    instructions: ["Place coffee in a cup.","Pour hot water over.","Steep 4 minutes.","Strain and add sugar.","Serve hot. Enjoy! ☕"]
  },
  "Kopi Tubruk": {
    ingredients: ["2 tbsp finely ground coffee","1 cup boiling water","Sugar to taste"],
    instructions: ["Place coffee in a cup.","Pour boiling water over.","Let grounds settle 5 minutes.","Add sugar.","Drink without stirring the grounds. Enjoy! ☕"]
  },
  "Wedang Jahe": {
    ingredients: ["1-inch ginger, crushed","2 cups water","2 tbsp palm sugar","Lemongrass"],
    instructions: ["Boil ginger, palm sugar, and lemongrass in water 10 minutes.","Strain into cups.","Serve hot. Enjoy! 🫚"]
  },
  "Bajigur": {
    ingredients: ["1 cup coconut milk","2 tbsp palm sugar","1-inch ginger","Pandan leaf"],
    instructions: ["Boil coconut milk with palm sugar, ginger, and pandan.","Simmer 5 minutes.","Strain into cups.","Serve warm. Enjoy! 🥥"]
  },
  "Bandrek": {
    ingredients: ["1-inch ginger, crushed","2 cups water","2 tbsp palm sugar","1 cinnamon stick","1 clove"],
    instructions: ["Boil all ingredients in water 10 minutes.","Strain into cups.","Serve hot. Enjoy! 🫚"]
  },
  "Es Doger": {
    ingredients: ["1 cup shaved ice","1/2 cup coconut milk","3 tbsp rose syrup","1/2 cup tapioca pearls","Condensed milk"],
    instructions: ["Place shaved ice in a glass.","Add tapioca pearls.","Pour coconut milk and rose syrup.","Drizzle condensed milk.","Serve immediately. Enjoy! 🍧"]
  },
  "Teh Botol": {
    ingredients: ["1 cup brewed black tea","2 tbsp sugar","Ice"],
    instructions: ["Brew tea and sweeten.","Cool completely.","Serve over ice.","Enjoy! 🍵"]
  },

  /* ---------- MALAYSIA ---------- */
  "Teh Tarik": {
    ingredients: ["2 tbsp black tea","1 cup boiling water","1/2 cup condensed milk","Sugar to taste"],
    instructions: ["Brew tea and strain.","Stir in condensed milk and sugar.","Pour back and forth between two cups to froth.","Serve hot. Enjoy! 🧋"]
  },
  "Milo Dinosaur": {
    ingredients: ["3 tbsp Milo powder","1 cup hot water","2 tbsp condensed milk","Ice","Extra Milo powder"],
    instructions: ["Mix Milo and hot water.","Stir in condensed milk.","Add ice.","Top with extra Milo powder.","Enjoy! 🦕"]
  },
  "Kopi O": {
    ingredients: ["2 tbsp dark roast coffee","1 cup boiling water","2 tbsp sugar"],
    instructions: ["Place coffee in a cup.","Pour boiling water over.","Stir in sugar.","Serve hot. Enjoy! ☕"]
  },
  "Bandung": {
    ingredients: ["3 tbsp rose syrup","1 cup evaporated milk","Ice"],
    instructions: ["Mix rose syrup and milk.","Stir well.","Pour over ice.","Enjoy! 🌹"]
  },
  "Air Mata Kucing": {
    ingredients: ["1/2 cup dried longan","1/4 cup dried figs","3 cups water","Rock sugar","Ice"],
    instructions: ["Boil longan and figs in water 20 minutes.","Add rock sugar.","Strain and cool.","Serve over ice.","Enjoy! 🍇"]
  },
  "Sirap Limau": {
    ingredients: ["3 tbsp rose syrup","1 lime, juiced","1 cup cold water","Ice"],
    instructions: ["Mix rose syrup, lime juice, and water.","Stir well.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "White Coffee": {
    ingredients: ["2 tbsp white coffee powder","1 cup hot water","Sugar","Milk"],
    instructions: ["Place white coffee in a cup.","Pour hot water over.","Steep 4 minutes.","Add sugar and milk.","Serve hot. Enjoy! ☕"]
  },
  "Barley Water": {
    ingredients: ["1/2 cup pearl barley","4 cups water","Rock sugar"],
    instructions: ["Rinse barley.","Boil in water 30 minutes.","Add rock sugar.","Strain and chill.","Serve over ice. Enjoy! 🌾"]
  },
  "Coconut Shake": {
    ingredients: ["1 cup coconut meat","1 cup coconut water","1 cup ice","2 tbsp sugar"],
    instructions: ["Blend coconut meat, water, ice, and sugar.","Blend until smooth.","Pour into glasses.","Serve immediately. Enjoy! 🥥"]
  },
  "Nutmeg Juice": {
    ingredients: ["1 nutmeg, grated","2 cups cold water","2 tbsp honey","Ice"],
    instructions: ["Grate nutmeg into water.","Stir in honey.","Strain.","Serve over ice.","Enjoy! 🌰"]
  },

  /* ---------- SINGAPORE ---------- */
  "Kopi": {
    ingredients: ["2 tbsp coffee powder","1 cup hot water","2 tbsp condensed milk","Sugar"],
    instructions: ["Brew coffee in a cloth sock.","Pour into a cup.","Add condensed milk and sugar.","Stir well.","Serve hot. Enjoy! ☕"]
  },
  "Teh": {
    ingredients: ["2 tbsp black tea","1 cup hot water","2 tbsp condensed milk","Sugar"],
    instructions: ["Brew tea.","Pour into a cup.","Add condensed milk and sugar.","Stir well.","Serve hot. Enjoy! 🍵"]
  },
  "Milo Dinosaur (SG)": {
    ingredients: ["3 tbsp Milo powder","1 cup hot water","2 tbsp condensed milk","Ice","Extra Milo"],
    instructions: ["Mix Milo and hot water.","Stir in condensed milk.","Add ice.","Top with extra Milo.","Enjoy! 🦕"]
  },
  "Bandung (SG)": {
    ingredients: ["3 tbsp rose syrup","1 cup evaporated milk","Ice"],
    instructions: ["Mix rose syrup and milk.","Stir well.","Pour over ice.","Enjoy! 🌹"]
  },
  "Sugarcane Juice (SG)": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","Ice"],
    instructions: ["Extract sugarcane juice.","Add lemon juice.","Serve over ice.","Enjoy! 🥤"]
  },
  "Barley Water (SG)": {
    ingredients: ["1/2 cup pearl barley","4 cups water","Rock sugar"],
    instructions: ["Boil barley in water 30 minutes.","Add rock sugar.","Strain and chill.","Serve over ice.","Enjoy! 🌾"]
  },
  "Lime Juice (SG)": {
    ingredients: ["3 limes, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lime juice, water, and sugar.","Stir until dissolved.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Soy Milk (SG)": {
    ingredients: ["1 cup soybeans, soaked","4 cups water","Sugar"],
    instructions: ["Blend soybeans with water.","Strain and boil 10 minutes.","Add sugar.","Serve warm or chilled. Enjoy! 🥛"]
  },
  "Chrysanthemum Tea (SG)": {
    ingredients: ["1 tbsp dried chrysanthemum flowers","2 cups boiling water","Rock sugar"],
    instructions: ["Place flowers in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add sugar.","Serve warm or chilled. Enjoy! 🌼"]
  },
  "Coconut Water (SG)": {
    ingredients: ["1 fresh coconut","Straw"],
    instructions: ["Cut open the top.","Insert a straw.","Drink fresh.","Enjoy! 🥥"]
  },

  /* ---------- PHILIPPINES ---------- */
  "Calamansi Juice": {
    ingredients: ["5 calamansi, juiced","2 cups cold water","2 tbsp honey","Ice"],
    instructions: ["Squeeze calamansi juice.","Mix with water and honey.","Stir well.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Sago't Gulaman": {
    ingredients: ["1/2 cup tapioca pearls","1/2 cup gulaman jelly, cubed","3 tbsp brown sugar syrup","2 cups cold water","Ice"],
    instructions: ["Cook tapioca pearls.","Mix water, syrup, and pearls.","Add gulaman cubes.","Add ice.","Serve chilled. Enjoy! 🧋"]
  },
  "Salabat": {
    ingredients: ["1-inch ginger, crushed","2 cups water","2 tbsp honey","Lemon slice"],
    instructions: ["Boil ginger in water 10 minutes.","Strain into a cup.","Add honey and lemon.","Serve hot. Enjoy! 🫚"]
  },
  "Taho": {
    ingredients: ["1 cup silken tofu","1/2 cup brown sugar syrup","1/4 cup tapioca pearls","2 tbsp sago"],
    instructions: ["Warm tofu gently.","Cook tapioca pearls.","Layer tofu, syrup, and pearls in a cup.","Serve warm. Enjoy! 🍮"]
  },
  "Buko Juice": {
    ingredients: ["1 fresh young coconut","Coconut water","Coconut meat strips","Ice"],
    instructions: ["Cut open coconut and pour water into a glass.","Add coconut meat strips.","Add ice.","Serve chilled. Enjoy! 🥥"]
  },
  "Kapeng Barako": {
    ingredients: ["2 tbsp barako coffee","1 cup hot water","Sugar","Milk"],
    instructions: ["Brew coffee.","Pour into a cup.","Add sugar and milk.","Serve hot. Enjoy! ☕"]
  },
  "Tsokolate": {
    ingredients: ["2 tbsp tablea (cacao tablets)","1 cup hot water","1/2 cup milk","Sugar"],
    instructions: ["Dissolve tablea in hot water.","Add milk and sugar.","Stir well.","Serve hot. Enjoy! 🍫"]
  },
  "Melon Juice": {
    ingredients: ["1 cup cantaloupe, cubed","2 cups cold water","1 tbsp honey","Ice"],
    instructions: ["Blend melon with water.","Strain if desired.","Add honey and ice.","Serve chilled. Enjoy! 🍈"]
  },
  "Pandan Drink (PH)": {
    ingredients: ["3 pandan leaves","3 cups water","2 tbsp sugar","Ice"],
    instructions: ["Boil pandan leaves in water 10 minutes.","Strain and add sugar.","Cool completely.","Serve over ice.","Enjoy! 🌿"]
  },
  "Guyabano Juice": {
    ingredients: ["1 cup guyabano pulp","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend guyabano with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🍈"]
  },

  /* ---------- ITALY ---------- */
  "Espresso": {
    ingredients: ["2 tbsp finely ground espresso beans","1/4 cup hot water (90°C)","Espresso machine"],
    instructions: ["Fill espresso portafilter with coffee.","Tamp firmly.","Pull a shot into a small cup.","Serve immediately.","Enjoy! ☕"]
  },
  "Cappuccino": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","1/2 cup milk","Foam"],
    instructions: ["Pull an espresso shot.","Steam and froth milk.","Pour espresso into a cup.","Top with frothed milk.","Serve immediately. Enjoy! ☕"]
  },
  "Macchiato": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","1 tbsp milk foam"],
    instructions: ["Pull an espresso shot.","Top with a dollop of milk foam.","Serve immediately. Enjoy! ☕"]
  },
  "Caffè Latte": {
    ingredients: ["2 tbsp espresso coffee","1 cup milk","Foam"],
    instructions: ["Pull an espresso shot.","Steam milk.","Pour espresso into a cup.","Add steamed milk.","Top with foam. Enjoy! ☕"]
  },
  "Affogato": {
    ingredients: ["1 scoop vanilla gelato","2 tbsp espresso coffee","1/4 cup hot water"],
    instructions: ["Place gelato in a glass.","Pull a fresh espresso shot.","Pour hot espresso over gelato.","Serve immediately. Enjoy! 🍨"]
  },
  "Limoncello": {
    ingredients: ["5 lemons, zested","1 bottle vodka","3 cups sugar","4 cups water"],
    instructions: ["Soak lemon zest in vodka 2 weeks.","Make sugar syrup with water and sugar.","Strain vodka into syrup.","Bottle and chill.","Serve chilled as a digestif. Enjoy! 🍋"]
  },
  "Chinotto": {
    ingredients: ["3 tbsp chinotto syrup","1 cup soda water","Ice","Orange slice"],
    instructions: ["Pour syrup into a glass.","Add ice.","Top with soda water.","Garnish with orange slice.","Serve chilled. Enjoy! 🍊"]
  },
  "Italian Hot Chocolate": {
    ingredients: ["2 tbsp dark chocolate, chopped","1 cup milk","1 tbsp cornflour","1 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in chocolate, cornflour, and sugar.","Simmer until thick.","Pour into a cup.","Serve hot. Enjoy! 🍫"]
  },
  "Granita": {
    ingredients: ["2 cups coffee, strong","3 tbsp sugar","Ice"],
    instructions: ["Mix coffee and sugar.","Freeze 4 hours, scraping every 30 minutes.","Serve in a glass.","Enjoy! 🧊"]
  },
  "Orzata": {
    ingredients: ["3 tbsp orzata syrup","1 cup cold water","Ice"],
    instructions: ["Mix syrup and water.","Add ice.","Serve chilled. Enjoy! 🌰"]
  },

  /* ---------- FRANCE ---------- */
  "Café au Lait": {
    ingredients: ["2 tbsp coffee","1 cup hot water","1/2 cup hot milk"],
    instructions: ["Brew coffee.","Pour into a cup.","Add hot milk.","Stir gently.","Serve hot. Enjoy! ☕"]
  },
  "Café Crème": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","1/2 cup steamed milk"],
    instructions: ["Pull an espresso shot.","Top with steamed milk.","Serve immediately. Enjoy! ☕"]
  },
  "Citron Pressé": {
    ingredients: ["1 lemon, juiced","2 cups cold water","2 tbsp sugar","Ice"],
    instructions: ["Squeeze lemon juice.","Mix with water and sugar.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Orangina": {
    ingredients: ["1 cup orange juice","1 cup soda water","1 tbsp sugar","Ice"],
    instructions: ["Mix orange juice and sugar.","Pour over ice.","Top with soda water.","Stir gently.","Serve chilled. Enjoy! 🍊"]
  },
  "Hot Chocolate (FR)": {
    ingredients: ["2 tbsp dark chocolate","1 cup milk","1 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in chocolate and sugar.","Simmer until smooth.","Pour into a cup.","Serve hot. Enjoy! 🍫"]
  },
  "Sirop à l'Eau": {
    ingredients: ["3 tbsp fruit syrup","1 cup cold water","Ice"],
    instructions: ["Mix syrup and water.","Add ice.","Serve chilled. Enjoy! 🍹"]
  },
  "French Lemonade": {
    ingredients: ["2 lemons, juiced","3 cups cold water","3 tbsp sugar","Mint leaves","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Stir well.","Add mint and ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Diabolo Menthe": {
    ingredients: ["3 tbsp mint syrup","1 cup cold water","Ice"],
    instructions: ["Mix mint syrup and water.","Add ice.","Serve chilled. Enjoy! 🌿"]
  },
  "Café Liégeois": {
    ingredients: ["1 scoop coffee ice cream","1/2 cup cold coffee","Whipped cream"],
    instructions: ["Place ice cream in a glass.","Pour cold coffee over.","Top with whipped cream.","Serve with a spoon. Enjoy! 🍨"]
  },
  "French Apple Cider": {
    ingredients: ["1 cup apple cider","Ice","Lemon slice"],
    instructions: ["Pour chilled apple cider into a glass.","Add ice.","Garnish with lemon.","Serve. Enjoy! 🍎"]
  },

  /* ---------- SPAIN ---------- */
  "Horchata": {
    ingredients: ["1 cup rice, soaked overnight","3 cups water","2 tbsp sugar","1 cinnamon stick"],
    instructions: ["Blend rice, water, and cinnamon.","Strain through a fine sieve.","Add sugar and stir.","Chill and serve. Enjoy! 🥛"]
  },
  "Café con Leche": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","1/2 cup hot milk"],
    instructions: ["Pull an espresso shot.","Pour into a cup.","Add hot milk.","Stir gently.","Serve hot. Enjoy! ☕"]
  },
  "Granizado": {
    ingredients: ["2 cups lemon juice","3 tbsp sugar","4 cups water","Ice"],
    instructions: ["Mix lemon juice, sugar, and water.","Freeze 4 hours, scraping every 30 minutes.","Serve in glasses.","Enjoy! 🧊"]
  },
  "Mosto": {
    ingredients: ["2 cups grape juice","Ice","Lemon slice"],
    instructions: ["Pour chilled grape juice into a glass.","Add ice.","Garnish with lemon.","Serve. Enjoy! 🍇"]
  },
  "Agua de Valencia": {
    ingredients: ["1 cup orange juice","1/2 cup cava (sparkling wine)","1 tbsp sugar","Ice"],
    instructions: ["Mix orange juice and sugar.","Pour over ice.","Top with cava.","Stir gently.","Serve chilled. Enjoy! 🍊"]
  },
  "Cacaolat": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","1 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in cocoa and sugar.","Simmer 2 minutes.","Pour into a cup.","Serve hot or chilled. Enjoy! 🍫"]
  },
  "Spanish Hot Chocolate": {
    ingredients: ["2 tbsp dark chocolate","1 cup milk","1 tbsp cornflour","1 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in chocolate, cornflour, and sugar.","Simmer until thick.","Pour into a cup.","Serve hot. Enjoy! 🍫"]
  },
  "Lemon Granizado": {
    ingredients: ["2 cups lemon juice","3 tbsp sugar","2 cups water","Ice"],
    instructions: ["Mix lemon juice, sugar, and water.","Freeze 4 hours, scraping.","Serve in glasses.","Enjoy! 🍋"]
  },
  "Sangria": {
    ingredients: ["2 cups red wine","1 cup orange juice","1 tbsp sugar","Chopped fruit","Ice"],
    instructions: ["Mix wine, orange juice, and sugar.","Add chopped fruit.","Chill 2 hours.","Serve over ice.","Enjoy! 🍷"]
  },
  "Tinto de Verano": {
    ingredients: ["1 cup red wine","1 cup lemon soda","Ice","Lemon slice"],
    instructions: ["Pour wine into a glass.","Top with lemon soda.","Add ice and lemon.","Serve. Enjoy! 🍷"]
  },

  /* ---------- GREECE ---------- */
  "Greek Coffee": {
    ingredients: ["2 tbsp finely ground coffee","1 cup cold water","Sugar to taste"],
    instructions: ["Mix coffee, water, and sugar in a briki.","Heat until foam rises.","Pour into a cup.","Let grounds settle.","Serve hot. Enjoy! ☕"]
  },
  "Frappé": {
    ingredients: ["2 tbsp instant coffee","2 tbsp sugar","1/4 cup water","1 cup cold milk","Ice"],
    instructions: ["Shake coffee, sugar, and water until foamy.","Pour into a glass.","Add ice and milk.","Stir.","Serve. Enjoy! 🧋"]
  },
  "Freddo Espresso": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","Ice"],
    instructions: ["Pull an espresso shot.","Shake with ice until chilled.","Strain into a glass.","Serve. Enjoy! ☕"]
  },
  "Freddo Cappuccino": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","1/2 cup cold frothed milk","Ice"],
    instructions: ["Pull an espresso shot and chill.","Froth cold milk.","Pour espresso over ice.","Top with frothed milk.","Enjoy! ☕"]
  },
  "Mountain Tea": {
    ingredients: ["1 tbsp dried Greek mountain tea","2 cups boiling water","Honey"],
    instructions: ["Place tea in a teapot.","Pour boiling water over.","Steep 7 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Soumada": {
    ingredients: ["3 tbsp almond syrup","2 cups cold water","Ice"],
    instructions: ["Mix almond syrup and water.","Add ice.","Serve chilled. Enjoy! 🌰"]
  },
  "Lemonada": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Stir until dissolved.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Mastiha Drink": {
    ingredients: ["2 tbsp mastiha syrup","2 cups cold water","Ice"],
    instructions: ["Mix syrup and water.","Add ice.","Serve chilled. Enjoy! 🌿"]
  },
  "Greek Hot Chocolate": {
    ingredients: ["2 tbsp dark chocolate","1 cup milk","1 tbsp sugar","Cinnamon"],
    instructions: ["Heat milk.","Whisk in chocolate and sugar.","Simmer until smooth.","Pour into a cup.","Sprinkle cinnamon. Enjoy! 🍫"]
  },
  "Tsipouro": {
    ingredients: ["2 oz tsipouro","Ice","Water"],
    instructions: ["Pour tsipouro into a glass.","Add ice and a splash of water.","Serve. Enjoy! 🥃"]
  },

  /* ---------- TURKEY ---------- */
  "Turkish Coffee": {
    ingredients: ["2 tbsp finely ground coffee","1 cup cold water","Sugar to taste"],
    instructions: ["Mix coffee, water, and sugar in a cezve.","Heat until foam rises.","Pour into a cup.","Let grounds settle.","Serve hot. Enjoy! ☕"]
  },
  "Turkish Tea": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","Sugar"],
    instructions: ["Place tea in a çaydanlık.","Pour boiling water over.","Steep 10 minutes.","Dilute with hot water to taste.","Serve in tulip glasses. Enjoy! 🍵"]
  },
  "Ayran": {
    ingredients: ["1 cup yogurt","1 cup cold water","1/2 tsp salt","Mint leaves"],
    instructions: ["Whisk yogurt, water, and salt.","Add mint.","Serve chilled. Enjoy! 🥛"]
  },
  "Salep": {
    ingredients: ["2 tbsp salep powder","2 cups milk","2 tbsp sugar","Cinnamon"],
    instructions: ["Heat milk.","Whisk in salep and sugar.","Simmer until thick.","Pour into cups.","Sprinkle cinnamon. Enjoy! 🥛"]
  },
  "Şalgam": {
    ingredients: ["1 cup turnip juice","Ice","Lemon slice"],
    instructions: ["Pour turnip juice into a glass.","Add ice.","Garnish with lemon.","Serve. Enjoy! 🥤"]
  },
  "Boza": {
    ingredients: ["1 cup boza","Cinnamon","Roasted chickpeas"],
    instructions: ["Pour boza into a glass.","Sprinkle cinnamon.","Serve with roasted chickpeas.","Enjoy! 🥛"]
  },
  "Sherbet": {
    ingredients: ["3 tbsp fruit sherbet","2 cups cold water","Ice"],
    instructions: ["Mix sherbet and water.","Add ice.","Serve chilled. Enjoy! 🍹"]
  },
  "Pomegranate Juice": {
    ingredients: ["2 pomegranates, juiced","Ice"],
    instructions: ["Extract pomegranate juice.","Pour over ice.","Serve chilled. Enjoy! 🍎"]
  },
  "Turkish Lemonade": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Mint leaves","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Add mint and ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Apple Tea": {
    ingredients: ["2 tbsp apple tea powder","1 cup hot water"],
    instructions: ["Place apple tea in a cup.","Pour hot water over.","Stir well.","Serve hot. Enjoy! 🍎"]
  },

  /* ---------- MEXICO ---------- */
  "Horchata (MX)": {
    ingredients: ["1 cup rice, soaked","3 cups water","2 tbsp sugar","1 cinnamon stick"],
    instructions: ["Blend rice, water, and cinnamon.","Strain through a sieve.","Add sugar.","Chill and serve. Enjoy! 🥛"]
  },
  "Agua de Jamaica": {
    ingredients: ["1 cup dried hibiscus flowers","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Boil hibiscus in water 10 minutes.","Strain and add sugar.","Cool completely.","Serve over ice.","Enjoy! 🌺"]
  },
  "Agua de Tamarindo": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Mix tamarind paste and water.","Stir in sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🌰"]
  },
  "Atole": {
    ingredients: ["2 tbsp masa harina","2 cups milk","2 tbsp sugar","Cinnamon"],
    instructions: ["Mix masa with a little milk.","Heat remaining milk.","Whisk in masa mixture and sugar.","Simmer until thick.","Sprinkle cinnamon. Enjoy! 🥛"]
  },
  "Champurrado": {
    ingredients: ["2 tbsp masa harina","2 cups milk","2 tbsp cocoa powder","2 tbsp sugar"],
    instructions: ["Mix masa with a little milk.","Heat remaining milk.","Whisk in masa, cocoa, and sugar.","Simmer until thick.","Serve hot. Enjoy! 🍫"]
  },
  "Agua de Sandía": {
    ingredients: ["2 cups watermelon, cubed","2 cups cold water","1 tbsp honey","Ice"],
    instructions: ["Blend watermelon with water.","Add honey.","Strain if desired.","Serve over ice.","Enjoy! 🍉"]
  },
  "Mexican Hot Chocolate": {
    ingredients: ["2 tbsp cocoa powder","2 cups milk","2 tbsp sugar","1/2 tsp cinnamon","Pinch of chili"],
    instructions: ["Heat milk.","Whisk in cocoa, sugar, cinnamon, and chili.","Simmer 3 minutes.","Pour into cups.","Serve hot. Enjoy! 🍫"]
  },
  "Agua de Piña": {
    ingredients: ["2 cups pineapple, cubed","3 cups water","2 tbsp sugar","Ice"],
    instructions: ["Blend pineapple with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🍍"]
  },
  "Tepache": {
    ingredients: ["1 pineapple, peeled","4 cups water","3 tbsp brown sugar","Cinnamon stick"],
    instructions: ["Boil pineapple peel and core in water 10 minutes.","Strain and add sugar and cinnamon.","Cool and ferment 2 days.","Strain and chill.","Serve. Enjoy! 🍍"]
  },
  "Agua de Guayaba": {
    ingredients: ["2 cups guava, cubed","3 cups water","2 tbsp sugar","Ice"],
    instructions: ["Blend guava with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🍈"]
  },

  /* ---------- USA ---------- */
  "Lemonade": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Stir until dissolved.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Sweet Tea": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","3 tbsp sugar","Ice"],
    instructions: ["Brew tea and stir in sugar.","Cool completely.","Serve over ice.","Enjoy! 🍵"]
  },
  "Root Beer": {
    ingredients: ["1 bottle root beer","Ice"],
    instructions: ["Pour root beer over ice.","Serve chilled.","Enjoy! 🍺"]
  },
  "Apple Cider": {
    ingredients: ["2 cups apple cider","Cinnamon stick","Ice"],
    instructions: ["Pour cider into a glass.","Add cinnamon stick and ice.","Serve. Enjoy! 🍎"]
  },
  "Milkshake": {
    ingredients: ["1 cup milk","2 scoops vanilla ice cream","2 tbsp sugar","Whipped cream"],
    instructions: ["Blend milk, ice cream, and sugar.","Pour into a glass.","Top with whipped cream.","Serve with a straw. Enjoy! 🥤"]
  },
  "Egg Cream": {
    ingredients: ["1/4 cup milk","1/4 cup chocolate syrup","1 cup seltzer"],
    instructions: ["Pour milk and syrup into a glass.","Stir well.","Top with seltzer.","Stir gently.","Serve. Enjoy! 🥛"]
  },
  "Arnold Palmer": {
    ingredients: ["1/2 cup lemonade","1/2 cup iced tea","Ice"],
    instructions: ["Mix lemonade and iced tea.","Pour over ice.","Serve chilled. Enjoy! 🍹"]
  },
  "Iced Coffee": {
    ingredients: ["2 tbsp coffee","1 cup hot water","Ice","Milk","Sugar"],
    instructions: ["Brew coffee and cool.","Fill glass with ice.","Pour coffee over.","Add milk and sugar.","Stir and enjoy! ☕"]
  },
  "Hot Chocolate (US)": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","2 tbsp sugar","Marshmallows"],
    instructions: ["Heat milk.","Whisk in cocoa and sugar.","Pour into a mug.","Top with marshmallows.","Enjoy! 🍫"]
  },
  "Cream Soda": {
    ingredients: ["1 bottle cream soda","Ice"],
    instructions: ["Pour cream soda over ice.","Serve chilled.","Enjoy! 🍺"]
  },

  /* ---------- CANADA ---------- */
  "Maple Latte": {
    ingredients: ["2 tbsp espresso coffee","1 cup milk","2 tbsp maple syrup"],
    instructions: ["Pull an espresso shot.","Steam milk with maple syrup.","Pour espresso into a cup.","Add maple milk.","Serve hot. Enjoy! 🍁"]
  },
  "Caesar": {
    ingredients: ["1 cup tomato juice","1 tbsp clam broth","1 tsp hot sauce","1 tsp Worcestershire","Ice","Celery salt"],
    instructions: ["Mix all ingredients.","Pour over ice.","Rim glass with celery salt.","Serve. Enjoy! 🍅"]
  },
  "Ice Cider": {
    ingredients: ["1 cup ice cider","Ice"],
    instructions: ["Pour ice cider over ice.","Serve chilled.","Enjoy! 🍎"]
  },
  "Birch Beer": {
    ingredients: ["1 bottle birch beer","Ice"],
    instructions: ["Pour birch beer over ice.","Serve chilled.","Enjoy! 🍺"]
  },
  "Maple Milk": {
    ingredients: ["1 cup milk","2 tbsp maple syrup","Ice"],
    instructions: ["Mix milk and maple syrup.","Add ice.","Serve chilled. Enjoy! 🍁"]
  },
  "Blueberry Juice": {
    ingredients: ["1 cup blueberries","2 cups cold water","2 tbsp honey","Ice"],
    instructions: ["Blend blueberries with water.","Strain and add honey.","Serve over ice.","Enjoy! 🫐"]
  },
  "Iced Capp": {
    ingredients: ["2 tbsp coffee","1/2 cup milk","2 tbsp sugar","1 cup ice","Whipped cream"],
    instructions: ["Blend coffee, milk, sugar, and ice.","Pour into a glass.","Top with whipped cream.","Serve. Enjoy! 🧋"]
  },
  "Labrador Tea": {
    ingredients: ["1 tbsp dried Labrador tea leaves","2 cups boiling water","Honey"],
    instructions: ["Place tea in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Saskatoon Berry Juice": {
    ingredients: ["1 cup saskatoon berries","3 cups water","2 tbsp sugar","Ice"],
    instructions: ["Blend berries with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🫐"]
  },
  "Hot Apple Cider": {
    ingredients: ["2 cups apple cider","Cinnamon stick","Cloves","Orange slice"],
    instructions: ["Heat cider with cinnamon and cloves.","Simmer 10 minutes.","Pour into mugs.","Garnish with orange slice.","Enjoy! 🍎"]
  },

  /* ---------- BRAZIL ---------- */
  "Guaraná": {
    ingredients: ["1 bottle guaraná soda","Ice"],
    instructions: ["Pour guaraná over ice.","Serve chilled.","Enjoy! 🥤"]
  },
  "Açaí Smoothie": {
    ingredients: ["1 cup açaí pulp","1 banana","1 cup milk","1 tbsp honey","Ice"],
    instructions: ["Blend açaí, banana, milk, honey, and ice.","Pour into a glass.","Serve immediately. Enjoy! 🫐"]
  },
  "Caldo de Cana": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","Ice"],
    instructions: ["Extract sugarcane juice.","Add lemon juice and ice.","Serve immediately. Enjoy! 🥤"]
  },
  "Chimarrão": {
    ingredients: ["1 tbsp erva mate","Hot water","Cuia and bombilla"],
    instructions: ["Fill cuia with erva mate.","Pour hot water over.","Insert bombilla.","Sip and refill.","Enjoy! 🧉"]
  },
  "Tereré": {
    ingredients: ["1 tbsp erva mate","Cold water","Ice","Lemon"],
    instructions: ["Fill cuia with erva mate.","Pour cold water over.","Add ice and lemon.","Sip with bombilla.","Enjoy! 🧉"]
  },
  "Vitamina de Abacate": {
    ingredients: ["1 avocado","2 cups milk","2 tbsp sugar","Ice"],
    instructions: ["Blend avocado, milk, sugar, and ice.","Pour into glasses.","Serve chilled. Enjoy! 🥑"]
  },
  "Suco de Maracujá": {
    ingredients: ["2 passion fruits","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Scoop passion fruit pulp.","Blend with water and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🍈"]
  },
  "Água de Coco": {
    ingredients: ["1 fresh coconut","Straw"],
    instructions: ["Cut open the top.","Insert a straw.","Drink fresh.","Enjoy! 🥥"]
  },
  "Brazilian Lemonade": {
    ingredients: ["3 limes, quartered","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend limes with water and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🍋"]
  },
  "Cupuaçu Juice": {
    ingredients: ["1 cup cupuaçu pulp","3 cups water","2 tbsp sugar","Ice"],
    instructions: ["Blend pulp with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🍈"]
  },

  /* ---------- ARGENTINA ---------- */
  "Yerba Mate": {
    ingredients: ["1 tbsp yerba mate","Hot water","Gourd and bombilla"],
    instructions: ["Fill gourd with yerba.","Pour hot water over.","Insert bombilla.","Sip and refill.","Enjoy! 🧉"]
  },
  "Mate Cocido": {
    ingredients: ["1 tbsp yerba mate","2 cups boiling water","Sugar"],
    instructions: ["Brew yerba mate in boiling water 5 minutes.","Strain into a cup.","Add sugar.","Serve hot. Enjoy! 🧉"]
  },
  "Submarino": {
    ingredients: ["1 cup hot milk","1 chocolate bar"],
    instructions: ["Heat milk.","Place chocolate bar in a glass.","Pour hot milk over.","Stir until melted.","Enjoy! 🍫"]
  },
  "Café Cortado": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","2 tbsp hot milk"],
    instructions: ["Pull an espresso shot.","Add hot milk.","Serve immediately. Enjoy! ☕"]
  },
  "Licuado de Banana": {
    ingredients: ["1 banana","1 cup milk","2 tbsp sugar","Ice"],
    instructions: ["Blend banana, milk, sugar, and ice.","Pour into glasses.","Serve chilled. Enjoy! 🍌"]
  },
  "Pomelo Soda": {
    ingredients: ["1 cup grapefruit juice","1 cup soda water","Ice"],
    instructions: ["Mix grapefruit juice and soda.","Pour over ice.","Serve chilled. Enjoy! 🍊"]
  },
  "Dulce de Leche Milkshake": {
    ingredients: ["1 cup milk","2 scoops vanilla ice cream","2 tbsp dulce de leche"],
    instructions: ["Blend all ingredients.","Pour into a glass.","Serve with a straw. Enjoy! 🥤"]
  },
  "Hot Chocolate (AR)": {
    ingredients: ["2 tbsp dark chocolate","1 cup milk","1 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in chocolate and sugar.","Simmer until smooth.","Pour into a cup.","Enjoy! 🍫"]
  },
  "Fresh Peach Juice": {
    ingredients: ["2 peaches, sliced","2 cups cold water","1 tbsp honey","Ice"],
    instructions: ["Blend peaches with water and honey.","Strain if desired.","Serve over ice.","Enjoy! 🍑"]
  },
  "Tereré (AR)": {
    ingredients: ["1 tbsp yerba mate","Cold water","Ice","Lemon"],
    instructions: ["Fill gourd with yerba.","Pour cold water over.","Add ice and lemon.","Sip with bombilla.","Enjoy! 🧉"]
  },

  /* ---------- PERU ---------- */
  "Chicha Morada": {
    ingredients: ["1 cup purple corn","4 cups water","1 cinnamon stick","3 cloves","3 tbsp sugar","Lemon juice"],
    instructions: ["Boil purple corn with cinnamon and cloves 20 minutes.","Strain and add sugar.","Add lemon juice.","Cool completely.","Serve over ice.","Enjoy! 🌽"]
  },
  "Emoliente": {
    ingredients: ["1 tbsp toasted barley","1 tbsp flaxseed","1 cup water","Honey","Lemon"],
    instructions: ["Boil barley and flaxseed in water 10 minutes.","Strain into a cup.","Add honey and lemon.","Serve warm. Enjoy! 🌿"]
  },
  "Maracuyá Juice": {
    ingredients: ["2 passion fruits","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Scoop passion fruit pulp.","Blend with water and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🍈"]
  },
  "Lucuma Shake": {
    ingredients: ["1 cup lucuma pulp","1 cup milk","2 tbsp sugar","Ice"],
    instructions: ["Blend lucuma, milk, sugar, and ice.","Pour into glasses.","Serve chilled. Enjoy! 🥤"]
  },
  "Inca Kola": {
    ingredients: ["1 bottle Inca Kola","Ice"],
    instructions: ["Pour Inca Kola over ice.","Serve chilled.","Enjoy! 🥤"]
  },
  "Peruvian Coffee": {
    ingredients: ["2 tbsp Peruvian coffee","1 cup hot water","Sugar"],
    instructions: ["Place coffee in a cup.","Pour hot water over.","Steep 4 minutes.","Add sugar.","Serve hot. Enjoy! ☕"]
  },
  "Aguaymanto Juice": {
    ingredients: ["1 cup aguaymanto berries","3 cups water","2 tbsp honey","Ice"],
    instructions: ["Blend berries with water.","Strain and add honey.","Serve over ice.","Enjoy! 🫐"]
  },
  "Camu Camu Juice": {
    ingredients: ["1 tbsp camu camu powder","3 cups cold water","2 tbsp honey","Ice"],
    instructions: ["Mix camu camu powder and water.","Stir in honey.","Serve over ice.","Enjoy! 🫐"]
  },
  "Quinoa Drink": {
    ingredients: ["1/4 cup quinoa, cooked","2 cups milk","2 tbsp sugar","Cinnamon"],
    instructions: ["Blend quinoa and milk.","Add sugar and cinnamon.","Strain if desired.","Serve chilled. Enjoy! 🥛"]
  },
  "Purple Corn Drink": {
    ingredients: ["1 cup purple corn","4 cups water","3 tbsp sugar","Lemon juice"],
    instructions: ["Boil purple corn in water 20 minutes.","Strain and add sugar.","Add lemon juice.","Cool and serve.","Enjoy! 🌽"]
  },

  /* ---------- COLOMBIA ---------- */
  "Colombian Coffee": {
    ingredients: ["2 tbsp Colombian coffee","1 cup hot water","Sugar"],
    instructions: ["Place coffee in a cup.","Pour hot water over.","Steep 4 minutes.","Add sugar.","Serve hot. Enjoy! ☕"]
  },
  "Aguapanela": {
    ingredients: ["1 block panela (or 3 tbsp brown sugar)","4 cups water","Lemon juice"],
    instructions: ["Boil panela in water until dissolved.","Add lemon juice.","Strain into cups.","Serve warm. Enjoy! 🍯"]
  },
  "Chocolate Santafereño": {
    ingredients: ["2 tbsp dark chocolate","1 cup milk","1 tbsp sugar","Cheese cubes"],
    instructions: ["Heat milk.","Whisk in chocolate and sugar.","Pour into a cup.","Add cheese cubes.","Enjoy! 🍫"]
  },
  "Lulada": {
    ingredients: ["2 lulo fruits, chopped","2 cups cold water","2 tbsp sugar","Ice"],
    instructions: ["Blend lulo with water and sugar.","Pour over ice.","Serve chilled. Enjoy! 🍈"]
  },
  "Champús": {
    ingredients: ["1 cup corn kernels, cooked","2 cups water","2 tbsp panela","Cinnamon","Cloves"],
    instructions: ["Boil corn with water, panela, cinnamon, and cloves 15 minutes.","Cool and serve.","Enjoy! 🌽"]
  },
  "Salpicón": {
    ingredients: ["1 cup mixed fruit, diced","2 cups soda water","2 tbsp sugar","Ice"],
    instructions: ["Place fruit in a glass.","Mix soda and sugar.","Pour over fruit.","Add ice.","Serve. Enjoy! 🍉"]
  },
  "Masato": {
    ingredients: ["1 cup rice, cooked","3 cups water","2 tbsp sugar","Cinnamon"],
    instructions: ["Blend rice with water.","Strain and add sugar and cinnamon.","Ferment 1 day (optional).","Serve chilled. Enjoy! 🥛"]
  },
  "Guarapo": {
    ingredients: ["2 cups sugarcane juice","1 lime, juiced","Ice"],
    instructions: ["Mix sugarcane juice and lime juice.","Add ice.","Serve chilled. Enjoy! 🥤"]
  },
  "Oat Drink": {
    ingredients: ["1/2 cup oats","2 cups milk","2 tbsp sugar","Cinnamon"],
    instructions: ["Blend oats and milk.","Strain and add sugar.","Add cinnamon.","Serve chilled. Enjoy! 🥛"]
  },
  "Borojó Juice": {
    ingredients: ["1 cup borojó pulp","3 cups water","2 tbsp honey","Ice"],
    instructions: ["Blend pulp with water.","Strain and add honey.","Serve over ice.","Enjoy! 🍈"]
  },

  /* ---------- MOROCCO ---------- */
  "Mint Tea": {
    ingredients: ["2 tbsp green tea","Fresh mint leaves","3 tbsp sugar","4 cups boiling water"],
    instructions: ["Place tea in a teapot.","Pour boiling water over and steep 3 minutes.","Add mint and sugar.","Steep 2 more minutes.","Pour into glasses from a height.","Enjoy! 🌿"]
  },
  "Orange Juice (MA)": {
    ingredients: ["3 oranges, juiced","Ice"],
    instructions: ["Squeeze orange juice.","Pour over ice.","Serve chilled. Enjoy! 🍊"]
  },
  "Avocado Smoothie": {
    ingredients: ["1 avocado","2 cups milk","2 tbsp sugar","Ice"],
    instructions: ["Blend avocado, milk, sugar, and ice.","Pour into glasses.","Serve chilled. Enjoy! 🥑"]
  },
  "Almond Milk": {
    ingredients: ["1 cup almonds, soaked","4 cups water","2 tbsp honey","Cinnamon"],
    instructions: ["Blend almonds and water.","Strain through a cheesecloth.","Add honey and cinnamon.","Serve chilled. Enjoy! 🌰"]
  },
  "Spiced Coffee": {
    ingredients: ["2 tbsp coffee","1 cup hot water","1/2 tsp cinnamon","1/2 tsp ginger","Sugar"],
    instructions: ["Brew coffee with spices.","Strain into a cup.","Add sugar.","Serve hot. Enjoy! ☕"]
  },
  "Lemon Verbena Tea": {
    ingredients: ["1 tbsp dried lemon verbena","2 cups boiling water","Honey"],
    instructions: ["Place verbena in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🍋"]
  },
  "Pomegranate Juice (MA)": {
    ingredients: ["2 pomegranates, juiced","Ice"],
    instructions: ["Extract pomegranate juice.","Pour over ice.","Serve chilled. Enjoy! 🍎"]
  },
  "Date Shake": {
    ingredients: ["4 dates, pitted","1 cup milk","2 tbsp honey","Ice"],
    instructions: ["Blend dates, milk, honey, and ice.","Pour into a glass.","Serve chilled. Enjoy! 🌴"]
  },
  "Moroccan Herbal Tea": {
    ingredients: ["1 tbsp mixed herbs (sage, thyme, verbena)","2 cups boiling water","Honey"],
    instructions: ["Place herbs in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Fresh Sugarcane Juice": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","Ice"],
    instructions: ["Extract sugarcane juice.","Add lemon juice.","Serve over ice.","Enjoy! 🥤"]
  },

  /* ---------- EGYPT ---------- */
  "Hibiscus Tea": {
    ingredients: ["1 cup dried hibiscus flowers","4 cups boiling water","Sugar"],
    instructions: ["Place hibiscus in a teapot.","Pour boiling water over.","Steep 10 minutes.","Strain and add sugar.","Serve warm or chilled. Enjoy! 🌺"]
  },
  "Sugarcane Juice (EG)": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","Ice"],
    instructions: ["Extract sugarcane juice.","Add lemon juice and ice.","Serve immediately. Enjoy! 🥤"]
  },
  "Sahlab": {
    ingredients: ["2 tbsp sahlab powder","2 cups milk","2 tbsp sugar","Cinnamon","Nuts"],
    instructions: ["Heat milk.","Whisk in sahlab and sugar.","Simmer until thick.","Pour into cups.","Top with cinnamon and nuts. Enjoy! 🥛"]
  },
  "Karkadeh": {
    ingredients: ["1 cup dried hibiscus flowers","4 cups boiling water","Sugar"],
    instructions: ["Steep hibiscus in boiling water 10 minutes.","Strain and add sugar.","Cool and serve over ice.","Enjoy! 🌺"]
  },
  "Tamarind Juice (EG)": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Mix tamarind paste and water.","Stir in sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🌰"]
  },
  "Qamar al-Din": {
    ingredients: ["1 cup apricot paste","4 cups water","Sugar"],
    instructions: ["Soak apricot paste in water 2 hours.","Blend until smooth.","Strain and add sugar.","Serve chilled. Enjoy! 🍑"]
  },
  "Sobya": {
    ingredients: ["1 cup milk","1 tbsp sugar","Cinnamon","Ice"],
    instructions: ["Mix milk, sugar, and cinnamon.","Serve chilled over ice.","Enjoy! 🥛"]
  },
  "Licorice Drink": {
    ingredients: ["1 tbsp licorice root","3 cups boiling water","Sugar"],
    instructions: ["Boil licorice root in water 10 minutes.","Strain and add sugar.","Serve warm or chilled.","Enjoy! 🌿"]
  },
  "Lemon Mint Juice": {
    ingredients: ["2 lemons, juiced","1/2 cup mint leaves","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend lemon juice, mint, water, and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🍋"]
  },
  "Doum Juice": {
    ingredients: ["1 cup doum fruit, soaked","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Soak doum fruit in water 4 hours.","Blend and strain.","Add sugar.","Serve over ice.","Enjoy! 🌴"]
  },

  /* ---------- LEBANON ---------- */
  "Jallab": {
    ingredients: ["3 tbsp jallab syrup","2 cups cold water","Pine nuts","Ice"],
    instructions: ["Mix jallab syrup and water.","Add ice.","Top with pine nuts.","Serve chilled. Enjoy! 🍇"]
  },
  "Lemonade (LB)": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Mint","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Add mint and ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Ayran (LB)": {
    ingredients: ["1 cup yogurt","1 cup cold water","1/2 tsp salt","Mint"],
    instructions: ["Whisk yogurt, water, and salt.","Add mint.","Serve chilled. Enjoy! 🥛"]
  },
  "Tamarind Juice (LB)": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Mix tamarind and water.","Add sugar and stir.","Strain into a pitcher.","Serve over ice.","Enjoy! 🌰"]
  },
  "Rose Water Drink": {
    ingredients: ["2 tbsp rose water","2 cups cold water","2 tbsp sugar","Ice"],
    instructions: ["Mix rose water, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🌹"]
  },
  "Licorice Drink (LB)": {
    ingredients: ["1 tbsp licorice root","3 cups boiling water","Sugar"],
    instructions: ["Boil licorice root 10 minutes.","Strain and add sugar.","Serve warm or chilled.","Enjoy! 🌿"]
  },
  "Carob Juice": {
    ingredients: ["2 tbsp carob molasses","2 cups cold water","1 tbsp honey","Ice"],
    instructions: ["Mix carob molasses, water, and honey.","Add ice.","Serve chilled. Enjoy! 🌰"]
  },
  "Orange Blossom Drink": {
    ingredients: ["2 tbsp orange blossom water","2 cups cold water","2 tbsp sugar","Ice"],
    instructions: ["Mix blossom water, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🌸"]
  },
  "Fresh Pomegranate Juice (LB)": {
    ingredients: ["2 pomegranates, juiced","Ice"],
    instructions: ["Extract pomegranate juice.","Pour over ice.","Serve chilled. Enjoy! 🍎"]
  },
  "Mint Lemonade": {
    ingredients: ["3 lemons, juiced","1/2 cup mint leaves","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend lemon juice, mint, water, and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🌿"]
  },

  /* ---------- SOUTH AFRICA ---------- */
  "Rooibos Tea": {
    ingredients: ["1 tbsp rooibos tea leaves","2 cups boiling water","Honey","Milk"],
    instructions: ["Place rooibos in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey or milk.","Serve warm. Enjoy! 🍵"]
  },
  "Amarula Cream": {
    ingredients: ["2 oz amarula liqueur","Ice"],
    instructions: ["Pour amarula over ice.","Serve chilled.","Enjoy! 🥃"]
  },
  "Mageu": {
    ingredients: ["1 cup maize meal, cooked","3 cups water","2 tbsp sugar"],
    instructions: ["Mix maize meal and water.","Add sugar and ferment 1 day.","Strain and serve chilled.","Enjoy! 🌽"]
  },
  "Rock Shandy": {
    ingredients: ["1 cup lemonade","1 cup soda water","2 dashes Angostura bitters","Ice"],
    instructions: ["Mix lemonade and soda.","Add bitters and ice.","Serve chilled. Enjoy! 🍹"]
  },
  "Honeybush Tea": {
    ingredients: ["1 tbsp honeybush tea","2 cups boiling water","Honey"],
    instructions: ["Place tea in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🍯"]
  },
  "Ginger Beer (ZA)": {
    ingredients: ["1-inch ginger, grated","2 cups water","3 tbsp sugar","1 tsp lemon juice","Ice"],
    instructions: ["Boil ginger in water 10 minutes.","Strain and add sugar and lemon.","Cool and serve over ice.","Enjoy! 🫚"]
  },
  "Rooibos Latte": {
    ingredients: ["1 rooibos tea bag","1 cup hot milk","1 tbsp honey"],
    instructions: ["Steep tea bag in hot milk 5 minutes.","Remove tea bag.","Add honey and stir.","Serve hot. Enjoy! 🍵"]
  },
  "Hibiscus Tea (ZA)": {
    ingredients: ["1 cup dried hibiscus","4 cups boiling water","Sugar"],
    instructions: ["Steep hibiscus in boiling water 10 minutes.","Strain and add sugar.","Serve warm or chilled.","Enjoy! 🌺"]
  },
  "Amasi": {
    ingredients: ["1 cup fermented milk","Ice"],
    instructions: ["Pour amasi into a glass.","Serve chilled.","Enjoy! 🥛"]
  },
  "Appletiser": {
    ingredients: ["1 bottle Appletiser","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍎"]
  },

  /* ---------- NIGERIA ---------- */
  "Zobo Drink": {
    ingredients: ["1 cup dried hibiscus","4 cups water","1-inch ginger","3 tbsp sugar","Pineapple chunks"],
    instructions: ["Boil hibiscus and ginger in water 15 minutes.","Strain and add sugar.","Add pineapple chunks.","Chill and serve.","Enjoy! 🌺"]
  },
  "Kunu": {
    ingredients: ["1 cup millet, soaked","4 cups water","2 tbsp sugar","Ginger"],
    instructions: ["Blend millet with water and ginger.","Strain through a sieve.","Add sugar and stir.","Serve chilled. Enjoy! 🌾"]
  },
  "Chapman": {
    ingredients: ["1 cup orange juice","1/2 cup lemonade","1/4 cup grenadine","Ice","Cucumber slice"],
    instructions: ["Mix orange juice, lemonade, and grenadine.","Pour over ice.","Garnish with cucumber.","Serve chilled. Enjoy! 🍹"]
  },
  "Palm Wine": {
    ingredients: ["1 cup fresh palm wine","Ice"],
    instructions: ["Pour palm wine into a glass.","Serve chilled.","Enjoy! 🥃"]
  },
  "Tiger Nut Milk": {
    ingredients: ["1 cup tiger nuts, soaked","4 cups water","2 tbsp honey","Cinnamon"],
    instructions: ["Blend tiger nuts with water.","Strain through a cheesecloth.","Add honey and cinnamon.","Serve chilled. Enjoy! 🥛"]
  },
  "Fura da Nono": {
    ingredients: ["1 cup millet balls (fura)","2 cups fermented milk (nono)","Sugar"],
    instructions: ["Crumble fura into a bowl.","Pour nono over.","Add sugar and stir.","Serve chilled. Enjoy! 🥛"]
  },
  "Ginger Drink (NG)": {
    ingredients: ["2-inch ginger, grated","4 cups water","3 tbsp sugar","Lemon juice","Ice"],
    instructions: ["Boil ginger in water 10 minutes.","Strain and add sugar and lemon.","Cool and serve over ice.","Enjoy! 🫚"]
  },
  "Tamarind Juice (NG)": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Mix tamarind and water.","Add sugar and stir.","Strain into a pitcher.","Serve over ice.","Enjoy! 🌰"]
  },
  "Coconut Water (NG)": {
    ingredients: ["1 fresh coconut","Straw"],
    instructions: ["Cut open the top.","Insert a straw.","Drink fresh.","Enjoy! 🥥"]
  },
  "Nigerian Coffee": {
    ingredients: ["2 tbsp Nigerian coffee","1 cup hot water","Sugar","Milk"],
    instructions: ["Place coffee in a cup.","Pour hot water over.","Steep 4 minutes.","Add sugar and milk.","Serve hot. Enjoy! ☕"]
  },

  /* ---------- KENYA ---------- */
  "Kenyan AA Coffee": {
    ingredients: ["2 tbsp Kenyan AA coffee","1 cup hot water","Sugar"],
    instructions: ["Place coffee in a cup.","Pour hot water over.","Steep 4 minutes.","Add sugar.","Serve hot. Enjoy! ☕"]
  },
  "Chai": {
    ingredients: ["2 tbsp black tea","1 cup water","1 cup milk","2 tbsp sugar","Cardamom"],
    instructions: ["Boil water with cardamom.","Add tea and steep 2 minutes.","Pour in milk and sugar.","Boil 3 minutes.","Strain and serve. Enjoy! ☕"]
  },
  "Dawa": {
    ingredients: ["2 oz vodka","1 tbsp honey","1/2 lime, juiced","Ice"],
    instructions: ["Mix vodka, honey, and lime.","Pour over ice.","Stir well.","Serve. Enjoy! 🍹"]
  },
  "Uji": {
    ingredients: ["1/2 cup millet flour","4 cups water","2 tbsp sugar","Lemon juice"],
    instructions: ["Mix millet flour with a little water.","Boil remaining water.","Whisk in flour mixture.","Simmer 10 minutes.","Add sugar and lemon.","Serve warm. Enjoy! 🥣"]
  },
  "Mursik": {
    ingredients: ["1 cup fermented milk","Ice"],
    instructions: ["Pour mursik into a glass.","Serve chilled.","Enjoy! 🥛"]
  },
  "Sugarcane Juice (KE)": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","Ice"],
    instructions: ["Extract sugarcane juice.","Add lemon juice and ice.","Serve immediately. Enjoy! 🥤"]
  },
  "Passion Fruit Juice": {
    ingredients: ["2 passion fruits","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Scoop passion fruit pulp.","Blend with water and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🍈"]
  },
  "Tamarind Juice (KE)": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Mix tamarind and water.","Add sugar.","Strain and serve over ice.","Enjoy! 🌰"]
  },
  "Madafu": {
    ingredients: ["1 fresh coconut","Straw"],
    instructions: ["Cut open the top.","Insert a straw.","Drink fresh.","Enjoy! 🥥"]
  },
  "Hibiscus Tea (KE)": {
    ingredients: ["1 cup dried hibiscus","4 cups boiling water","Sugar"],
    instructions: ["Steep hibiscus in boiling water 10 minutes.","Strain and add sugar.","Serve warm or chilled.","Enjoy! 🌺"]
  },

  /* ---------- ETHIOPIA ---------- */
  "Ethiopian Coffee": {
    ingredients: ["2 tbsp Ethiopian coffee","1 cup hot water","Sugar"],
    instructions: ["Roast green beans if using raw.","Grind and place in a cup.","Pour hot water over.","Steep 4 minutes.","Add sugar and serve. Enjoy! ☕"]
  },
  "Tej": {
    ingredients: ["1 cup honey","4 cups water","1 tsp yeast"],
    instructions: ["Mix honey and water.","Add yeast and ferment 2 weeks.","Strain and serve.","Enjoy! 🍯"]
  },
  "Spris": {
    ingredients: ["1 cup fresh juice (mango or avocado)","Ice"],
    instructions: ["Blend fruit into a thick juice.","Pour into a glass.","Add ice.","Serve. Enjoy! 🥤"]
  },
  "Shai": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","Sugar","Milk"],
    instructions: ["Brew tea.","Strain into cups.","Add sugar and milk.","Serve hot. Enjoy! 🍵"]
  },
  "Buna": {
    ingredients: ["2 tbsp Ethiopian coffee","1 cup hot water","Sugar"],
    instructions: ["Grind coffee beans.","Brew in a jebena.","Pour into small cups.","Add sugar.","Serve. Enjoy! ☕"]
  },
  "Berz": {
    ingredients: ["1 cup honey water","Lemon juice","Ice"],
    instructions: ["Mix honey with water.","Add lemon juice.","Serve over ice.","Enjoy! 🍯"]
  },
  "Avocado Juice (ET)": {
    ingredients: ["1 avocado","2 cups milk","2 tbsp sugar","Ice"],
    instructions: ["Blend avocado, milk, sugar, and ice.","Pour into glasses.","Serve chilled. Enjoy! 🥑"]
  },
  "Mango Juice (ET)": {
    ingredients: ["2 mangoes","3 cups water","2 tbsp sugar","Ice"],
    instructions: ["Blend mangoes with water and sugar.","Strain if desired.","Serve over ice.","Enjoy! 🥭"]
  },
  "Spiced Tea (ET)": {
    ingredients: ["2 tbsp black tea","2 cups water","1 cinnamon stick","3 cloves","Sugar"],
    instructions: ["Boil water with spices.","Add tea and steep 3 minutes.","Strain and add sugar.","Serve hot. Enjoy! 🍵"]
  },
  "Lemon Ginger Tea": {
    ingredients: ["1-inch ginger, sliced","1 lemon, juiced","2 cups water","Honey"],
    instructions: ["Boil ginger in water 5 minutes.","Add lemon juice and honey.","Strain and serve warm.","Enjoy! 🍋"]
  },

  /* ---------- GERMANY ---------- */
  "Apfelschorle": {
    ingredients: ["1 cup apple juice","1 cup sparkling water","Ice"],
    instructions: ["Mix apple juice and sparkling water.","Pour over ice.","Serve chilled. Enjoy! 🍎"]
  },
  "Spezi": {
    ingredients: ["1/2 cup cola","1/2 cup orange soda","Ice"],
    instructions: ["Mix cola and orange soda.","Pour over ice.","Serve chilled. Enjoy! 🥤"]
  },
  "Fassbrause": {
    ingredients: ["1 cup fruit juice","1 cup sparkling water","Ice"],
    instructions: ["Mix fruit juice and sparkling water.","Pour over ice.","Serve chilled. Enjoy! 🍹"]
  },
  "Malzbier": {
    ingredients: ["1 bottle malzbier","Ice"],
    instructions: ["Pour malzbier over ice.","Serve chilled.","Enjoy! 🍺"]
  },
  "German Coffee": {
    ingredients: ["2 tbsp coffee","1 cup hot water","Sugar","Milk"],
    instructions: ["Brew coffee.","Pour into a cup.","Add sugar and milk.","Serve hot. Enjoy! ☕"]
  },
  "Kinderpunsch": {
    ingredients: ["2 cups apple juice","1 cinnamon stick","3 cloves","1 tbsp honey"],
    instructions: ["Heat apple juice with cinnamon and cloves.","Simmer 10 minutes.","Add honey.","Strain and serve warm.","Enjoy! 🍎"]
  },
  "Eiskaffee": {
    ingredients: ["1 cup cold coffee","1 scoop vanilla ice cream","Whipped cream"],
    instructions: ["Pour cold coffee into a glass.","Add a scoop of ice cream.","Top with whipped cream.","Serve with a spoon. Enjoy! ☕"]
  },
  "Hot Chocolate (DE)": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","2 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in cocoa and sugar.","Pour into a cup.","Serve hot. Enjoy! 🍫"]
  },
  "Apple Juice (DE)": {
    ingredients: ["2 cups apple juice","Ice"],
    instructions: ["Pour apple juice over ice.","Serve chilled.","Enjoy! 🍎"]
  },
  "Herbal Tea (DE)": {
    ingredients: ["1 tbsp mixed herbs","2 cups boiling water","Honey"],
    instructions: ["Place herbs in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },

  /* ---------- UNITED KINGDOM ---------- */
  "English Breakfast Tea": {
    ingredients: ["1 tbsp English breakfast tea","2 cups boiling water","Milk","Sugar"],
    instructions: ["Place tea in a teapot.","Pour boiling water over.","Steep 3–5 minutes.","Strain into cups.","Add milk and sugar. Enjoy! 🍵"]
  },
  "Earl Grey": {
    ingredients: ["1 tbsp Earl Grey tea","2 cups boiling water","Lemon slice"],
    instructions: ["Place tea in a teapot.","Pour boiling water over.","Steep 3–5 minutes.","Strain into cups.","Add lemon slice. Enjoy! 🍵"]
  },
  "Lemon Barley Water": {
    ingredients: ["1/2 cup pearl barley","4 cups water","2 lemons, juiced","3 tbsp sugar"],
    instructions: ["Boil barley in water 30 minutes.","Strain and add lemon juice and sugar.","Cool and serve over ice.","Enjoy! 🍋"]
  },
  "Dandelion and Burdock": {
    ingredients: ["1 bottle dandelion and burdock soda","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🌿"]
  },
  "Ginger Beer (UK)": {
    ingredients: ["1-inch ginger, grated","2 cups water","3 tbsp sugar","1 tsp lemon juice","Ice"],
    instructions: ["Boil ginger in water 10 minutes.","Strain and add sugar and lemon.","Cool and serve over ice.","Enjoy! 🫚"]
  },
  "Hot Chocolate (UK)": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","2 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in cocoa and sugar.","Pour into a cup.","Serve hot. Enjoy! 🍫"]
  },
  "Apple Cider (UK)": {
    ingredients: ["2 cups apple cider","Cinnamon stick","Ice"],
    instructions: ["Pour cider into a glass.","Add cinnamon stick and ice.","Serve. Enjoy! 🍎"]
  },
  "Blackcurrant Cordial": {
    ingredients: ["3 tbsp blackcurrant cordial","2 cups cold water","Ice"],
    instructions: ["Mix cordial and water.","Add ice.","Serve chilled. Enjoy! 🫐"]
  },
  "Cream Soda (UK)": {
    ingredients: ["1 bottle cream soda","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍺"]
  },
  "Lemonade (UK)": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },

  /* ---------- NETHERLANDS ---------- */
  "Chocomel": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","2 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in cocoa and sugar.","Pour into a cup.","Serve hot or chilled. Enjoy! 🍫"]
  },
  "Koffie Verkeerd": {
    ingredients: ["2 tbsp coffee","1/4 cup hot water","1/2 cup hot milk"],
    instructions: ["Brew coffee.","Pour into a cup.","Add hot milk.","Serve hot. Enjoy! ☕"]
  },
  "Anijsmelk": {
    ingredients: ["1 cup milk","1/2 tsp anise extract","1 tbsp honey"],
    instructions: ["Heat milk.","Add anise extract and honey.","Stir well.","Serve warm. Enjoy! 🥛"]
  },
  "Karnemelk": {
    ingredients: ["1 cup buttermilk","Ice"],
    instructions: ["Pour buttermilk over ice.","Serve chilled.","Enjoy! 🥛"]
  },
  "Dutch Hot Chocolate": {
    ingredients: ["2 tbsp dark chocolate","1 cup milk","1 tbsp sugar","Whipped cream"],
    instructions: ["Heat milk.","Whisk in chocolate and sugar.","Pour into a cup.","Top with whipped cream.","Enjoy! 🍫"]
  },
  "Apple Juice (NL)": {
    ingredients: ["2 cups apple juice","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍎"]
  },
  "Mint Tea (NL)": {
    ingredients: ["1 tbsp fresh mint","2 cups boiling water","Honey"],
    instructions: ["Place mint in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Buttermilk (NL)": {
    ingredients: ["1 cup buttermilk","Ice"],
    instructions: ["Pour buttermilk over ice.","Serve chilled.","Enjoy! 🥛"]
  },
  "Lemonade (NL)": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },

  /* ---------- RUSSIA ---------- */
  "Kvass": {
    ingredients: ["4 cups water","2 tbsp rye bread crumbs","2 tbsp sugar","1 tsp yeast"],
    instructions: ["Toast bread crumbs.","Mix water, crumbs, and sugar.","Add yeast and ferment 1 day.","Strain and chill.","Serve. Enjoy! 🍞"]
  },
  "Mors": {
    ingredients: ["1 cup cranberries","3 cups water","3 tbsp sugar"],
    instructions: ["Boil cranberries in water 10 minutes.","Strain and add sugar.","Cool and serve.","Enjoy! 🫐"]
  },
  "Kompot": {
    ingredients: ["1 cup mixed dried fruit","4 cups water","3 tbsp sugar"],
    instructions: ["Boil dried fruit in water 15 minutes.","Add sugar.","Cool and serve.","Enjoy! 🍑"]
  },
  "Sbiten": {
    ingredients: ["2 tbsp honey","1-inch ginger","2 cups water","Cinnamon"],
    instructions: ["Boil water with ginger and cinnamon 10 minutes.","Add honey.","Strain and serve warm.","Enjoy! 🍯"]
  },
  "Ryazhenka": {
    ingredients: ["1 cup fermented baked milk","Ice"],
    instructions: ["Pour ryazhenka over ice.","Serve chilled.","Enjoy! 🥛"]
  },
  "Kefir": {
    ingredients: ["1 cup kefir","Ice"],
    instructions: ["Pour kefir over ice.","Serve chilled.","Enjoy! 🥛"]
  },
  "Kissel": {
    ingredients: ["1 cup berry juice","2 tbsp cornflour","2 tbsp sugar","2 cups water"],
    instructions: ["Heat juice and water.","Whisk in cornflour and sugar.","Simmer until thick.","Serve warm or chilled.","Enjoy! 🍓"]
  },
  "Russian Tea": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","Lemon","Sugar"],
    instructions: ["Brew tea in a samovar or teapot.","Pour into cups.","Add lemon and sugar.","Serve hot. Enjoy! 🍵"]
  },
  "Cranberry Juice": {
    ingredients: ["1 cup cranberries","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend cranberries with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🫐"]
  },

  /* ---------- AUSTRALIA ---------- */
  "Flat White": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","1/2 cup steamed milk","Foam"],
    instructions: ["Pull an espresso shot.","Steam milk with thin microfoam.","Pour espresso into a cup.","Add steamed milk.","Top with a thin layer of foam.","Enjoy! ☕"]
  },
  "Lemon and Lime Bitters": {
    ingredients: ["1 cup lemonade","1/2 cup lime cordial","2 dashes bitters","Ice"],
    instructions: ["Mix lemonade, lime cordial, and bitters.","Pour over ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Ginger Beer (AU)": {
    ingredients: ["1-inch ginger, grated","2 cups water","3 tbsp sugar","1 tsp lemon juice","Ice"],
    instructions: ["Boil ginger in water 10 minutes.","Strain and add sugar and lemon.","Cool and serve over ice.","Enjoy! 🫚"]
  },
  "Iced Coffee (AU)": {
    ingredients: ["2 tbsp coffee","1 cup hot water","Ice","Milk","Sugar"],
    instructions: ["Brew coffee and cool.","Fill glass with ice.","Pour coffee over.","Add milk and sugar.","Stir and enjoy! ☕"]
  },
  "Milo": {
    ingredients: ["3 tbsp Milo powder","1 cup hot water","2 tbsp sugar","Milk"],
    instructions: ["Mix Milo and hot water.","Stir in sugar and milk.","Serve hot or chilled.","Enjoy! 🥛"]
  },
  "Lemon Myrtle Tea": {
    ingredients: ["1 tbsp dried lemon myrtle","2 cups boiling water","Honey"],
    instructions: ["Place lemon myrtle in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Australian Lemonade": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Macadamia Milk": {
    ingredients: ["1 cup macadamia nuts, soaked","4 cups water","2 tbsp honey"],
    instructions: ["Blend macadamia nuts and water.","Strain through a cheesecloth.","Add honey and stir.","Serve chilled. Enjoy! 🌰"]
  },
  "Passion Fruit Juice (AU)": {
    ingredients: ["2 passion fruits","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Scoop passion fruit pulp.","Blend with water and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🍈"]
  },
  "Iced Chocolate": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","2 tbsp sugar","Ice","Whipped cream"],
    instructions: ["Blend cocoa, milk, sugar, and ice.","Pour into a glass.","Top with whipped cream.","Serve. Enjoy! 🍫"]
  },

  /* ---------- NEW ZEALAND ---------- */
  "Flat White (NZ)": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","1/2 cup steamed milk","Foam"],
    instructions: ["Pull an espresso shot.","Steam milk with thin microfoam.","Pour espresso into a cup.","Add steamed milk.","Top with a thin layer of foam.","Enjoy! ☕"]
  },
  "Lemon & Paeroa": {
    ingredients: ["1 bottle Lemon & Paeroa soda","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍋"]
  },
  "Feijoa Juice": {
    ingredients: ["2 feijoas, scooped","3 cups water","2 tbsp honey","Ice"],
    instructions: ["Blend feijoa with water and honey.","Strain if desired.","Serve over ice.","Enjoy! 🍈"]
  },
  "Manuka Honey Tea": {
    ingredients: ["1 tbsp manuka honey","1 cup hot water","Lemon slice"],
    instructions: ["Dissolve honey in hot water.","Add lemon slice.","Stir well.","Serve warm. Enjoy! 🍯"]
  },
  "Kawakawa Tea": {
    ingredients: ["2 kawakawa leaves","2 cups boiling water","Honey"],
    instructions: ["Place leaves in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Ginger Beer (NZ)": {
    ingredients: ["1-inch ginger, grated","2 cups water","3 tbsp sugar","1 tsp lemon juice","Ice"],
    instructions: ["Boil ginger in water 10 minutes.","Strain and add sugar and lemon.","Cool and serve over ice.","Enjoy! 🫚"]
  },
  "Hokey Pokey Milkshake": {
    ingredients: ["1 cup milk","2 scoops vanilla ice cream","2 tbsp honeycomb chunks"],
    instructions: ["Blend milk, ice cream, and honeycomb.","Pour into a glass.","Serve with a straw. Enjoy! 🥤"]
  },
  "Blackcurrant Juice": {
    ingredients: ["1 cup blackcurrants","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend blackcurrants with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🫐"]
  },
  "Kiwifruit Smoothie": {
    ingredients: ["2 kiwifruits","1 banana","1 cup milk","1 tbsp honey","Ice"],
    instructions: ["Blend kiwifruit, banana, milk, honey, and ice.","Pour into a glass.","Serve immediately. Enjoy! 🥝"]
  },
  "Lemonade (NZ)": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },

  /* ---------- SAUDI ARABIA ---------- */
  "Saudi Coffee": {
    ingredients: ["2 tbsp Saudi coffee","1 cup hot water","Cardamom","Saffron"],
    instructions: ["Brew coffee with cardamom and saffron.","Strain into a cup.","Serve hot. Enjoy! ☕"]
  },
  "Jallab (SA)": {
    ingredients: ["3 tbsp jallab syrup","2 cups cold water","Pine nuts","Ice"],
    instructions: ["Mix jallab syrup and water.","Add ice.","Top with pine nuts.","Serve chilled. Enjoy! 🍇"]
  },
  "Qamar al-Din (SA)": {
    ingredients: ["1 cup apricot paste","4 cups water","Sugar"],
    instructions: ["Soak apricot paste in water 2 hours.","Blend and strain.","Add sugar.","Serve chilled. Enjoy! 🍑"]
  },
  "Tamarind Juice (SA)": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Mix tamarind and water.","Add sugar and stir.","Strain into a pitcher.","Serve over ice.","Enjoy! 🌰"]
  },
  "Mint Tea (SA)": {
    ingredients: ["2 tbsp green tea","Fresh mint","3 tbsp sugar","4 cups boiling water"],
    instructions: ["Place tea in a teapot.","Pour boiling water over.","Add mint and sugar.","Steep 5 minutes.","Pour into glasses.","Enjoy! 🌿"]
  },
  "Sobia": {
    ingredients: ["1 cup milk","1/2 cup bread, soaked","2 tbsp sugar","Cinnamon"],
    instructions: ["Blend milk, bread, sugar, and cinnamon.","Strain through a sieve.","Chill and serve.","Enjoy! 🥛"]
  },
  "Lemon Mint Juice (SA)": {
    ingredients: ["2 lemons, juiced","1/2 cup mint","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend lemon juice, mint, water, and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🍋"]
  },
  "Arabic Tea": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","Sugar"],
    instructions: ["Brew tea.","Pour into small cups.","Add sugar.","Serve hot. Enjoy! 🍵"]
  },
  "Date Milkshake": {
    ingredients: ["4 dates, pitted","1 cup milk","2 tbsp honey","Ice"],
    instructions: ["Blend dates, milk, honey, and ice.","Pour into a glass.","Serve chilled. Enjoy! 🌴"]
  },
  "Rose Milk (SA)": {
    ingredients: ["2 cups milk","2 tbsp rose syrup","1 tbsp sugar"],
    instructions: ["Chill milk.","Mix in rose syrup and sugar.","Stir well.","Serve chilled. Enjoy! 🌹"]
  },

  /* ---------- UNITED ARAB EMIRATES ---------- */
  "Karak Chai": {
    ingredients: ["2 tbsp black tea","1 cup water","1 cup milk","2 tbsp sugar","Cardamom","Saffron"],
    instructions: ["Boil water with cardamom and saffron.","Add tea and steep 2 minutes.","Pour in milk and sugar.","Boil 3 minutes.","Strain and serve. Enjoy! 🧋"]
  },
  "Arabic Coffee": {
    ingredients: ["2 tbsp Arabic coffee","1 cup hot water","Cardamom","Saffron"],
    instructions: ["Brew coffee with cardamom and saffron.","Strain into a small cup.","Serve hot. Enjoy! ☕"]
  },
  "Jallab (UAE)": {
    ingredients: ["3 tbsp jallab syrup","2 cups cold water","Pine nuts","Ice"],
    instructions: ["Mix jallab syrup and water.","Add ice.","Top with pine nuts.","Serve chilled. Enjoy! 🍇"]
  },
  "Lemon Mint Juice (UAE)": {
    ingredients: ["2 lemons, juiced","1/2 cup mint","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend lemon juice, mint, water, and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🍋"]
  },
  "Vimto": {
    ingredients: ["3 tbsp Vimto cordial","2 cups cold water","Ice"],
    instructions: ["Mix cordial and water.","Add ice.","Serve chilled. Enjoy! 🍇"]
  },
  "Tamarind Juice (UAE)": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Mix tamarind and water.","Add sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🌰"]
  },
  "Saffron Milk": {
    ingredients: ["1 cup milk","A pinch of saffron","1 tbsp honey"],
    instructions: ["Heat milk.","Add saffron and honey.","Stir well.","Serve warm. Enjoy! 🌸"]
  },
  "Date Shake (UAE)": {
    ingredients: ["4 dates, pitted","1 cup milk","2 tbsp honey","Ice"],
    instructions: ["Blend dates, milk, honey, and ice.","Pour into a glass.","Serve chilled. Enjoy! 🌴"]
  },
  "Rose Milk (UAE)": {
    ingredients: ["2 cups milk","2 tbsp rose syrup","1 tbsp sugar"],
    instructions: ["Chill milk.","Mix in rose syrup and sugar.","Stir well.","Serve chilled. Enjoy! 🌹"]
  },
  "Laban": {
    ingredients: ["1 cup laban (buttermilk)","Ice","Mint"],
    instructions: ["Pour laban over ice.","Add mint.","Serve chilled. Enjoy! 🥛"]
  },

  /* ---------- IRAN ---------- */
  "Doogh": {
    ingredients: ["1 cup yogurt","1 cup cold water","1/2 tsp salt","Mint","Ice"],
    instructions: ["Whisk yogurt, water, and salt.","Add mint and ice.","Serve chilled. Enjoy! 🥛"]
  },
  "Persian Tea": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","Sugar","Saffron (optional)"],
    instructions: ["Brew tea in a samovar.","Pour into small glasses.","Add sugar and saffron.","Serve hot. Enjoy! 🍵"]
  },
  "Sharbat-e Sekanjabin": {
    ingredients: ["3 tbsp sekanjabin syrup","2 cups cold water","Mint","Ice"],
    instructions: ["Mix syrup and water.","Add mint and ice.","Serve chilled. Enjoy! 🌿"]
  },
  "Khakshir": {
    ingredients: ["1 tbsp khakshir seeds","2 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Soak seeds in water 10 minutes.","Add sugar.","Serve over ice.","Enjoy! 🌿"]
  },
  "Tokhme Sharbati": {
    ingredients: ["1 tbsp tokhme sharbati seeds","2 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Soak seeds in water 10 minutes.","Add sugar.","Serve over ice.","Enjoy! 🌿"]
  },
  "Gol Gav Zaban Tea": {
    ingredients: ["1 tbsp gol gav zaban flowers","2 cups boiling water","Honey"],
    instructions: ["Place flowers in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌸"]
  },
  "Sour Cherry Juice": {
    ingredients: ["1 cup sour cherries","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend cherries with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🍒"]
  },
  "Persian Saffron Drink": {
    ingredients: ["A pinch of saffron","2 cups cold water","2 tbsp honey","Ice"],
    instructions: ["Steep saffron in a little hot water.","Mix with cold water and honey.","Serve over ice.","Enjoy! 🌸"]
  },
  "Rosewater Sherbet": {
    ingredients: ["2 tbsp rosewater","2 cups cold water","2 tbsp sugar","Ice"],
    instructions: ["Mix rosewater, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🌹"]
  },
  "Carrot Juice (IR)": {
    ingredients: ["3 carrots, juiced","1 cup water","1 tbsp honey","Ice"],
    instructions: ["Extract carrot juice.","Mix with water and honey.","Serve over ice.","Enjoy! 🥕"]
  },

  /* ---------- PAKISTAN ---------- */
  "Doodh Patti": {
    ingredients: ["2 tbsp black tea","2 cups milk","3 tbsp sugar","Cardamom"],
    instructions: ["Boil milk with cardamom.","Add tea and sugar.","Boil 5 minutes.","Strain into cups.","Serve hot. Enjoy! 🥛"]
  },
  "Kashmiri Chai": {
    ingredients: ["2 tbsp Kashmiri tea leaves","2 cups water","2 cups milk","3 tbsp sugar","Pistachios","Cardamom"],
    instructions: ["Boil tea leaves in water with cardamom 10 minutes.","Add milk and sugar.","Simmer 10 minutes.","Strain into cups.","Top with pistachios. Enjoy! 🌸"]
  },
  "Lassi": {
    ingredients: ["1 cup yogurt","1 cup cold water","2 tbsp sugar","Ice"],
    instructions: ["Blend yogurt, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🥛"]
  },
  "Rooh Afza": {
    ingredients: ["3 tbsp Rooh Afza","2 cups cold water","Ice"],
    instructions: ["Mix Rooh Afza and water.","Add ice.","Serve chilled. Enjoy! 🌹"]
  },
  "Sugarcane Juice (PK)": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","Ice"],
    instructions: ["Extract sugarcane juice.","Add lemon juice and ice.","Serve immediately. Enjoy! 🥤"]
  },
  "Sattu Drink": {
    ingredients: ["2 tbsp sattu powder","2 cups cold water","1 tbsp lemon juice","1/2 tsp salt","Ice"],
    instructions: ["Mix sattu, water, lemon, and salt.","Stir well.","Add ice.","Serve chilled. Enjoy! 🌾"]
  },
  "Lemon Soda": {
    ingredients: ["1 lemon, juiced","1 cup soda water","1 tbsp sugar","Ice"],
    instructions: ["Mix lemon juice and sugar.","Pour into a glass.","Top with soda water.","Add ice.","Serve. Enjoy! 🍋"]
  },
  "Falooda (PK)": {
    ingredients: ["1 cup rose syrup","2 cups milk","1/2 cup basil seeds","1/2 cup vermicelli","Ice cream"],
    instructions: ["Soak basil seeds 15 minutes.","Cook vermicelli.","Layer syrup, seeds, and vermicelli in glasses.","Pour milk over.","Top with ice cream.","Serve with a spoon. Enjoy! 🍨"]
  },
  "Almond Milk (PK)": {
    ingredients: ["1 cup almonds, soaked","4 cups water","2 tbsp honey"],
    instructions: ["Blend almonds and water.","Strain through a cheesecloth.","Add honey.","Serve chilled. Enjoy! 🌰"]
  },
  "Tamarind Sharbat": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","1/2 tsp roasted cumin","Ice"],
    instructions: ["Mix tamarind and water.","Add sugar and cumin.","Strain into a pitcher.","Serve over ice.","Enjoy! 🌰"]
  },

  /* ---------- BANGLADESH ---------- */
  "Borhani": {
    ingredients: ["1 cup yogurt","1 cup water","1/2 tsp salt","Mint leaves","Roasted cumin"],
    instructions: ["Blend yogurt, water, and salt.","Add mint and cumin.","Serve chilled. Enjoy! 🥛"]
  },
  "Lassi (BD)": {
    ingredients: ["1 cup yogurt","1 cup cold water","2 tbsp sugar","Ice"],
    instructions: ["Blend yogurt, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🥛"]
  },
  "Seven-Layer Tea": {
    ingredients: ["2 tbsp black tea","2 cups milk","3 tbsp sugar","Cardamom"],
    instructions: ["Boil milk with cardamom.","Add tea and sugar.","Boil 5 minutes.","Strain and serve in layers.","Enjoy! 🧋"]
  },
  "Sugarcane Juice (BD)": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","Ice"],
    instructions: ["Extract sugarcane juice.","Add lemon juice and ice.","Serve immediately. Enjoy! 🥤"]
  },
  "Aam Panna (BD)": {
    ingredients: ["1 raw mango, boiled","3 tbsp sugar","1/2 tsp cumin","2 cups water","Mint"],
    instructions: ["Extract mango pulp.","Blend with sugar, cumin, and water.","Strain into a pitcher.","Add mint.","Serve chilled. Enjoy! 🥭"]
  },
  "Coconut Water (BD)": {
    ingredients: ["1 fresh coconut","Straw"],
    instructions: ["Cut open the top.","Insert a straw.","Drink fresh.","Enjoy! 🥥"]
  },
  "Lemon Sherbet": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Milk Tea (BD)": {
    ingredients: ["2 tbsp black tea","2 cups milk","3 tbsp sugar","Cardamom"],
    instructions: ["Boil milk with cardamom.","Add tea and sugar.","Boil 5 minutes.","Strain and serve. Enjoy! 🥛"]
  },
  "Tamarind Drink": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Mix tamarind and water.","Add sugar.","Strain and serve over ice.","Enjoy! 🌰"]
  },
  "Green Mango Juice": {
    ingredients: ["1 green mango, boiled","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Extract mango pulp.","Blend with water and sugar.","Strain into a pitcher.","Serve over ice.","Enjoy! 🥭"]
  },

  /* ---------- NEPAL ---------- */
  "Chiya": {
    ingredients: ["2 tbsp black tea","2 cups milk","3 tbsp sugar","Cardamom"],
    instructions: ["Boil milk with cardamom.","Add tea and sugar.","Boil 5 minutes.","Strain into cups.","Serve hot. Enjoy! ☕"]
  },
  "Butter Tea": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","1 tbsp butter","1/2 tsp salt","1/4 cup milk"],
    instructions: ["Brew tea and strain.","Blend with butter, salt, and milk.","Pour into cups.","Serve hot. Enjoy! 🧈"]
  },
  "Lassi (NP)": {
    ingredients: ["1 cup yogurt","1 cup cold water","2 tbsp sugar","Ice"],
    instructions: ["Blend yogurt, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🥛"]
  },
  "Mohi": {
    ingredients: ["1 cup buttermilk","1/2 tsp salt","Mint","Ice"],
    instructions: ["Mix buttermilk, salt, and mint.","Serve over ice.","Enjoy! 🥛"]
  },
  "Tongba": {
    ingredients: ["1 cup millet beer","Hot water","Straw"],
    instructions: ["Pour millet beer into a wooden mug.","Add hot water.","Insert a straw.","Sip.","Enjoy! 🍺"]
  },
  "Chhaang": {
    ingredients: ["1 cup millet beer","Ice"],
    instructions: ["Pour chhaang into a glass.","Serve chilled.","Enjoy! 🍺"]
  },
  "Lemon Tea (NP)": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","1 lemon, juiced","Sugar"],
    instructions: ["Brew tea.","Add lemon juice and sugar.","Strain into cups.","Serve hot. Enjoy! 🍋"]
  },
  "Mango Lassi (NP)": {
    ingredients: ["1 cup yogurt","1 cup mango pulp","1/4 cup milk","2 tbsp sugar","Ice"],
    instructions: ["Blend yogurt, mango, milk, and sugar.","Add ice.","Serve chilled. Enjoy! 🥭"]
  },
  "Sugarcane Juice (NP)": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","Ice"],
    instructions: ["Extract sugarcane juice.","Add lemon juice and ice.","Serve immediately. Enjoy! 🥤"]
  },
  "Herbal Tea (NP)": {
    ingredients: ["1 tbsp mixed herbs","2 cups boiling water","Honey"],
    instructions: ["Place herbs in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },

  /* ---------- MYANMAR ---------- */
  "Burmese Milk Tea": {
    ingredients: ["2 tbsp black tea","1 cup water","1 cup milk","3 tbsp condensed milk"],
    instructions: ["Brew tea in water.","Add milk and condensed milk.","Stir well.","Serve hot. Enjoy! 🧋"]
  },
  "Green Tea (MM)": {
    ingredients: ["1 tbsp green tea","2 cups hot water (80°C)"],
    instructions: ["Place tea in a teapot.","Pour hot water over.","Steep 2 minutes.","Strain into cups.","Serve hot. Enjoy! 🍵"]
  },
  "Sugarcane Juice (MM)": {
    ingredients: ["2 cups sugarcane juice","1 tsp lemon juice","Ice"],
    instructions: ["Extract sugarcane juice.","Add lemon juice and ice.","Serve immediately. Enjoy! 🥤"]
  },
  "Coconut Water (MM)": {
    ingredients: ["1 fresh coconut","Straw"],
    instructions: ["Cut open the top.","Insert a straw.","Drink fresh.","Enjoy! 🥥"]
  },
  "Lime Juice (MM)": {
    ingredients: ["3 limes, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lime juice, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Tamarind Juice (MM)": {
    ingredients: ["1/2 cup tamarind paste","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Mix tamarind and water.","Add sugar.","Strain and serve over ice.","Enjoy! 🌰"]
  },
  "Sweet Corn Drink": {
    ingredients: ["1 cup sweet corn kernels","3 cups water","2 tbsp sugar","Ice"],
    instructions: ["Blend corn with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🌽"]
  },
  "Myanmar Coffee": {
    ingredients: ["2 tbsp coffee","1 cup hot water","Sugar","Milk"],
    instructions: ["Brew coffee.","Pour into a cup.","Add sugar and milk.","Serve hot. Enjoy! ☕"]
  },
  "Roselle Juice (MM)": {
    ingredients: ["1 cup dried roselle","4 cups water","3 tbsp sugar","Ice"],
    instructions: ["Boil roselle in water 15 minutes.","Strain and add sugar.","Cool and serve over ice.","Enjoy! 🌺"]
  },
  "Lemon Tea (MM)": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","1 lemon, juiced","Sugar"],
    instructions: ["Brew tea.","Add lemon juice and sugar.","Strain into cups.","Serve hot. Enjoy! 🍋"]
  },

  /* ---------- POLAND ---------- */
  "Kompot (PL)": {
    ingredients: ["1 cup mixed dried fruit","4 cups water","3 tbsp sugar"],
    instructions: ["Boil dried fruit in water 15 minutes.","Add sugar.","Cool and serve.","Enjoy! 🍑"]
  },
  "Polish Tea": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","Lemon","Sugar"],
    instructions: ["Brew tea in a glass.","Add lemon and sugar.","Serve hot. Enjoy! 🍵"]
  },
  "Hot Chocolate (PL)": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","2 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in cocoa and sugar.","Pour into a cup.","Serve hot. Enjoy! 🍫"]
  },
  "Apple Juice (PL)": {
    ingredients: ["2 cups apple juice","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍎"]
  },
  "Blackcurrant Juice (PL)": {
    ingredients: ["1 cup blackcurrants","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend blackcurrants with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🫐"]
  },
  "Mint Tea (PL)": {
    ingredients: ["1 tbsp fresh mint","2 cups boiling water","Honey"],
    instructions: ["Place mint in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Kefir (PL)": {
    ingredients: ["1 cup kefir","Ice"],
    instructions: ["Pour kefir over ice.","Serve chilled.","Enjoy! 🥛"]
  },
  "Buttermilk (PL)": {
    ingredients: ["1 cup buttermilk","Ice"],
    instructions: ["Pour buttermilk over ice.","Serve chilled.","Enjoy! 🥛"]
  },
  "Herbal Tea (PL)": {
    ingredients: ["1 tbsp mixed herbs","2 cups boiling water","Honey"],
    instructions: ["Place herbs in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Fruit Kissel": {
    ingredients: ["1 cup berry juice","2 tbsp cornflour","2 tbsp sugar","2 cups water"],
    instructions: ["Heat juice and water.","Whisk in cornflour and sugar.","Simmer until thick.","Serve warm or chilled.","Enjoy! 🍓"]
  },

  /* ---------- PORTUGAL ---------- */
  "Galão": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","1/2 cup hot milk"],
    instructions: ["Pull an espresso shot.","Pour into a tall glass.","Add hot milk.","Serve hot. Enjoy! ☕"]
  },
  "Bica": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water"],
    instructions: ["Pull an espresso shot.","Serve in a small cup.","Enjoy! ☕"]
  },
  "Mazagran": {
    ingredients: ["2 tbsp espresso coffee","1/4 cup hot water","1 cup cold water","Lemon juice","Sugar","Ice"],
    instructions: ["Pull an espresso shot.","Mix with cold water, lemon, and sugar.","Pour over ice.","Serve. Enjoy! ☕"]
  },
  "Portuguese Lemonade": {
    ingredients: ["3 lemons, juiced","3 cups cold water","3 tbsp sugar","Ice"],
    instructions: ["Mix lemon juice, water, and sugar.","Add ice.","Serve chilled. Enjoy! 🍋"]
  },
  "Orange Juice (PT)": {
    ingredients: ["3 oranges, juiced","Ice"],
    instructions: ["Squeeze orange juice.","Pour over ice.","Serve chilled. Enjoy! 🍊"]
  },
  "Hot Chocolate (PT)": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","2 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in cocoa and sugar.","Pour into a cup.","Serve hot. Enjoy! 🍫"]
  },
  "Chá de Camomila": {
    ingredients: ["1 tbsp dried chamomile","2 cups boiling water","Honey"],
    instructions: ["Place chamomile in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌼"]
  },
  "Apple Juice (PT)": {
    ingredients: ["2 cups apple juice","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍎"]
  },
  "Sumol": {
    ingredients: ["1 bottle Sumol soda","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍊"]
  },
  "Iced Coffee (PT)": {
    ingredients: ["2 tbsp coffee","1 cup hot water","Ice","Milk","Sugar"],
    instructions: ["Brew coffee and cool.","Fill glass with ice.","Pour coffee over.","Add milk and sugar.","Stir and enjoy! ☕"]
  },

  /* ---------- SWEDEN ---------- */
  "Swedish Coffee": {
    ingredients: ["2 tbsp coffee","1 cup hot water","Sugar"],
    instructions: ["Brew coffee.","Pour into a cup.","Add sugar.","Serve hot. Enjoy! ☕"]
  },
  "Lingonberry Juice": {
    ingredients: ["1 cup lingonberries","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend lingonberries with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🫐"]
  },
  "Elderflower Cordial": {
    ingredients: ["3 tbsp elderflower cordial","2 cups cold water","Ice"],
    instructions: ["Mix cordial and water.","Add ice.","Serve chilled. Enjoy! 🌸"]
  },
  "Julmust": {
    ingredients: ["1 bottle julmust","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍺"]
  },
  "Saft": {
    ingredients: ["3 tbsp saft (fruit cordial)","2 cups cold water","Ice"],
    instructions: ["Mix saft and water.","Add ice.","Serve chilled. Enjoy! 🍹"]
  },
  "Swedish Hot Chocolate": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","2 tbsp sugar","Whipped cream"],
    instructions: ["Heat milk.","Whisk in cocoa and sugar.","Pour into a cup.","Top with whipped cream.","Enjoy! 🍫"]
  },
  "Blueberry Soup": {
    ingredients: ["1 cup blueberries","3 cups water","3 tbsp sugar","1 tbsp cornflour"],
    instructions: ["Boil blueberries in water 10 minutes.","Add sugar and cornflour.","Simmer until thick.","Serve warm or chilled.","Enjoy! 🫐"]
  },
  "Rosehip Soup": {
    ingredients: ["1 cup rosehips, dried","4 cups water","3 tbsp sugar","1 tbsp cornflour"],
    instructions: ["Boil rosehips in water 20 minutes.","Strain and add sugar and cornflour.","Simmer until thick.","Serve warm. Enjoy! 🌹"]
  },
  "Apple Juice (SE)": {
    ingredients: ["2 cups apple juice","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍎"]
  },
  "Herbal Tea (SE)": {
    ingredients: ["1 tbsp mixed herbs","2 cups boiling water","Honey"],
    instructions: ["Place herbs in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },

  /* ---------- NORWAY ---------- */
  "Norwegian Coffee": {
    ingredients: ["2 tbsp coffee","1 cup hot water","Sugar"],
    instructions: ["Brew coffee.","Pour into a cup.","Add sugar.","Serve hot. Enjoy! ☕"]
  },
  "Solbærtoddy": {
    ingredients: ["3 tbsp blackcurrant cordial","2 cups hot water","Cinnamon"],
    instructions: ["Mix cordial and hot water.","Add cinnamon.","Stir well.","Serve warm. Enjoy! 🫐"]
  },
  "Apple Juice (NO)": {
    ingredients: ["2 cups apple juice","Ice"],
    instructions: ["Pour over ice.","Serve chilled.","Enjoy! 🍎"]
  },
  "Cloudberry Juice": {
    ingredients: ["1 cup cloudberries","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend cloudberries with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🍈"]
  },
  "Blackcurrant Juice (NO)": {
    ingredients: ["1 cup blackcurrants","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend blackcurrants with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🫐"]
  },
  "Herbal Tea (NO)": {
    ingredients: ["1 tbsp mixed herbs","2 cups boiling water","Honey"],
    instructions: ["Place herbs in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Hot Chocolate (NO)": {
    ingredients: ["2 tbsp cocoa powder","1 cup milk","2 tbsp sugar"],
    instructions: ["Heat milk.","Whisk in cocoa and sugar.","Pour into a cup.","Serve hot. Enjoy! 🍫"]
  },
  "Berry Smoothie": {
    ingredients: ["1 cup mixed berries","1 cup milk","2 tbsp honey","Ice"],
    instructions: ["Blend berries, milk, honey, and ice.","Pour into a glass.","Serve immediately. Enjoy! 🫐"]
  },
  "Rhubarb Juice": {
    ingredients: ["2 cups rhubarb, chopped","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Boil rhubarb in water 15 minutes.","Strain and add sugar.","Serve over ice.","Enjoy! 🌿"]
  },
  "Elderflower Cordial (NO)": {
    ingredients: ["3 tbsp elderflower cordial","2 cups cold water","Ice"],
    instructions: ["Mix cordial and water.","Add ice.","Serve chilled. Enjoy! 🌸"]
  },

  /* ---------- MONGOLIA ---------- */
  "Suutei Tsai": {
    ingredients: ["2 tbsp green tea","2 cups milk","1/2 tsp salt","1 tbsp butter"],
    instructions: ["Brew tea in a little water.","Add milk, salt, and butter.","Simmer 5 minutes.","Strain into cups.","Serve hot. Enjoy! 🍵"]
  },
  "Airag": {
    ingredients: ["1 cup fermented mare's milk","Ice"],
    instructions: ["Pour airag into a glass.","Serve chilled.","Enjoy! 🥛"]
  },
  "Tarag": {
    ingredients: ["1 cup fermented yak milk","Ice"],
    instructions: ["Pour tarag into a glass.","Serve chilled.","Enjoy! 🥛"]
  },
  "Mongolian Milk Tea": {
    ingredients: ["2 tbsp black tea","2 cups milk","1/2 tsp salt","1 tbsp butter"],
    instructions: ["Brew tea in a little water.","Add milk, salt, and butter.","Simmer 5 minutes.","Strain into cups.","Serve hot. Enjoy! 🍵"]
  },
  "Sea Buckthorn Juice": {
    ingredients: ["1 cup sea buckthorn berries","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend berries with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🍊"]
  },
  "Fermented Milk Drink": {
    ingredients: ["1 cup fermented milk","Ice"],
    instructions: ["Pour fermented milk over ice.","Serve chilled.","Enjoy! 🥛"]
  },
  "Herbal Tea (MN)": {
    ingredients: ["1 tbsp mixed herbs","2 cups boiling water","Honey"],
    instructions: ["Place herbs in a teapot.","Pour boiling water over.","Steep 5 minutes.","Strain and add honey.","Serve warm. Enjoy! 🌿"]
  },
  "Black Tea (MN)": {
    ingredients: ["2 tbsp black tea","2 cups boiling water","Milk","Salt"],
    instructions: ["Brew tea.","Add milk and a pinch of salt.","Strain into cups.","Serve hot. Enjoy! 🍵"]
  },
  "Milk-Based Tea": {
    ingredients: ["2 tbsp black tea","2 cups milk","1/2 tsp salt"],
    instructions: ["Brew tea in a little water.","Add milk and salt.","Simmer 5 minutes.","Strain into cups.","Serve hot. Enjoy! 🍵"]
  },
  "Berry Juice (MN)": {
    ingredients: ["1 cup mixed berries","3 cups water","3 tbsp sugar","Ice"],
    instructions: ["Blend berries with water.","Strain and add sugar.","Serve over ice.","Enjoy! 🫐"]
  }
};



/* =================== RESTAURANT DATA =================== */
const RESTAURANT_POPULAR = {
   "The Curry Leaf": ["Kottu Roti", "Ceylon Tea", "Rice & Curry", "String Hoppers"],
};

/* =================== RAW DATA =================== */
const RAW_DATA = {
  "Sri Lanka": { flag:"🇱🇰", foods:["Kottu Roti","Rice & Curry","Hoppers","String Hoppers","Lamprais","Pol Roti","Kiribath","Pittu","Watalappam","Fish Ambul Thiyal","Jaffna Crab Curry","Isso Wade","Kukul Mas Curry","Parippu","Lunu Miris","Milk Rice","Manioc Curry","Achcharu","Kool","Godamba Roti"], drinks:["Ceylon Tea","King Coconut Water","Faluda","Wood Apple Juice","Belimal","Ranawara Tea","Ginger Tea","Lime Juice","Iramusu Drink","Soursop Juice"] },
  "India": { flag:"🇮🇳", foods:["Butter Chicken","Biryani","Masala Dosa","Chole Bhature","Palak Paneer","Rogan Josh","Tandoori Chicken","Pav Bhaji","Pani Puri","Samosa","Idli","Vada","Dal Makhani","Aloo Paratha","Vindaloo","Malai Kofta","Dhokla","Vada Pav","Hyderabadi Biryani","Gulab Jamun"], drinks:["Masala Chai","Mango Lassi","Nimbu Pani","Thandai","Jaljeera","Aam Panna","Badam Milk","Filter Coffee","Sugarcane Juice","Rose Milk","Kokum Sharbat","Sol Kadhi"] },
  "Thailand": { flag:"🇹🇭", foods:["Pad Thai","Tom Yum","Massaman Curry","Green Curry","Red Curry","Pad See Ew","Som Tam","Khao Pad","Pad Kra Pao","Mango Sticky Rice","Thai Fish Cakes","Boat Noodles","Khao Soi","Thai Basil Chicken","Panang Curry"], drinks:["Thai Iced Tea","Thai Iced Coffee","Coconut Water","Butterfly Pea Tea","Lemongrass Tea","Thai Milk Tea","Pandan Drink","Chrysanthemum Tea","Roselle Juice","Nam Manao"] },
  "Japan": { flag:"🇯🇵", foods:["Sushi","Ramen","Tempura","Takoyaki","Okonomiyaki","Udon","Soba","Onigiri","Tonkatsu","Yakitori","Gyoza","Sukiyaki","Shabu-Shabu","Japanese Curry","Unagi Don","Miso Soup","Karaage","Tamagoyaki","Mochi","Taiyaki"], drinks:["Matcha","Sencha","Genmaicha","Hojicha","Ramune","Mugicha","Amazake","Calpis","Yuzu Tea","Sakura Tea","Melon Soda","Umeshu"] },
  "China": { flag:"🇨🇳", foods:["Peking Duck","Dim Sum","Kung Pao Chicken","Mapo Tofu","Chow Mein","Fried Rice","Hot Pot","Xiaolongbao","Char Siu","Sweet and Sour Pork","Dan Dan Noodles","Wonton Soup","Spring Rolls","Jianbing","Scallion Pancakes","Twice-Cooked Pork","Congee","Biang Biang Noodles","Steamed Fish","Mooncakes"], drinks:["Jasmine Tea","Oolong Tea","Pu-erh Tea","Bubble Tea","Chrysanthemum Tea","Soy Milk","Plum Juice","Wong Lo Kat Herbal Tea","Winter Melon Tea","Osmanthus Tea"] },
  "South Korea": { flag:"🇰🇷", foods:["Bibimbap","Korean BBQ","Tteokbokki","Kimchi Jjigae","Bulgogi","Japchae","Kimchi Fried Rice","Samgyeopsal","Kimbap","Sundubu Jjigae","Korean Fried Chicken","Jajangmyeon","Naengmyeon","Mandu","Galbi","Samgyetang","Hotteok","Bingsu","Gochujang Chicken","Kimchi Pancakes"], drinks:["Sikhye","Sujeonggwa","Citron Tea","Barley Tea","Corn Tea","Omija Tea","Banana Milk","Misugaru","Korean Pear Juice"] },
  "Vietnam": { flag:"🇻🇳", foods:["Pho","Banh Mi","Goi Cuon","Bun Cha","Bun Bo Hue","Cao Lau","Banh Xeo","Com Tam","Bun Thit Nuong","Cha Ca","Bo Kho","Banh Cuon","Hu Tieu","Vietnamese Spring Rolls","Che Ba Mau"], drinks:["Vietnamese Coffee","Egg Coffee","Coconut Coffee","Salt Coffee","Sugarcane Juice","Fresh Coconut Water","Artichoke Tea","Kumquat Tea","Vietnamese Iced Tea","Pennywort Juice"] },
  "Indonesia": { flag:"🇮🇩", foods:["Nasi Goreng","Satay","Rendang","Gado-Gado","Soto Ayam","Bakso","Nasi Padang","Gudeg","Ayam Penyet","Pempek","Rawon","Nasi Uduk","Mie Goreng","Bebek Betutu","Martabak","Opor Ayam","Pecel Lele","Sambal Goreng","Sate Padang","Serabi"], drinks:["Es Cendol","Es Teler","Jamu","Kopi Luwak","Kopi Tubruk","Wedang Jahe","Bajigur","Bandrek","Es Doger","Teh Botol"] },
  "Malaysia": { flag:"🇲🇾", foods:["Nasi Lemak","Laksa","Char Kway Teow","Roti Canai","Hainanese Chicken Rice","Mee Goreng Mamak","Nasi Kerabu","Rendang","Satay","Hokkien Mee","Bak Kut Teh","Curry Laksa","Assam Laksa","Nasi Kandar","Rojak","Apam Balik","Cendol","Kuih Lapis"], drinks:["Teh Tarik","Milo Dinosaur","Kopi O","Bandung","Air Mata Kucing","Sirap Limau","White Coffee","Barley Water","Coconut Shake","Nutmeg Juice"] },
  "Singapore": { flag:"🇸🇬", foods:["Hainanese Chicken Rice","Chilli Crab","Laksa","Hokkien Mee","Bak Kut Teh","Char Kway Teow","Kaya Toast","Satay","Fish Head Curry","Nasi Lemak","Carrot Cake","Oyster Omelette","Wanton Mee","Roti Prata","Popiah"], drinks:["Kopi","Teh","Milo Dinosaur","Bandung","Sugarcane Juice","Barley Water","Lime Juice","Soy Milk","Chrysanthemum Tea","Coconut Water"] },
  "Philippines": { flag:"🇵🇭", foods:["Adobo","Sinigang","Lechon","Kare-Kare","Pancit","Lumpia","Sisig","Chicken Inasal","Halo-Halo","Arroz Caldo","Bicol Express","Tapsilog","Laing","Dinuguan","Turon","Bulalo","Pinakbet","Longganisa","Bibingka","Puto"], drinks:["Calamansi Juice","Sago't Gulaman","Salabat","Taho","Buko Juice","Kapeng Barako","Tsokolate","Melon Juice","Pandan Drink","Guyabano Juice"] },
  "Italy": { flag:"🇮🇹", foods:["Pizza Margherita","Pasta Carbonara","Lasagna","Risotto","Ravioli","Gnocchi","Fettuccine Alfredo","Spaghetti Bolognese","Osso Buco","Arancini","Bruschetta","Caprese Salad","Parmigiana","Tortellini","Pesto Pasta","Focaccia","Polenta","Tiramisu","Cannoli"], drinks:["Espresso","Cappuccino","Macchiato","Caffè Latte","Affogato","Limoncello","Chinotto","Italian Hot Chocolate","Granita","Orzata"] },
  "France": { flag:"🇫🇷", foods:["Croissant","Coq au Vin","Ratatouille","Bouillabaisse","Beef Bourguignon","Quiche Lorraine","French Onion Soup","Duck Confit","Escargots","Cassoulet","Croque Monsieur","Nicoise Salad","Soufflé","Crêpes","Galette","Tarte Tatin","Macarons","Éclair","Crème Brûlée","Pain au Chocolat"], drinks:["Café au Lait","Café Crème","Citron Pressé","Orangina","Hot Chocolate","Sirop à l'Eau","French Lemonade","Diabolo Menthe","Café Liégeois","French Apple Cider"] },
  "Spain": { flag:"🇪🇸", foods:["Paella","Tapas","Gazpacho","Tortilla Española","Patatas Bravas","Jamón Ibérico","Churros","Croquetas","Gambas al Ajillo","Pulpo a la Gallega","Pan con Tomate","Fabada Asturiana","Pisto","Albondigas","Empanadas Gallegas","Crema Catalana"], drinks:["Horchata","Café con Leche","Granizado","Mosto","Agua de Valencia","Cacaolat","Spanish Hot Chocolate","Lemon Granizado","Sangria","Tinto de Verano"] },
  "Greece": { flag:"🇬🇷", foods:["Moussaka","Souvlaki","Greek Salad","Spanakopita","Dolmades","Gyros","Tzatziki","Pastitsio","Gemista","Fasolada","Kleftiko","Saganaki","Tiropita","Loukoumades","Baklava","Koulouri"], drinks:["Greek Coffee","Frappé","Freddo Espresso","Freddo Cappuccino","Mountain Tea","Soumada","Lemonada","Mastiha Drink","Greek Hot Chocolate","Tsipouro"] },
  "Turkey": { flag:"🇹🇷", foods:["Kebab","Baklava","Menemen","Lahmacun","Pide","İskender Kebab","Manti","Köfte","Börek","Dolma","Gözleme","Mercimek Çorbası","Imam Bayildi","Künefe","Simit","Turkish Delight","Su Böreği","Adana Kebab"], drinks:["Turkish Coffee","Turkish Tea","Ayran","Salep","Şalgam","Boza","Sherbet","Pomegranate Juice","Turkish Lemonade","Apple Tea"] },
  "Mexico": { flag:"🇲🇽", foods:["Tacos al Pastor","Enchiladas","Chiles en Nogada","Quesadillas","Burritos","Tamales","Pozole","Mole Poblano","Chilaquiles","Tostadas","Elote","Carnitas","Cochinita Pibil","Birria","Sopes","Flautas","Menudo","Guacamole","Churros","Tres Leches Cake"], drinks:["Horchata","Agua de Jamaica","Agua de Tamarindo","Atole","Champurrado","Agua de Sandía","Mexican Hot Chocolate","Agua de Piña","Tepache","Agua de Guayaba"] },
  "USA": { flag:"🇺🇸", foods:["Cheeseburger","BBQ Ribs","Mac & Cheese","Fried Chicken","Hot Dogs","Buffalo Wings","Clam Chowder","Philly Cheesesteak","Cornbread","Chicken and Waffles","Gumbo","Jambalaya","Pulled Pork Sandwich","Meatloaf","New York Pizza","Apple Pie","Pancakes","Corn Dogs","Lobster Roll","Key Lime Pie"], drinks:["Lemonade","Sweet Tea","Root Beer","Apple Cider","Milkshake","Egg Cream","Arnold Palmer","Iced Coffee","Hot Chocolate","Cream Soda"] },
  "Canada": { flag:"🇨🇦", foods:["Poutine","Butter Tarts","Montreal Bagel","Tourtière","Peameal Bacon Sandwich","Nanaimo Bars","Bannock","Split Pea Soup","Montreal Smoked Meat","BeaverTails","Halifax Donair","Saskatoon Berry Pie"], drinks:["Maple Latte","Caesar","Ice Cider","Birch Beer","Maple Milk","Blueberry Juice","Iced Capp","Labrador Tea","Saskatoon Berry Juice","Hot Apple Cider"] },
  "Brazil": { flag:"🇧🇷", foods:["Feijoada","Pão de Queijo","Moqueca","Coxinha","Brigadeiro","Acarajé","Churrasco","Farofa","Vatapá","Baião de Dois","Pastel","Escondidinho","Bobó de Camarão","Canjica","Pudim"], drinks:["Guaraná","Açaí Smoothie","Caldo de Cana","Chimarrão","Tereré","Vitamina de Abacate","Suco de Maracujá","Água de Coco","Brazilian Lemonade","Cupuaçu Juice"] },
  "Argentina": { flag:"🇦🇷", foods:["Asado","Empanadas","Milanesa","Choripán","Provoleta","Locro","Matambre","Humita","Fugazzeta","Alfajores","Dulce de Leche Pancakes","Carbonada"], drinks:["Yerba Mate","Mate Cocido","Submarino","Café Cortado","Licuado de Banana","Pomelo Soda","Dulce de Leche Milkshake","Hot Chocolate","Fresh Peach Juice","Tereré"] },
  "Peru": { flag:"🇵🇪", foods:["Ceviche","Lomo Saltado","Aji de Gallina","Anticuchos","Causa Limeña","Papa a la Huancaína","Rocoto Relleno","Arroz Chaufa","Pollo a la Brasa","Seco de Cordero","Tiradito","Suspiro a la Limeña"], drinks:["Chicha Morada","Emoliente","Maracuyá Juice","Lucuma Shake","Inca Kola","Peruvian Coffee","Aguaymanto Juice","Camu Camu Juice","Quinoa Drink","Purple Corn Drink"] },
  "Colombia": { flag:"🇨🇴", foods:["Arepas","Bandeja Paisa","Ajiaco","Sancocho","Empanadas Colombianas","Patacones","Lechona","Changua","Tamales Tolimenses","Pandebono","Buñuelos","Aborrajados"], drinks:["Colombian Coffee","Aguapanela","Chocolate Santafereño","Lulada","Champús","Salpicón","Masato","Guarapo","Oat Drink","Borojó Juice"] },
  "Morocco": { flag:"🇲🇦", foods:["Tagine","Couscous","Pastilla","Harira","Rfissa","Mechoui","Zaalouk","Briouats","Moroccan Chicken with Preserved Lemons","Seffa","Chebakia","Msemen"], drinks:["Mint Tea","Orange Juice","Avocado Smoothie","Almond Milk","Spiced Coffee","Lemon Verbena Tea","Pomegranate Juice","Date Shake","Moroccan Herbal Tea","Fresh Sugarcane Juice"] },
  "Egypt": { flag:"🇪🇬", foods:["Koshari","Falafel","Fattah","Ful Medames","Molokhia","Hawawshi","Mahshi","Feteer Meshaltet","Macarona Bechamel","Roz Bel Laban","Basbousa","Om Ali"], drinks:["Hibiscus Tea","Sugarcane Juice","Sahlab","Karkadeh","Tamarind Juice","Qamar al-Din","Sobya","Licorice Drink","Lemon Mint Juice","Doum Juice"] },
  "Lebanon": { flag:"🇱🇧", foods:["Hummus","Shawarma","Tabbouleh","Fattoush","Kibbeh","Manakish","Baba Ghanoush","Mujadara","Kafta","Shish Taouk","Warak Enab","Maamoul"], drinks:["Jallab","Lemonade","Ayran","Tamarind Juice","Rose Water Drink","Licorice Drink","Carob Juice","Orange Blossom Drink","Fresh Pomegranate Juice","Mint Lemonade"] },
  "South Africa": { flag:"🇿🇦", foods:["Braai","Biltong","Bobotie","Bunny Chow","Boerewors","Chakalaka","Vetkoek","Potjiekos","Malva Pudding","Koeksisters","Sosaties","Pap and Vleis"], drinks:["Rooibos Tea","Amarula Cream","Mageu","Rock Shandy","Honeybush Tea","Ginger Beer","Rooibos Latte","Hibiscus Tea","Amasi","Appletiser"] },
  "Nigeria": { flag:"🇳🇬", foods:["Jollof Rice","Pepper Soup","Egusi Soup","Pounded Yam","Suya","Moi Moi","Akara","Efo Riro","Ofada Rice","Banga Soup","Amala","Puff-Puff","Nigerian Fried Rice","Edikang Ikong"], drinks:["Zobo Drink","Kunu","Chapman","Palm Wine","Tiger Nut Milk","Fura da Nono","Ginger Drink","Tamarind Juice","Coconut Water","Nigerian Coffee"] },
  "Kenya": { flag:"🇰🇪", foods:["Nyama Choma","Ugali","Sukuma Wiki","Githeri","Mukimo","Chapati","Pilau","Irio","Maharagwe","Mandazi","Kenyan Beef Stew","Matoke"], drinks:["Kenyan AA Coffee","Chai","Dawa","Uji","Mursik","Sugarcane Juice","Passion Fruit Juice","Tamarind Juice","Madafu","Hibiscus Tea"] },
  "Ethiopia": { flag:"🇪🇹", foods:["Injera","Doro Wat","Tibs","Kitfo","Shiro","Misir Wat","Kik Alicha","Firfir","Dulet","Chechebsa","Gomen","Genfo"], drinks:["Ethiopian Coffee","Tej","Spris","Shai","Buna","Berz","Avocado Juice","Mango Juice","Spiced Tea","Lemon Ginger Tea"] },
  "Germany": { flag:"🇩🇪", foods:["Currywurst","Pretzel","Sauerbraten","Bratwurst","Schnitzel","Spätzle","Kartoffelsalat","Schweinshaxe","Königsberger Klopse","Maultaschen","Rouladen","Black Forest Cake","Apfelstrudel","Stollen","Kartoffelpuffer"], drinks:["Apfelschorle","Spezi","Fassbrause","Malzbier","German Coffee","Kinderpunsch","Eiskaffee","Hot Chocolate","Apple Juice","Herbal Tea"] },
  "United Kingdom": { flag:"🇬🇧", foods:["Fish and Chips","Shepherd's Pie","Cottage Pie","Full English Breakfast","Bangers and Mash","Sunday Roast","Yorkshire Pudding","Cornish Pasty","Steak and Kidney Pie","Toad in the Hole","Scotch Egg","Welsh Rarebit","Sticky Toffee Pudding","Eton Mess","Bread and Butter Pudding"], drinks:["English Breakfast Tea","Earl Grey","Lemon Barley Water","Dandelion and Burdock","Ginger Beer","Hot Chocolate","Apple Cider","Blackcurrant Cordial","Cream Soda","Lemonade"] },
  "Netherlands": { flag:"🇳🇱", foods:["Stroopwafels","Bitterballen","Stamppot","Erwtensoep","Poffertjes","Haring","Kroket","Dutch Pancakes","Oliebollen","Appeltaart"], drinks:["Chocomel","Koffie Verkeerd","Anijsmelk","Karnemelk","Dutch Hot Chocolate","Apple Juice","Mint Tea","Buttermilk","Lemonade"] },
  "Russia": { flag:"🇷🇺", foods:["Borscht","Pelmeni","Beef Stroganoff","Blini","Shchi","Pirozhki","Olivier Salad","Solyanka","Golubtsy","Syrniki","Kulebyaka","Medovik"], drinks:["Kvass","Mors","Kompot","Sbiten","Ryazhenka","Kefir","Kissel","Russian Tea","Cranberry Juice"] },
  "Australia": { flag:"🇦🇺", foods:["Meat Pie","Barramundi","Lamingtons","Chicken Parmigiana","Sausage Sizzle","Damper","Anzac Biscuits","Fairy Bread","Pavlova","Moreton Bay Bug","Kangaroo Steak","Vanilla Slice"], drinks:["Flat White","Lemon and Lime Bitters","Ginger Beer","Iced Coffee","Milo","Lemon Myrtle Tea","Australian Lemonade","Macadamia Milk","Passion Fruit Juice","Iced Chocolate"] },
  "New Zealand": { flag:"🇳🇿", foods:["Hangi","Lamb Roast","Pavlova","Whitebait Fritters","Bluff Oysters","Mince Pie","Hokey Pokey Ice Cream","Māori Rewena Bread","Cheese Rolls","Afghans","Kūmara Chips","Anzac Biscuits"], drinks:["Flat White","Lemon & Paeroa","Feijoa Juice","Manuka Honey Tea","Kawakawa Tea","Ginger Beer","Hokey Pokey Milkshake","Blackcurrant Juice","Kiwifruit Smoothie","Lemonade"] },
  "Saudi Arabia": { flag:"🇸🇦", foods:["Kabsa","Mandi","Jareesh","Saleeg","Mutabbaq","Thareed","Harees","Sambousek","Ma'amoul","Luqaimat"], drinks:["Saudi Coffee","Jallab","Qamar al-Din","Tamarind Juice","Mint Tea","Sobia","Lemon Mint Juice","Arabic Tea","Date Milkshake","Rose Milk"] },
  "United Arab Emirates": { flag:"🇦🇪", foods:["Machboos","Harees","Madrouba","Balaleet","Chebab","Luqaimat","Regag Bread","Thareed","Khanfaroosh","Emirati Chicken Salona"], drinks:["Karak Chai","Arabic Coffee","Jallab","Lemon Mint Juice","Vimto","Tamarind Juice","Saffron Milk","Date Shake","Rose Milk","Laban"] },
  "Iran": { flag:"🇮🇷", foods:["Chelow Kebab","Ghormeh Sabzi","Fesenjan","Tahdig","Zereshk Polo","Dizi","Ash Reshteh","Kuku Sabzi","Baghali Polo","Sholeh Zard"], drinks:["Doogh","Persian Tea","Sharbat-e Sekanjabin","Khakshir","Tokhme Sharbati","Gol Gav Zaban Tea","Sour Cherry Juice","Persian Saffron Drink","Rosewater Sherbet","Carrot Juice"] },
  "Pakistan": { flag:"🇵🇰", foods:["Nihari","Haleem","Chapli Kebab","Chicken Karahi","Seekh Kebab","Saag","Paya","Sajji","Aloo Gosht","Halwa Puri","Sindhi Biryani","Chapati"], drinks:["Doodh Patti","Kashmiri Chai","Lassi","Rooh Afza","Sugarcane Juice","Sattu Drink","Lemon Soda","Falooda","Almond Milk","Tamarind Sharbat"] },
  "Bangladesh": { flag:"🇧🇩", foods:["Hilsa Curry","Bhuna Khichuri","Panta Bhat","Fuchka","Chingri Malai Curry","Kacchi Biryani","Beef Bhuna","Shorshe Ilish","Pitha","Mishti Doi"], drinks:["Borhani","Lassi","Seven-Layer Tea","Sugarcane Juice","Aam Panna","Coconut Water","Lemon Sherbet","Milk Tea","Tamarind Drink","Green Mango Juice"] },
  "Nepal": { flag:"🇳🇵", foods:["Momo","Dal Bhat","Thukpa","Sel Roti","Chatamari","Gundruk","Sekuwa","Yomari","Kwati","Aloo Tama"], drinks:["Chiya","Butter Tea","Lassi","Mohi","Tongba","Chhaang","Lemon Tea","Mango Lassi","Sugarcane Juice","Herbal Tea"] },
  "Myanmar": { flag:"🇲🇲", foods:["Mohinga","Laphet Thoke","Shan Noodles","Ohn No Khao Swè","Burmese Curry","Mont Lin Ma Yar","Nan Gyi Thoke","Tohu Thoke","Kyay Oh","Burmese Samosa Salad"], drinks:["Burmese Milk Tea","Green Tea","Sugarcane Juice","Coconut Water","Lime Juice","Tamarind Juice","Sweet Corn Drink","Myanmar Coffee","Roselle Juice","Lemon Tea"] },
  "Poland": { flag:"🇵🇱", foods:["Pierogi","Bigos","Żurek","Gołąbki","Placki Ziemniaczane","Kotlet Schabowy","Barszcz","Kiełbasa","Pączki","Makowiec"], drinks:["Kompot","Polish Tea","Hot Chocolate","Apple Juice","Blackcurrant Juice","Mint Tea","Kefir","Buttermilk","Herbal Tea","Fruit Kissel"] },
  "Portugal": { flag:"🇵🇹", foods:["Bacalhau à Brás","Caldo Verde","Francesinha","Pastéis de Nata","Arroz de Marisco","Sardinhas Assadas","Bifana","Cozido à Portuguesa","Polvo à Lagareiro","Bola de Berlim"], drinks:["Galão","Bica","Mazagran","Portuguese Lemonade","Orange Juice","Hot Chocolate","Chá de Camomila","Apple Juice","Sumol","Iced Coffee"] },
  "Sweden": { flag:"🇸🇪", foods:["Swedish Meatballs","Gravlax","Janssons Frestelse","Ärtsoppa","Toast Skagen","Kanelbullar","Semla","Pyttipanna","Smörgåstårta","Princess Cake"], drinks:["Swedish Coffee","Lingonberry Juice","Elderflower Cordial","Julmust","Saft","Swedish Hot Chocolate","Blueberry Soup","Rosehip Soup","Apple Juice","Herbal Tea"] },
  "Norway": { flag:"🇳🇴", foods:["Fårikål","Kjøttkaker","Rakfisk","Lutefisk","Raspeballer","Fiskesuppe","Brunost Waffles","Svele","Lefse","Skillingsboller"], drinks:["Norwegian Coffee","Solbærtoddy","Apple Juice","Cloudberry Juice","Blackcurrant Juice","Herbal Tea","Hot Chocolate","Berry Smoothie","Rhubarb Juice","Elderflower Cordial"] },
  "Mongolia": { flag:"🇲🇳", foods:["Buuz","Khuushuur","Tsuivan","Bansh","Khorkhog","Boodog","Guriltai Shul","Borts","Boortsog","Mongolian Milk Tea"], drinks:["Suutei Tsai","Airag","Tarag","Mongolian Milk Tea","Sea Buckthorn Juice","Fermented Milk Drink","Herbal Tea","Black Tea","Milk-Based Tea","Berry Juice"] }
};

/* =================== PROCESS DATA =================== */
const COUNTRIES = [];
const DISHES = {};
const BEVERAGES = {};

function getFoodImg(name) { return FOOD_IMAGES[name] || nextImg(name + " dish"); }
function getDrinkImg(name) { return DRINK_IMAGES[name] || nextImg(name + " drink"); }
function getCountryImg(name) { return COUNTRY_IMAGES[name] || nextImg(name + " food"); }
function getRestaurantImg(name) { return RESTAURANT_IMAGES[name] || nextImg(name + " restaurant"); }

function getFoodRecipe(name, countryName) {
  if (FOOD_RECIPES[name]) return FOOD_RECIPES[name];
  // Fallback for any food not in the database
  return {
    ingredients: ["2 cups " + (countryName === "Italy" ? "pasta / flour base" : "rice / noodles"),"1 cup fresh mixed vegetables","Spices: cumin, coriander, turmeric, chili","200g protein of choice","1 cup coconut milk or stock","Fresh herbs for garnish","Salt, pepper, oil to taste"],
    instructions: ["Prep all ingredients — chop vegetables and measure spices.","Heat oil in a large pan and sauté spices for 30 seconds.","Add protein and cook until golden brown.","Toss in vegetables and stir-fry 3–4 minutes.","Pour in coconut milk or stock, simmer 5–8 minutes.","Serve hot over rice and garnish.","Enjoy your homemade " + name + "! 🍽️"]
  };
}

function getDrinkRecipe(name) {
  if (DRINK_RECIPES[name]) return DRINK_RECIPES[name];
  // Fallback for any beverage not in the database
  return {
    ingredients: ["2 cups " + name + " base","1 cup fresh fruit or herbs","Spices to taste","Sweetener (optional)","Ice (optional)","Fresh garnish"],
    instructions: ["Prepare all ingredients.","Mix or blend the base ingredients.","Add spices and sweetener.","Chill and serve with ice.","Enjoy your " + name + "! 🥤"]
  };
}

function getRestaurantPopular(restaurantName, defaultList) {
  if (RESTAURANT_POPULAR[restaurantName]) return RESTAURANT_POPULAR[restaurantName];
  return defaultList || [];
}

for (const [countryName, data] of Object.entries(RAW_DATA)) {
  COUNTRIES.push({ name: countryName, flag: data.flag, img: getCountryImg(countryName) });
  DISHES[countryName] = data.foods.map(name => ({ name, img: getFoodImg(name), rating: rndRating(), prep: rndPrep(), price: rndPrice() }));
  BEVERAGES[countryName] = data.drinks.map(name => ({ name, img: getDrinkImg(name), rating: rndRating(), price: rndPrice() }));
}

/* =================== RESTAURANTS =================== */
const RESTAURANTS = [
  { name:"The Curry Leaf", country:"Sri Lanka", cuisines:["Sri Lanka","India","Thailand"], address:"Colombo, Sri Lanka", distance:"1.2 km", open:"10:00 – 22:00", isOpen:true, popular:["Rice & Curry","Hoppers","Kottu","String Hoppers"], img: getRestaurantImg("The Curry Leaf") },
  { name:"Spice Garden", country:"Sri Lanka", cuisines:["Sri Lanka","India","Bangladesh"], address:"Kandy, Sri Lanka", distance:"2.5 km", open:"11:00 – 23:00", isOpen:true, popular:["String Hoppers","Pittu","Lamprais"], img: getRestaurantImg("Spice Garden") },
  { name:"Bombay Bistro", country:"India", cuisines:["India","Pakistan","Bangladesh"], address:"Mumbai, India", distance:"3.0 km", open:"12:00 – 23:30", isOpen:true, popular:["Butter Chicken","Naan","Biryani"], img: getRestaurantImg("Bombay Bistro") },
  { name:"Sakura House", country:"Japan", cuisines:["Japan","China","South Korea"], address:"Tokyo, Japan", distance:"4.2 km", open:"11:30 – 22:00", isOpen:true, popular:["Sushi","Ramen","Matcha"], img: getRestaurantImg("Sakura House") },
  { name:"Trattoria Roma", country:"Italy", cuisines:["Italy","Spain","Greece"], address:"Rome, Italy", distance:"1.7 km", open:"12:00 – 23:00", isOpen:true, popular:["Pasta","Pizza","Espresso"], img: getRestaurantImg("Trattoria Roma") },
  { name:"Le Petit Café", country:"France", cuisines:["France","Italy","Spain"], address:"Paris, France", distance:"0.5 km", open:"07:00 – 20:00", isOpen:true, popular:["Croissant","Quiche","Café au Lait"], img: getRestaurantImg("Le Petit Café") },
  { name:"Taco Loco", country:"Mexico", cuisines:["Mexico","USA","Colombia"], address:"Mexico City, Mexico", distance:"2.8 km", open:"11:00 – 22:00", isOpen:true, popular:["Tacos","Burritos","Horchata"], img: getRestaurantImg("Taco Loco") },
  { name:"Siam Orchid", country:"Thailand", cuisines:["Thailand","Vietnam","Malaysia"], address:"Bangkok, Thailand", distance:"3.5 km", open:"11:00 – 22:30", isOpen:true, popular:["Pad Thai","Tom Yum","Thai Iced Tea"], img: getRestaurantImg("Siam Orchid") },
  { name:"Istanbul Grill", country:"Turkey", cuisines:["Turkey","Lebanon","Greece"], address:"Istanbul, Turkey", distance:"3.3 km", open:"11:00 – 23:00", isOpen:true, popular:["Kebab","Baklava","Turkish Tea"], img: getRestaurantImg("Istanbul Grill") },
  { name:"Marrakech Nights", country:"Morocco", cuisines:["Morocco","Egypt","Lebanon"], address:"Marrakech, Morocco", distance:"5.1 km", open:"12:00 – 23:00", isOpen:true, popular:["Tagine","Couscous","Mint Tea"], img: getRestaurantImg("Marrakech Nights") },
  { name:"NYC Diner", country:"USA", cuisines:["USA","Canada","Mexico"], address:"New York, USA", distance:"1.5 km", open:"24/7", isOpen:true, popular:["Cheeseburger","Pancakes","Milkshake"], img: getRestaurantImg("NYC Diner") },
  { name:"Berlin Currywurst", country:"Germany", cuisines:["Germany","Poland","Netherlands"], address:"Berlin, Germany", distance:"2.9 km", open:"10:00 – 22:00", isOpen:true, popular:["Currywurst","Pretzel","Apfelschorle"], img: getRestaurantImg("Berlin Currywurst") },
  { name:"London Fish & Chips", country:"United Kingdom", cuisines:["United Kingdom","Ireland","France"], address:"London, UK", distance:"2.4 km", open:"11:00 – 23:00", isOpen:true, popular:["Fish & Chips","Mushy Peas","Earl Grey"], img: getRestaurantImg("London Fish & Chips") },
  { name:"Dubai Shawarma", country:"United Arab Emirates", cuisines:["United Arab Emirates","Saudi Arabia","Lebanon"], address:"Dubai, UAE", distance:"1.8 km", open:"24/7", isOpen:true, popular:["Shawarma","Falafel","Karak Chai"], img: getRestaurantImg("Dubai Shawarma") },
  { name:"Madrid Tapas Bar", country:"Spain", cuisines:["Spain","Portugal","Italy"], address:"Madrid, Spain", distance:"2.9 km", open:"12:00 – 01:00", isOpen:true, popular:["Patatas Bravas","Jamón Ibérico","Sangria"], img: getRestaurantImg("Madrid Tapas Bar") },
  { name:"Colombo Kottu House", country:"Sri Lanka", cuisines:["Sri Lanka"], address:"Galle Road, Colombo", distance:"0.8 km", open:"11:00 – 23:00", isOpen:true, popular:["Kottu Roti","Godamba Roti"], img: getRestaurantImg("Colombo Kottu House") },
  { name:"Galle Fort Bistro", country:"Sri Lanka", cuisines:["Sri Lanka","Italy"], address:"Galle Fort, Galle", distance:"115 km", open:"10:00 – 22:00", isOpen:true, popular:["Jaffna Crab Curry","Lamprais","Espresso"], img: getRestaurantImg("Galle Fort Bistro") },
  { name:"Nuwara Eliya Tea Lounge", country:"Sri Lanka", cuisines:["Sri Lanka","United Kingdom"], address:"Nuwara Eliya", distance:"180 km", open:"08:00 – 18:00", isOpen:true, popular:["Ceylon Tea","Fish and Chips","Milk Rice"], img: getRestaurantImg("Nuwara Eliya Tea Lounge") },
  { name:"Jaffna Spice Hub", country:"Sri Lanka", cuisines:["Sri Lanka","India"], address:"Jaffna Town", distance:"380 km", open:"11:00 – 22:00", isOpen:true, popular:["Jaffna Crab Curry","Masala Dosa","Pittu"], img: getRestaurantImg("Jaffna Spice Hub") },
  { name:"Negombo Seafood Shack", country:"Sri Lanka", cuisines:["Sri Lanka","Maldives"], address:"Negombo Beach", distance:"35 km", open:"12:00 – 23:00", isOpen:true, popular:["Fish Ambul Thiyal","Isso Wade","King Coconut Water"], img: getRestaurantImg("Negombo Seafood Shack") },
  { name:"Kandy Village Kitchen", country:"Sri Lanka", cuisines:["Sri Lanka"], address:"Kandy Lake", distance:"115 km", open:"10:00 – 21:00", isOpen:true, popular:["Rice & Curry","Parippu","Pol Roti"], img: getRestaurantImg("Kandy Village Kitchen") },
  { name:"Ella Mountain Cafe", country:"Sri Lanka", cuisines:["Sri Lanka","USA"], address:"Ella Gap", distance:"200 km", open:"07:00 – 20:00", isOpen:true, popular:["Hoppers","Pancakes","Lunu Miris"], img: getRestaurantImg("Ella Mountain Cafe") },
  { name:"Mirissa Beach Bites", country:"Sri Lanka", cuisines:["Sri Lanka","Australia"], address:"Mirissa Beach", distance:"150 km", open:"09:00 – 22:00", isOpen:true, popular:["Kukul Mas Curry","Flat White","Faluda"], img: getRestaurantImg("Mirissa Beach Bites") },
  { name:"Anuradhapura Heritage", country:"Sri Lanka", cuisines:["Sri Lanka"], address:"Anuradhapura", distance:"205 km", open:"11:00 – 22:00", isOpen:true, popular:["Kiribath","Watalappam","Belimal"], img: getRestaurantImg("Anuradhapura Heritage") },
  { name:"Trinco Bay Grill", country:"Sri Lanka", cuisines:["Sri Lanka","Maldives"], address:"Trincomalee", distance:"260 km", open:"12:00 – 23:00", isOpen:true, popular:["Manioc Curry","Achcharu","Iramusu Drink"], img: getRestaurantImg("Trinco Bay Grill") },
  { name:"Seoul Food Express", country:"South Korea", cuisines:["South Korea","Japan"], address:"Seoul, South Korea", distance:"3.5 km", open:"11:00 – 22:00", isOpen:true, popular:["Bibimbap","Korean BBQ","Kimchi Jjigae"], img: getRestaurantImg("Seoul Food Express") },
  { name:"Hanoi Pho House", country:"Vietnam", cuisines:["Vietnam","Thailand"], address:"Hanoi, Vietnam", distance:"6.1 km", open:"07:00 – 21:00", isOpen:true, popular:["Pho","Banh Mi","Vietnamese Coffee"], img: getRestaurantImg("Hanoi Pho House") },
  { name:"Bangkok Street Eats", country:"Thailand", cuisines:["Thailand","Cambodia"], address:"Bangkok, Thailand", distance:"4.0 km", open:"16:00 – 02:00", isOpen:true, popular:["Pad Thai","Som Tam","Mango Sticky Rice"], img: getRestaurantImg("Bangkok Street Eats") },
  { name:"Athens Taverna", country:"Greece", cuisines:["Greece","Cyprus"], address:"Athens, Greece", distance:"2.1 km", open:"12:00 – 00:00", isOpen:true, popular:["Moussaka","Souvlaki","Greek Coffee"], img: getRestaurantImg("Athens Taverna") },
  { name:"Beijing Duck Palace", country:"China", cuisines:["China","Taiwan"], address:"Beijing, China", distance:"5.5 km", open:"11:30 – 22:30", isOpen:true, popular:["Peking Duck","Dim Sum","Jasmine Tea"], img: getRestaurantImg("Beijing Duck Palace") },
  { name:"Lima Ceviche Bar", country:"Peru", cuisines:["Peru","Chile"], address:"Lima, Peru", distance:"7.2 km", open:"12:00 – 23:00", isOpen:true, popular:["Ceviche","Lomo Saltado","Pisco Sour"], img: getRestaurantImg("Lima Ceviche Bar") },
  { name:"Cairo Koshari Stop", country:"Egypt", cuisines:["Egypt","Sudan"], address:"Cairo, Egypt", distance:"3.8 km", open:"10:00 – 01:00", isOpen:true, popular:["Koshari","Falafel","Hibiscus Tea"], img: getRestaurantImg("Cairo Koshari Stop") },
  { name:"Moscow Pelmeni Bar", country:"Russia", cuisines:["Russia","Ukraine"], address:"Moscow, Russia", distance:"8.4 km", open:"12:00 – 23:00", isOpen:true, popular:["Pelmeni","Borscht","Blini"], img: getRestaurantImg("Moscow Pelmeni Bar") },
  { name:"Sydney Meat Pie Co.", country:"Australia", cuisines:["Australia","New Zealand"], address:"Sydney, Australia", distance:"1.9 km", open:"07:00 – 19:00", isOpen:true, popular:["Meat Pie","Lamingtons","Flat White"], img: getRestaurantImg("Sydney Meat Pie Co.") },
  { name:"Lagos Jollof Kitchen", country:"Nigeria", cuisines:["Nigeria","Ghana"], address:"Lagos, Nigeria", distance:"4.5 km", open:"11:00 – 22:00", isOpen:true, popular:["Jollof Rice","Suya","Zobo Drink"], img: getRestaurantImg("Lagos Jollof Kitchen") }
];

const MOODS = ["Happy 😄","Sad 😔","Adventurous 🌍","Comfort 🛋️","Romantic 💕","Energetic ⚡"];
const WEATHERS = ["Sunny ☀️","Rainy 🌧️","Cold ❄️","Hot 🔥","Snowy ❄️","Windy 💨"];
const PRICE_RANGES = [
  { value:"$", label:"$ · Budget" },
  { value:"$$", label:"$$ · Moderate" },
  { value:"$$$", label:"$$$ · Premium" },
  { value:"$$$$", label:"$$$$ · Luxury" }
];
const LOCATIONS = ["Home 🏠", "Office 💼", "School 🏫", "Party 🎉", "Gym 🏋️", "Café ☕", "Park 🌳", "Hotel 🏨"];

/* =================== SHARED =================== */
const viewRoot = document.getElementById("viewRoot");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
let currentUser = null;
let currentUserData = null;
let cart = [];
let userRatings = {};

/* ===================================================================
   🔙 UNIFIED NAVIGATION STACK WITH SMART BACK LABELS
   =================================================================== */
const navStack = [];
let __suppressPush = false;

function navigate(html, renderer, backLabel) {
  if (!__suppressPush) {
    navStack.push({ render: renderer, label: backLabel || "Back" });
    try { history.pushState({ depth: navStack.length }, ""); } catch (e) {}
  }
  viewRoot.style.animation = "none";
  viewRoot.offsetHeight;
  viewRoot.style.animation = "";
  viewRoot.innerHTML = html;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getBackLabel(fallback = "Back") {
  if (navStack.length <= 1) return fallback;
  const below = navStack[navStack.length - 2];
  return below && below.label ? below.label : fallback;
}

function goBackView() {
  if (navStack.length <= 1) {
    if (navStack.length === 0) renderHome();
    return;
  }
  navStack.pop();
  const prev = navStack[navStack.length - 1];
  __suppressPush = true;
  if (prev && prev.render) prev.render();
  else renderHome();
  __suppressPush = false;
  try { history.replaceState({ depth: navStack.length }, ""); } catch (e) {}
}

function goHome() {
  navStack.length = 0;
  try { history.replaceState({ depth: 0 }, ""); } catch (e) {}
  __suppressPush = true;
  renderHome();
  __suppressPush = false;
}

window.addEventListener("popstate", () => {
  if (navStack.length > 1) {
    navStack.pop();
    const prev = navStack[navStack.length - 1];
    __suppressPush = true;
    if (prev && prev.render) prev.render();
    __suppressPush = false;
  }
});

document.addEventListener("keydown", (e) => {
  const el = e.target;
  const tag = (el && el.tagName || "").toLowerCase();
  const typing = tag === "input" || tag === "textarea" || tag === "select" || (el && el.isContentEditable);
  if (typing) return;
  if (modal && modal.classList.contains("active")) return;

  if (e.key === "Backspace" || e.keyCode === 8) {
    e.preventDefault();
    goBackView();
  }
});

/* =================== USER STORAGE =================== */
function loadUsers() {
  try { return JSON.parse(localStorage.getItem("worldbites_users") || "{}"); } catch (e) { return {}; }
}
function saveUsers(users) { localStorage.setItem("worldbites_users", JSON.stringify(users)); }
function saveSession(userData) { localStorage.setItem("worldbites_session", JSON.stringify(userData)); }
function loadSession() {
  try {
    const data = JSON.parse(localStorage.getItem("worldbites_session") || "null");
    if (data) { currentUser = data.username; currentUserData = data; }
  } catch (e) {}
}
function clearSession() {
  localStorage.removeItem("worldbites_session");
  currentUser = null; currentUserData = null;
  const label = document.getElementById("profileLabel");
  if (label) label.textContent = "Guest";
}

/* =================== MODAL =================== */
function showModal(html) {
  modalBody.innerHTML = html;
  modal.classList.add("active");
  const closeBtn = document.getElementById("closeModalBtn");
  if (closeBtn) {
    closeBtn.onclick = (ev) => { ev.preventDefault(); ev.stopPropagation(); closeModal(); };
  }
}
function closeModal() { modal.classList.remove("active"); }

/* =================== CART =================== */
function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  if (totalItems > 0) { badge.textContent = totalItems; badge.classList.add("active"); }
  else { badge.classList.remove("active"); }
}

function addToCart(dishName, country, priceStr) {
  const existing = cart.find(i => i.name === dishName && i.country === country);
  if (existing) existing.qty += 1;
  else cart.push({ name: dishName, country, price: priceStr, qty: 1 });
  updateCartBadge();
  alert(`🛒 Added ${dishName} to cart!`);
}

function removeFromCart(index) { cart.splice(index, 1); updateCartBadge(); renderCart(); }
function updateCartQty(index, change) { cart[index].qty += change; if (cart[index].qty <= 0) cart.splice(index, 1); updateCartBadge(); renderCart(); }

function handleRating(index, ratingValue, dishName, baseRating) {
  userRatings[dishName] = ratingValue;
  const starsContainer = document.getElementById('star-rating-container');
  const stars = starsContainer.querySelectorAll('i');
  stars.forEach((star, i) => { if (i < ratingValue) star.classList.add('active'); else star.classList.remove('active'); });
  const ratingText = document.getElementById('rating-text');
  const newAvg = ((baseRating + ratingValue) / 2).toFixed(1);
  ratingText.innerHTML = `Your rating: ${ratingValue}/5 (New Avg: ${newAvg})`;
}

/* ===================================================================
   ⭐ AUTH SYSTEM
   =================================================================== */
function openAuthChoice() {
  showModal(`
    <div style="text-align:center; margin-bottom:20px;">
      <div style="width:70px;height:70px;border-radius:50%;background:linear-gradient(135deg,var(--gold),#ff9a3c);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;box-shadow:0 10px 25px rgba(248,198,48,0.35);">
        <i class="fas fa-utensils" style="font-size:1.8rem;color:#14141f;"></i>
      </div>
      <h3 style="margin-bottom:6px;">Welcome to World Bites</h3>
      <p style="color:var(--text-muted);font-size:0.92rem;">Sign in to save favourites & track your orders</p>
    </div>

    <button id="goSignIn" style="width:100%;background:var(--gold);color:#14141f;border:none;padding:14px;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;display:flex;align-items:center;gap:10px;justify-content:center;margin-bottom:12px;">
      <i class="fas fa-sign-in-alt"></i> Sign In
    </button>

    <button id="goSignUp" style="width:100%;background:transparent;color:var(--text);border:2px solid var(--gold);padding:13px;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;display:flex;align-items:center;gap:10px;justify-content:center;">
      <i class="fas fa-user-plus"></i> Create New Account
    </button>

    <p style="text-align:center;margin-top:16px;font-size:0.8rem;color:var(--text-muted);">
      By continuing you agree to our <span style="color:var(--gold);cursor:pointer;">Terms</span> & <span style="color:var(--gold);cursor:pointer;">Privacy Policy</span>
    </p>
  `);
  document.getElementById("goSignIn").addEventListener("click", openSignInForm);
  document.getElementById("goSignUp").addEventListener("click", openSignUpForm);
}

function openSignInForm() {
  showModal(`
    <button class="back-btn" id="authBack1" style="margin-bottom:14px;"><i class="fas fa-arrow-left"></i> Back</button>
    <h3 style="margin-bottom:4px;"><i class="fas fa-sign-in-alt" style="color:var(--gold);"></i> Sign In</h3>
    <p style="color:var(--text-muted);margin-bottom:18px;font-size:0.9rem;">Enter your details to continue</p>

    <div style="margin-bottom:14px;">
      <label style="display:block; font-size:0.85rem; margin-bottom:6px; color:var(--text-muted);"><i class="fas fa-user"></i> Username or Email</label>
      <input type="text" id="signinUser" placeholder="e.g., foodie123" style="width:100%; padding:12px; border-radius:10px; border:1px solid rgba(255,255,255,0.1); background:rgba(0,0,0,0.25); color:white; font-family:'Inter',sans-serif;">
    </div>

    <div style="margin-bottom:8px;">
      <label style="display:block; font-size:0.85rem; margin-bottom:6px; color:var(--text-muted);"><i class="fas fa-lock"></i> Password</label>
      <input type="password" id="signinPass" placeholder="Your password" style="width:100%; padding:12px; border-radius:10px; border:1px solid rgba(255,255,255,0.1); background:rgba(0,0,0,0.25); color:white; font-family:'Inter',sans-serif;">
    </div>

    <div style="text-align:right;margin-bottom:16px;">
      <span style="color:var(--gold);font-size:0.82rem;cursor:pointer;" onclick="alert('Password reset link sent to your email (demo)')">Forgot password?</span>
    </div>

    <div id="signinError" style="color:var(--danger);font-size:0.85rem;margin-bottom:10px;text-align:center;"></div>

    <button id="doSignIn" style="width:100%;background:var(--gold);color:#14141f;border:none;padding:14px;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;">
      <i class="fas fa-arrow-right"></i> Sign In
    </button>

    <p style="text-align:center;margin-top:18px;font-size:0.85rem;color:var(--text-muted);">
      Don't have an account? <span style="color:var(--gold);font-weight:600;cursor:pointer;" id="switchToSignUp">Sign Up</span>
    </p>
  `);
  document.getElementById("authBack1").addEventListener("click", openAuthChoice);
  document.getElementById("switchToSignUp").addEventListener("click", openSignUpForm);
  document.getElementById("doSignIn").addEventListener("click", doSignIn);
}

function doSignIn() {
  const username = document.getElementById("signinUser").value.trim();
  const password = document.getElementById("signinPass").value;
  const errBox = document.getElementById("signinError");

  if (!username) { errBox.textContent = "Please enter your username or email."; return; }
  if (!password) { errBox.textContent = "Please enter your password."; return; }

  const users = loadUsers();
  const key = username.toLowerCase();
  let found = null;
  for (const [uname, u] of Object.entries(users)) {
    if (uname.toLowerCase() === key || (u.email && u.email.toLowerCase() === key)) { found = u; break; }
  }

  if (!found) { errBox.textContent = "No account found with that username/email."; return; }
  if (found.password !== password) { errBox.textContent = "Incorrect password. Please try again."; return; }

  currentUser = found.username;
  currentUserData = found;
  saveSession(found);
  const label = document.getElementById("profileLabel");
  if (label) label.textContent = found.username;
  closeModal();
  alert(`Welcome back, ${found.fullName || found.username}! 🎉`);
}

function openSignUpForm() {
  showModal(`
    <button class="back-btn" id="authBack2" style="margin-bottom:14px;"><i class="fas fa-arrow-left"></i> Back</button>
    <h3 style="margin-bottom:4px;"><i class="fas fa-user-plus" style="color:var(--gold);"></i> Create Account</h3>
    <p style="color:var(--text-muted);margin-bottom:18px;font-size:0.9rem;">Join the World Bites community</p>

    <div style="display:grid;gap:12px;">
      <div>
        <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-user"></i> Full Name *</label>
        <input type="text" id="suFullName" placeholder="e.g., John Doe" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
      </div>
      <div>
        <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-at"></i> Username *</label>
        <input type="text" id="suUsername" placeholder="e.g., foodie123" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
      </div>
      <div>
        <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-envelope"></i> Email Address *</label>
        <input type="email" id="suEmail" placeholder="e.g., john@example.com" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
      </div>
      <div>
        <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-phone"></i> Phone Number</label>
        <input type="tel" id="suPhone" placeholder="e.g., +1 234 567 8900" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div>
          <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-globe"></i> Country</label>
          <select id="suCountry" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
            ${COUNTRIES.map(c => `<option value="${c.name}">${c.flag} ${c.name}</option>`).join("")}
          </select>
        </div>
        <div>
          <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-birthday-cake"></i> Date of Birth</label>
          <input type="date" id="suDob" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
        </div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div>
          <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-lock"></i> Password *</label>
          <input type="password" id="suPass" placeholder="Min 6 characters" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
        </div>
        <div>
          <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-lock"></i> Confirm *</label>
          <input type="password" id="suPass2" placeholder="Re-enter password" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
        </div>
      </div>
      <label style="display:flex;align-items:flex-start;gap:8px;font-size:0.82rem;color:var(--text-muted);cursor:pointer;">
        <input type="checkbox" id="suTerms" style="margin-top:3px;accent-color:var(--gold);">
        <span>I agree to the Terms of Service and Privacy Policy</span>
      </label>
    </div>

    <div id="signupError" style="color:var(--danger);font-size:0.85rem;margin:12px 0;text-align:center;"></div>

    <button id="doSignUp" style="width:100%;background:var(--gold);color:#14141f;border:none;padding:14px;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;margin-top:6px;">
      <i class="fas fa-check"></i> Create Account
    </button>

    <p style="text-align:center;margin-top:18px;font-size:0.85rem;color:var(--text-muted);">
      Already have an account? <span style="color:var(--gold);font-weight:600;cursor:pointer;" id="switchToSignIn">Sign In</span>
    </p>
  `);
  document.getElementById("authBack2").addEventListener("click", openAuthChoice);
  document.getElementById("switchToSignIn").addEventListener("click", openSignInForm);
  document.getElementById("doSignUp").addEventListener("click", doSignUp);
}

function doSignUp() {
  const fullName = document.getElementById("suFullName").value.trim();
  const username = document.getElementById("suUsername").value.trim();
  const email = document.getElementById("suEmail").value.trim();
  const phone = document.getElementById("suPhone").value.trim();
  const country = document.getElementById("suCountry").value;
  const dob = document.getElementById("suDob").value;
  const password = document.getElementById("suPass").value;
  const password2 = document.getElementById("suPass2").value;
  const terms = document.getElementById("suTerms").checked;
  const errBox = document.getElementById("signupError");

  if (!fullName) { errBox.textContent = "Please enter your full name."; return; }
  if (!username || username.length < 3) { errBox.textContent = "Username must be at least 3 characters."; return; }
  if (!/^[a-zA-Z0-9_.]+$/.test(username)) { errBox.textContent = "Username can only contain letters, numbers, _ and ."; return; }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errBox.textContent = "Please enter a valid email address."; return; }
  if (password.length < 6) { errBox.textContent = "Password must be at least 6 characters."; return; }
  if (password !== password2) { errBox.textContent = "Passwords do not match."; return; }
  if (!terms) { errBox.textContent = "Please accept the Terms of Service."; return; }

  const users = loadUsers();
  if (users[username.toLowerCase()]) { errBox.textContent = "That username is already taken."; return; }
  for (const u of Object.values(users)) {
    if (u.email && u.email.toLowerCase() === email.toLowerCase()) {
      errBox.textContent = "An account with that email already exists.";
      return;
    }
  }

  const newUser = { username, fullName, email, phone, country, dob, password, createdAt: new Date().toISOString(), favourites: [], orders: [] };
  users[username.toLowerCase()] = newUser;
  saveUsers(users);

  currentUser = username;
  currentUserData = newUser;
  saveSession(newUser);

  const label = document.getElementById("profileLabel");
  if (label) label.textContent = username;

  closeModal();
  alert(`🎉 Welcome to World Bites, ${fullName}!\nYour account has been created successfully.`);
}

function openProfileMenu() {
  if (!currentUserData) { openAuthChoice(); return; }
  const u = currentUserData;
  const initials = (u.fullName || u.username).split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);

  showModal(`
    <div style="text-align:center;margin-bottom:20px;">
      <div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,var(--gold),#ff9a3c);display:inline-flex;align-items:center;justify-content:center;font-size:1.8rem;font-weight:800;color:#14141f;margin-bottom:12px;box-shadow:0 10px 25px rgba(248,198,48,0.35);">
        ${initials}
      </div>
      <h3 style="margin-bottom:4px;">${u.fullName || u.username}</h3>
      <p style="color:var(--text-muted);font-size:0.88rem;">@${u.username}</p>
    </div>

    <div style="background:rgba(0,0,0,0.2);border-radius:12px;padding:16px;margin-bottom:16px;font-size:0.9rem;line-height:1.9;">
      <p><i class="fas fa-envelope" style="color:var(--gold);width:20px;"></i> ${u.email}</p>
      ${u.phone ? `<p><i class="fas fa-phone" style="color:var(--gold);width:20px;"></i> ${u.phone}</p>` : ""}
      ${u.country ? `<p><i class="fas fa-globe" style="color:var(--gold);width:20px;"></i> ${u.country}</p>` : ""}
      ${u.dob ? `<p><i class="fas fa-birthday-cake" style="color:var(--gold);width:20px;"></i> ${new Date(u.dob).toLocaleDateString('en-US', {year:'numeric',month:'long',day:'numeric'})}</p>` : ""}
    </div>

    <button id="editProfileBtn" style="width:100%;background:var(--gold);color:#14141f;border:none;padding:14px;border-radius:12px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:10px;">
      <i class="fas fa-edit"></i> Edit Profile
    </button>
    <button id="logoutBtn" style="width:100%;background:transparent;color:var(--danger);border:2px solid var(--danger);padding:12px;border-radius:12px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;">
      <i class="fas fa-sign-out-alt"></i> Sign Out
    </button>
  `);
  document.getElementById("editProfileBtn").addEventListener("click", openEditProfile);
  document.getElementById("logoutBtn").addEventListener("click", () => {
    if (confirm("Are you sure you want to sign out?")) {
      clearSession(); closeModal(); alert("You have been signed out. See you soon! 👋");
    }
  });
}

function openEditProfile() {
  const u = currentUserData;
  showModal(`
    <button class="back-btn" id="editBack" style="margin-bottom:14px;"><i class="fas fa-arrow-left"></i> Back</button>
    <h3 style="margin-bottom:14px;"><i class="fas fa-edit" style="color:var(--gold);"></i> Edit Profile</h3>

    <div style="display:grid;gap:12px;">
      <div>
        <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-user"></i> Full Name</label>
        <input type="text" id="epFullName" value="${u.fullName || ''}" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
      </div>
      <div>
        <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-envelope"></i> Email</label>
        <input type="email" id="epEmail" value="${u.email || ''}" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
      </div>
      <div>
        <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-phone"></i> Phone</label>
        <input type="tel" id="epPhone" value="${u.phone || ''}" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
      </div>
      <div>
        <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-globe"></i> Country</label>
        <select id="epCountry" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
          ${COUNTRIES.map(c => `<option value="${c.name}" ${u.country === c.name ? 'selected' : ''}>${c.flag} ${c.name}</option>`).join("")}
        </select>
      </div>
      <div>
        <label style="display:block;font-size:0.85rem;margin-bottom:6px;color:var(--text-muted);"><i class="fas fa-lock"></i> New Password (leave blank to keep current)</label>
        <input type="password" id="epPass" placeholder="••••••••" style="width:100%;padding:12px;border-radius:10px;border:1px solid rgba(255,255,255,0.1);background:rgba(0,0,0,0.25);color:white;font-family:'Inter',sans-serif;">
      </div>
    </div>

    <div id="editError" style="color:var(--danger);font-size:0.85rem;margin:12px 0;text-align:center;"></div>

    <button id="saveProfileBtn" style="width:100%;background:var(--gold);color:#14141f;border:none;padding:14px;border-radius:12px;font-weight:700;font-size:1rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;margin-top:8px;">
      <i class="fas fa-save"></i> Save Changes
    </button>
  `);
  document.getElementById("editBack").addEventListener("click", openProfileMenu);
  document.getElementById("saveProfileBtn").addEventListener("click", () => {
    const fullName = document.getElementById("epFullName").value.trim();
    const email = document.getElementById("epEmail").value.trim();
    const phone = document.getElementById("epPhone").value.trim();
    const country = document.getElementById("epCountry").value;
    const newPass = document.getElementById("epPass").value;
    const errBox = document.getElementById("editError");

    if (!fullName) { errBox.textContent = "Full name cannot be empty."; return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { errBox.textContent = "Please enter a valid email."; return; }
    if (newPass && newPass.length < 6) { errBox.textContent = "New password must be at least 6 characters."; return; }

    const users = loadUsers();
    const key = currentUserData.username.toLowerCase();
    if (!users[key]) { errBox.textContent = "Session error. Please sign in again."; return; }
    users[key].fullName = fullName;
    users[key].email = email;
    users[key].phone = phone;
    users[key].country = country;
    if (newPass) users[key].password = newPass;
    saveUsers(users);
    currentUserData = users[key];
    saveSession(currentUserData);
    closeModal();
    alert("✅ Profile updated successfully!");
  });
}

/* =================== COUNTRY BANNER =================== */
function countryBannerHTML(countryName, subtitleIcon, subtitleText) {
  const country = COUNTRIES.find(c => c.name === countryName);
  const countryFlag = country ? country.flag : "";
  const countryImg = country ? country.img : "";
  return `
    <div class="country-banner">
      <div class="country-banner-img-wrap">
        <img src="${countryImg}" alt="${countryName}" class="country-banner-img" onerror="this.style.display='none'">
        <div class="country-banner-flag">${countryFlag}</div>
      </div>
      <div class="country-banner-info">
        <span class="country-banner-eyebrow"><i class="fas fa-globe"></i> You are exploring</span>
        <h2 class="country-banner-title">${countryName}</h2>
        <p class="country-banner-sub"><i class="fas ${subtitleIcon}"></i> ${subtitleText}</p>
      </div>
    </div>
  `;
}

/* =================== CUISINE HELPERS =================== */
function getRestaurantCuisines(r) {
  if (r.cuisines && r.cuisines.length) return r.cuisines;
  const set = new Set([r.country]);
  const popular = getRestaurantPopular(r.name, r.popular);
  popular.forEach(itemName => { const found = findItemByName(itemName); if (found) set.add(found.country); });
  return Array.from(set);
}

function cuisineChipsHTML(r) {
  const cuisines = getRestaurantCuisines(r);
  return cuisines.map(cn => {
    const c = COUNTRIES.find(x => x.name === cn);
    const flag = c ? c.flag : "🌍";
    return `<span class="cuisine-chip" style="cursor:pointer; display:inline-flex;align-items:center;gap:6px;background:rgba(248,198,48,0.12);border:1px solid rgba(248,198,48,0.35);color:var(--text);padding:6px 12px;border-radius:20px;font-size:0.82rem;margin:4px 6px 4px 0; transition: background 0.2s;" onmouseover="this.style.background='rgba(248,198,48,0.3)'" onmouseout="this.style.background='rgba(248,198,48,0.12)'" onclick="renderCountryOverview('${cn}')">${flag} ${cn} <i class="fas fa-arrow-right" style="font-size:0.7rem; opacity:0.7; margin-left:4px;"></i></span>`;
  }).join("");
}

/* =================== BOOKING MODAL =================== */
function openBookingModal(restaurantName) {
  const today = new Date().toISOString().split('T')[0];
  showModal(`
    <h3><i class="fas fa-calendar-check"></i> Book a Table</h3>
    <p style="color:var(--text-muted);margin-bottom:16px;">Reserve your spot at <strong style="color:var(--gold);">${restaurantName}</strong></p>
    <div style="margin-bottom: 15px;">
      <label style="display:block; font-size:0.9rem; margin-bottom:6px; color:var(--text-muted);"><i class="fas fa-calendar-alt"></i> Select Date</label>
      <input type="date" id="bookingDate" min="${today}" style="width:100%; padding:12px; border-radius:10px; border:1px solid rgba(255,255,255,0.1); background:rgba(0,0,0,0.2); color:white; font-family:'Inter',sans-serif;">
    </div>
    <div style="margin-bottom: 20px;">
      <label style="display:block; font-size:0.9rem; margin-bottom:6px; color:var(--text-muted);"><i class="fas fa-clock"></i> Select Time</label>
      <select id="bookingTime" style="width:100%; padding:12px; border-radius:10px; border:1px solid rgba(255,255,255,0.1); background:rgba(0,0,0,0.2); color:white; font-family:'Inter',sans-serif;">
        <option value="12:00">12:00 PM</option><option value="13:00">1:00 PM</option><option value="14:00">2:00 PM</option>
        <option value="18:00">6:00 PM</option><option value="19:00">7:00 PM</option><option value="20:00">8:00 PM</option><option value="21:00">9:00 PM</option>
      </select>
    </div>
    <button class="btn-profile primary" id="confirmBookingBtn" style="width:100%; justify-content:center;"><i class="fas fa-check"></i> Confirm Reservation</button>
    <div id="bookingMsg" style="margin-top:15px; text-align:center;"></div>
  `);
  document.getElementById("confirmBookingBtn").addEventListener("click", () => {
    const date = document.getElementById("bookingDate").value;
    if (!date) { alert("Please select a date for your reservation."); return; }
    const formattedDate = new Date(date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const formattedTime = document.getElementById("bookingTime").options[document.getElementById("bookingTime").selectedIndex].text;
    document.getElementById("bookingMsg").innerHTML = `
      <div style="background:rgba(111,207,151,0.15); border:1px solid var(--success); padding:16px; border-radius:12px; color:var(--success); animation: fadeIn 0.3s ease;">
        <p style="font-size:1.1rem; font-weight:bold; margin-bottom:8px;">✅ Booking Confirmed!</p>
        <p style="font-size:0.9rem;">Your table at <strong>${restaurantName}</strong> is booked for:</p>
        <p style="font-size:1.1rem; margin-top:8px; color:white;"><i class="fas fa-calendar-day"></i> ${formattedDate}</p>
        <p style="font-size:1.1rem; color:white;"><i class="fas fa-clock"></i> ${formattedTime}</p>
      </div>
    `;
    document.getElementById("confirmBookingBtn").style.display = "none";
    setTimeout(() => { closeModal(); }, 3500);
  });
}

/* ===================================================================
   ⭐ HOME (root — resets history stack)
   =================================================================== */
function renderHome() {
  navStack.length = 0;
  try { history.replaceState({ depth: 0 }, ""); } catch (e) {}

  const sliderImages = [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1200&auto=format&fit=crop"
  ];

  const html = `
    <section class="hero">
      <div class="hero-content">
        <span class="hero-badge"><i class="fas fa-star"></i> Explore ${COUNTRIES.length} countries · 1000+ dishes</span>
        <h1 class="hero-title">Taste the <span class="gradient-text">world</span>,<br>one bite at a time.</h1>
        <p class="hero-sub">Discover authentic dishes from around the globe. Order from your favourite restaurants or learn to cook them yourself — all in one place.</p>
        <div class="hero-actions">
          <button class="btn-action primary" id="exploreBtn"><i class="fas fa-compass"></i> Start Exploring</button>
          <button class="btn-action ghost" id="watchBtn"><i class="fas fa-play-circle"></i> Watch Recipes</button>
        </div>
        <div class="hero-stats">
          <div><strong>${COUNTRIES.length}+</strong><span>Cuisines</span></div>
          <div><strong>1000+</strong><span>Recipes</span></div>
          <div><strong>${RESTAURANTS.length}</strong><span>Restaurants</span></div>
          <div><strong>4.9★</strong><span>User rating</span></div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-plate" id="heroOrbitPlate">
          <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop" alt="Food plate" class="plate-image">
          <div class="food-orbit" id="foodOrbit">
            <span class="orbit-item" style="--angle:0deg" data-food="Sushi" data-country="Japan">🍣</span>
            <span class="orbit-item" style="--angle:60deg" data-food="Ramen" data-country="Japan">🍜</span>
            <span class="orbit-item" style="--angle:120deg" data-food="Tacos al Pastor" data-country="Mexico">🌮</span>
            <span class="orbit-item" style="--angle:180deg" data-food="Pizza Margherita" data-country="Italy">🍕</span>
            <span class="orbit-item" style="--angle:240deg" data-food="Pad Thai" data-country="Thailand">🥗</span>
            <span class="orbit-item" style="--angle:300deg" data-food="Croissant" data-country="France">🥐</span>
          </div>
          <div class="dish-structures">
            <div class="struct-card top" style="cursor: pointer;" onclick="openItemFromRestaurant('food', 'Japan', 'Sushi')">
              <img src="https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?q=80&w=200&auto=format&fit=crop" alt="Sushi">
              <div class="struct-info"><strong>Sushi Platter</strong><span>Japan</span><div class="struct-badges"><span class="struct-badge">⭐ 4.9</span><span class="struct-badge">$$$</span></div></div>
            </div>
            <div class="struct-card bottom-right" style="cursor: pointer;" onclick="openItemFromRestaurant('food', 'India', 'Butter Chicken')">
              <img src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=200&auto=format&fit=crop" alt="Butter Chicken">
              <div class="struct-info"><strong>Butter Chicken</strong><span>India</span><div class="struct-badges"><span class="struct-badge">⭐ 4.9</span><span class="struct-badge">$$</span></div></div>
            </div>
            <div class="struct-card bottom-left" style="cursor: pointer;" onclick="openItemFromRestaurant('food', 'Mexico', 'Tacos al Pastor')">
              <img src="https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=200&auto=format&fit=crop" alt="Tacos">
              <div class="struct-info"><strong>Tacos al Pastor</strong><span>Mexico</span><div class="struct-badges"><span class="struct-badge">⭐ 4.9</span><span class="struct-badge">$</span></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="nearby-slider" id="nearbySlider">
      ${sliderImages.map((img, i) => `<div class="slider-slide ${i === 0 ? 'active' : ''}" data-index="${i}"><img src="${img}" alt="Places Nearby"></div>`).join("")}
      <div class="slider-overlay"><h2>Taste the World from Where You Are</h2><p>Uncover the best international dishes, beverages, and dining destinations near you</p></div>
      <div class="slider-dots">${sliderImages.map((_, i) => `<button class="slider-dot ${i === 0 ? 'active' : ''}" data-dot="${i}"></button>`).join("")}</div>
    </section>

    <section class="main-options-section">
      <div class="section-head"><h2><i class="fas fa-utensils"></i> What's your craving?</h2><p>Choose a category to start your culinary journey.</p></div>
      <div class="main-options">
        <div class="option-card" data-mode="beverages">
          <div class="option-image"><img src="https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=600&auto=format&fit=crop" alt="Beverages"><div class="option-overlay"></div><div class="option-icon"><i class="fas fa-coffee"></i></div></div>
          <div class="option-body"><h3>Beverages</h3><p>From Sri Lankan tea to Italian espresso</p><span class="option-arrow"><i class="fas fa-arrow-right"></i></span></div>
        </div>
        <div class="option-card" data-mode="food">
          <div class="option-image"><img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop" alt="Food"><div class="option-overlay"></div><div class="option-icon"><i class="fas fa-hamburger"></i></div></div>
          <div class="option-body"><h3>Food</h3><p>Signature dishes from ${COUNTRIES.length} countries</p><span class="option-arrow"><i class="fas fa-arrow-right"></i></span></div>
        </div>
        <div class="option-card" data-mode="hotels">
          <div class="option-image"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop" alt="Hotels"><div class="option-overlay"></div><div class="option-icon"><i class="fas fa-hotel"></i></div></div>
          <div class="option-body"><h3>Hotels & Restaurants</h3><p>Browse top-rated spots</p><span class="option-arrow"><i class="fas fa-arrow-right"></i></span></div>
        </div>
        <div class="option-card" data-mode="moody">
          <div class="option-image"><img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop" alt="Moody"><div class="option-overlay"></div><div class="option-icon"><i class="fas fa-smile-wink"></i></div></div>
          <div class="option-body"><h3>Moody Foods</h3><p>Matched to your mood & weather</p><span class="option-arrow"><i class="fas fa-arrow-right"></i></span></div>
        </div>
      </div>
    </section>

    <section class="trending-section" id="trendingSection">
      <div class="section-head"><h2><i class="fas fa-fire"></i> Trending right now</h2><p>What the internet is cooking and eating today.</p></div>
      <div class="trending-grid">
        <div class="trend-card" data-trend="tiktok"><div class="trend-image"><img src="https://images.unsplash.com/photo-1565299507177-b0ac66763828?q=80&w=600&auto=format&fit=crop" alt="TikTok"></div><div class="trend-content"><div class="trend-icon"><i class="fab fa-tiktok"></i></div><div class="trend-info"><strong>#FoodTok</strong><small>12.4M posts · trending on TikTok</small></div><i class="fas fa-external-link-alt trend-open"></i></div></div>
        <div class="trend-card" data-trend="facebook"><div class="trend-image"><img src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop" alt="Facebook"></div><div class="trend-content"><div class="trend-icon"><i class="fab fa-facebook-f"></i></div><div class="trend-info"><strong>#Foodie</strong><small>8.2M posts · Facebook trending</small></div><i class="fas fa-external-link-alt trend-open"></i></div></div>
        <div class="trend-card" data-trend="youtube"><div class="trend-image"><img src="https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=600&auto=format&fit=crop" alt="YouTube"></div><div class="trend-content"><div class="trend-icon"><i class="fab fa-youtube"></i></div><div class="trend-info"><strong>Viral Recipes</strong><small>YouTube · most watched this week</small></div><i class="fas fa-external-link-alt trend-open"></i></div></div>
      </div>
    </section>

    <footer class="footer">
      <div class="footer-cols">
        <div><h4><i class="fas fa-globe-americas"></i> world bites</h4><p>Your passport to global flavours.</p></div>
        <div><h4>Explore</h4><a href="#" data-view="home">Home</a><a href="#" data-view="trending">Trending</a><a href="#" data-view="help">Help Center</a></div>
        <div><h4>Community</h4><a href="#" data-view="signup">Sign up</a><a href="#" onclick="alert('Coming soon!')">Become a chef</a><a href="#" onclick="alert('Coming soon!')">Partner with us</a></div>
      </div>
      <div class="footer-bottom"><p>© 2025 World Bites · Made with <i class="fas fa-heart" style="color:#f8c630;"></i> for food lovers</p></div>
    </footer>
  `;

  navigate(html, renderHome, "Home");
  attachHomeHandlers();
  initNearbySlider();
  attachOrbitHandlers();
  updateCartBadge();
}

/* ============ SLIDER ============ */
let sliderInterval = null;
let currentSlide = 0;

function initNearbySlider() {
  const slides = document.querySelectorAll('.slider-slide');
  const dots = document.querySelectorAll('.slider-dot');
  if (slides.length === 0) return;
  if (sliderInterval) clearInterval(sliderInterval);
  currentSlide = 0;

  function goToSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    currentSlide = index;
  }
  dots.forEach((dot, i) => { dot.addEventListener('click', () => { goToSlide(i); resetInterval(); }); });
  function nextSlide() { goToSlide((currentSlide + 1) % slides.length); }
  function resetInterval() { clearInterval(sliderInterval); sliderInterval = setInterval(nextSlide, 4000); }
  resetInterval();
}

/* ============ ORBIT ============ */
function attachOrbitHandlers() {
  const orbit = document.getElementById('foodOrbit');
  if (!orbit) return;
  orbit.addEventListener('mouseenter', () => {
    orbit.style.animationPlayState = 'paused';
    orbit.querySelectorAll('.orbit-item').forEach(el => el.style.animationPlayState = 'paused');
  });
  orbit.addEventListener('mouseleave', () => {
    orbit.style.animationPlayState = 'running';
    orbit.querySelectorAll('.orbit-item').forEach(el => el.style.animationPlayState = 'running');
  });
  orbit.querySelectorAll('.orbit-item').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('mouseenter', () => item.style.transform = 'scale(1.3)');
    item.addEventListener('mouseleave', () => item.style.transform = 'scale(1)');
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const foodName = item.dataset.food;
      const countryName = item.dataset.country;
      const list = DISHES[countryName] || [];
      const dish = list.find(d => d.name.toLowerCase() === foodName.toLowerCase());
      if (dish) renderChoice("food", countryName, dish);
      else alert(`Oops! ${foodName} is not available in our database yet.`);
    });
  });
}

function attachHomeHandlers() {
  document.querySelectorAll(".option-card").forEach(card => {
    card.addEventListener("click", () => {
      const mode = card.dataset.mode;
      if (mode === "food") renderCountryGrid("food");
      else if (mode === "beverages") renderCountryGrid("beverages");
      else if (mode === "hotels") renderRestaurantList();
      else if (mode === "moody") renderMoody();
    });
  });
  document.getElementById("exploreBtn").addEventListener("click", () => { document.querySelector(".main-options-section").scrollIntoView({ behavior: "smooth" }); });
  document.getElementById("watchBtn").addEventListener("click", () => { window.open("https://www.youtube.com/results?search_query=world+street+food+recipes", "_blank"); });
  document.querySelectorAll(".trend-card").forEach(card => {
    card.addEventListener("click", () => {
      const t = card.dataset.trend;
      if (t === "tiktok") window.open("https://www.tiktok.com/tag/food", "_blank");
      if (t === "facebook") window.open("https://www.facebook.com/hashtag/food", "_blank");
      if (t === "youtube") window.open("https://www.youtube.com/results?search_query=trending+food+recipe", "_blank");
    });
  });
  document.querySelectorAll(".footer-cols a[data-view]").forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const view = link.dataset.view;
      if (view === "home") goHome();
      if (view === "trending") document.querySelector(".trending-section").scrollIntoView({ behavior: "smooth" });
      if (view === "help") openHelp();
      if (view === "signup") openAuthChoice();
    });
  });
}

/* =================== COUNTRY GRID =================== */
function renderCountryGrid(type) {
  const label = type === "food" ? "Food" : "Beverages";
  const icon = type === "food" ? "fa-utensils" : "fa-coffee";
  const backLabel = getBackLabel("Home");
  const html = `
    <button class="back-btn" id="backHomeBtn"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    <div class="section-head"><h2><i class="fas ${icon}"></i> ${label} · Choose a country</h2><p>${COUNTRIES.length} countries · click any to see authentic ${label.toLowerCase()}</p></div>
    <div class="card-grid" id="countryGrid"></div>
  `;
  navigate(html, () => renderCountryGrid(type), `${label} Countries`);
  document.getElementById("backHomeBtn").addEventListener("click", goBackView);
  const grid = document.getElementById("countryGrid");
  COUNTRIES.forEach(c => {
    const div = document.createElement("div");
    div.className = "grid-card";
    div.innerHTML = `<img src="${c.img}" class="grid-card-img" alt="${c.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400'"><div class="grid-card-body"><strong>${c.flag} ${c.name}</strong><small>View ${label}</small></div>`;
    div.addEventListener("click", () => renderDishList(type, c.name));
    grid.appendChild(div);
  });
}

/* =================== DISH LIST =================== */
function renderDishList(type, countryName) {
  const list = type === "food" ? (DISHES[countryName] || []) : (BEVERAGES[countryName] || []);
  const label = type === "food" ? "Dishes" : "Beverages";
  const icon = type === "food" ? "fa-utensils" : "fa-coffee";
  const backLabel = getBackLabel("Countries");
  const flag = COUNTRIES.find(c=>c.name===countryName)?.flag || "";

  const html = `
    <button class="back-btn" id="backCountryBtn"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    ${countryBannerHTML(countryName, icon, `${label} · ${list.length} item${list.length !== 1 ? 's' : ''} to discover`)}
    <div class="section-head" style="margin-top:8px;">
      <h2><i class="fas ${icon}"></i> ${label} from ${flag} ${countryName}</h2>
      <p>Click a dish to cook it at home or order it now</p>
    </div>
    <div class="card-grid" id="dishGrid"></div>
  `;
  navigate(html, () => renderDishList(type, countryName), `${flag} ${countryName}`);
  document.getElementById("backCountryBtn").addEventListener("click", goBackView);
  const grid = document.getElementById("dishGrid");
  list.forEach(d => {
    const div = document.createElement("div");
    div.className = "grid-card";
    div.innerHTML = `<img src="${d.img}" class="grid-card-img" alt="${d.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400'"><div class="grid-card-body"><strong>${d.name}</strong><div class="card-meta"><span class="meta-pill">⭐ ${d.rating}</span>${d.prep ? `<span class="meta-pill">⏱ ${d.prep}</span>` : ""}${d.price ? `<span class="meta-pill">${d.price}</span>` : ""}</div></div>`;
    div.addEventListener("click", () => renderChoice(type, countryName, d));
    grid.appendChild(div);
  });
}

/* =================== COUNTRY OVERVIEW =================== */
function renderCountryOverview(countryName) {
  const foods = DISHES[countryName] || [];
  const drinks = BEVERAGES[countryName] || [];
  const backLabel = getBackLabel("Back");
  const html = `
    <button class="back-btn" id="backOverviewBtn"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    ${countryBannerHTML(countryName, "fa-globe", `Foods & Beverages from ${countryName}`)}
    <div class="section-head" style="margin-top:20px;"><h2><i class="fas fa-hamburger"></i> Foods (${foods.length})</h2></div>
    <div class="card-grid" id="overviewFoodsGrid"></div>
    <div class="section-head" style="margin-top:30px;"><h2><i class="fas fa-coffee"></i> Beverages (${drinks.length})</h2></div>
    <div class="card-grid" id="overviewDrinksGrid"></div>
  `;
  navigate(html, () => renderCountryOverview(countryName), `Overview ${countryName}`);
  document.getElementById("backOverviewBtn").addEventListener("click", goBackView);

  const foodGrid = document.getElementById("overviewFoodsGrid");
  foods.forEach(d => {
    const div = document.createElement("div");
    div.className = "grid-card";
    div.innerHTML = `<img src="${d.img}" class="grid-card-img" alt="${d.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400'"><div class="grid-card-body"><strong>${d.name}</strong><div class="card-meta"><span class="meta-pill">⭐ ${d.rating}</span>${d.price ? `<span class="meta-pill">${d.price}</span>` : ""}</div></div>`;
    div.addEventListener("click", () => renderChoice("food", countryName, d));
    foodGrid.appendChild(div);
  });

  const drinkGrid = document.getElementById("overviewDrinksGrid");
  drinks.forEach(d => {
    const div = document.createElement("div");
    div.className = "grid-card";
    div.innerHTML = `<img src="${d.img}" class="grid-card-img" alt="${d.name}" onerror="this.src='https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=400'"><div class="grid-card-body"><strong>${d.name}</strong><div class="card-meta"><span class="meta-pill">⭐ ${d.rating}</span>${d.price ? `<span class="meta-pill">${d.price}</span>` : ""}</div></div>`;
    div.addEventListener("click", () => renderChoice("beverages", countryName, d));
    drinkGrid.appendChild(div);
  });
}

/* =================== CHOICE =================== */
function renderChoice(type, countryName, dish) {
  const currentRating = userRatings[dish.name] || 0;
  let matches = RESTAURANTS.filter(r => r.country === countryName);
  if (matches.length === 0) matches = RESTAURANTS.slice(0, 3);
  const nearest = matches[0];
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(nearest.address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  const typeLabel = type === "food" ? "Dish" : "Beverage";
  const backLabel = getBackLabel("Back");
  const restaurantCards = matches.map((r) => `
    <div class="restaurant-location-card" onclick="renderRestaurantDetail(${RESTAURANTS.indexOf(r)})">
      <img src="${r.img}" alt="${r.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=200'">
      <div class="restaurant-location-info">
        <h4><i class="fas fa-store"></i> ${r.name}</h4>
        <p><i class="fas fa-location-dot"></i> ${r.address} · ${r.distance} away</p>
        <span class="badge ${r.isOpen ? 'open' : 'closed'}"><i class="fas fa-clock"></i> ${r.isOpen ? 'Open Now' : 'Closed'} · ${r.open}</span>
      </div>
      <i class="fas fa-arrow-right" style="color:var(--gold); font-size:1.2rem;"></i>
    </div>
  `).join("");

  const html = `
    <button class="back-btn" id="backChoiceTop"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    ${countryBannerHTML(countryName, "fa-utensils", `Viewing ${typeLabel} · ${dish.name}`)}
    <div class="section-head" style="margin-top:8px;">
      <h2><i class="fas fa-utensils"></i> ${dish.name}</h2>
      <p style="color:var(--text-muted);"><i class="fas fa-globe"></i> ${countryName} · <span class="rating"><i class="fas fa-star"></i> ${dish.rating}</span>${dish.prep ? ` · <i class="fas fa-clock"></i> ${dish.prep}` : ""}${dish.price ? ` · <span class="badge">${dish.price}</span>` : ""}</p>
    </div>
    <img src="${dish.img}" class="detail-img" alt="${dish.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600'">
    <div style="display:flex;align-items:center;gap:15px;flex-wrap:wrap;margin:10px 0 20px;">
      <div style="background:rgba(0,0,0,0.3); padding:8px 16px; border-radius:20px; border:1px solid rgba(255,255,255,0.1);">
        <span style="font-size:0.85rem; color:var(--text-muted); margin-right:8px;">Rate this dish:</span>
        <div class="rating-stars" id="star-rating-container" style="display:inline-flex; margin:0; vertical-align:middle;">
          ${[1,2,3,4,5].map(star => `<i class="fas fa-star ${star <= currentRating ? 'active' : ''}" onclick="handleRating(${star}, ${star}, '${dish.name}', ${dish.rating})"></i>`).join("")}
        </div>
        <span id="rating-text" style="font-size:0.8rem; color:var(--gold); margin-left:8px;">${currentRating > 0 ? `Your rating: ${currentRating}/5` : ''}</span>
      </div>
    </div>
    <div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:16px;">
      <button class="btn" id="cookBtn"><i class="fas fa-utensils"></i> Cook It</button>
      <button class="btn secondary" id="addToCartBtn" style="background:var(--gold); color:#14141f; border:none;"><i class="fas fa-cart-plus"></i> Add to Cart</button>
      <button class="btn secondary" id="orderBtn" style="border-color:var(--success); color:var(--success);"><i class="fas fa-motorcycle"></i> Order Now</button>
    </div>
    <div class="where-to-get-section">
      <h3><i class="fas fa-location-dot"></i> Where to get this ${type === 'food' ? 'dish' : 'beverage'}</h3>
      <p style="color:var(--text-muted); margin-bottom:16px; font-size:0.92rem;">Showing ${matches.length} restaurant${matches.length > 1 ? 's' : ''} near you serving ${dish.name}</p>
      <div class="map-iframe-container"><iframe src="${mapUrl}" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      <div style="margin-top:16px;">${restaurantCards}</div>
    </div>
  `;
  navigate(html, () => renderChoice(type, countryName, dish), `${dish.name}`);
  document.getElementById("backChoiceTop").addEventListener("click", goBackView);
  document.getElementById("cookBtn").addEventListener("click", () => renderCook(type, countryName, dish));
  document.getElementById("orderBtn").addEventListener("click", () => renderOrder(type, countryName, dish));
  document.getElementById("addToCartBtn").addEventListener("click", () => { addToCart(dish.name, countryName, dish.price || "$$"); });
}

/* =================== COOK =================== */
function renderCook(type, countryName, dish) {
  const recipe = type === "food" ? getFoodRecipe(dish.name, countryName) : getDrinkRecipe(dish.name);
  const ingredients = recipe.ingredients;
  const steps = recipe.instructions;
  const typeLabel = type === "food" ? "Dish" : "Beverage";
  const backLabel = getBackLabel(dish.name);

  const html = `
    <button class="back-btn" id="backCook"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    ${countryBannerHTML(countryName, "fa-fire-burner", `Cooking ${typeLabel} · ${dish.name}`)}
    <div class="section-head" style="margin-top:8px;">
      <h2><i class="fas fa-fire-burner"></i> Cook ${dish.name}</h2>
      <p style="color:var(--text-muted);"><i class="fas fa-globe"></i> ${countryName}${dish.prep ? ` · <i class="fas fa-clock"></i> ${dish.prep}` : ""} · <span class="rating"><i class="fas fa-star"></i> ${dish.rating}</span></p>
    </div>
    <img src="${dish.img}" class="detail-img" alt="${dish.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600'">
    <div class="info-panel"><h3><i class="fas fa-list-check"></i> Ingredients</h3><ul>${ingredients.map(i => `<li>${i}</li>`).join("")}</ul></div>
    <div class="info-panel"><h3><i class="fas fa-fire-burner"></i> Instructions</h3>${steps.map((s, i) => `<div class="step"><div class="step-num">${i + 1}</div><div class="step-text">${s}</div></div>`).join("")}</div>
    <div style="margin-top:20px;"><button class="btn" id="doneCookBtn"><i class="fas fa-check"></i> Done Cooking!</button><button class="btn secondary" onclick="window.print()"><i class="fas fa-print"></i> Print Recipe</button></div>
  `;
  navigate(html, () => renderCook(type, countryName, dish), `Cook ${dish.name}`);
  document.getElementById("backCook").addEventListener("click", goBackView);
  document.getElementById("doneCookBtn").addEventListener("click", () => renderDishList(type, countryName));
}

/* =================== ORDER =================== */
function renderOrder(type, countryName, dish) {
  let matches = RESTAURANTS.filter(r => r.country === countryName);
  if (matches.length === 0) matches = RESTAURANTS.slice(0, 3);
  const openOnes = matches.filter(r => r.isOpen);
  const nearest = openOnes.length ? openOnes[0] : matches[0];
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(nearest.address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  const directions = ["Head north on Main Street for 400 m","Turn right at the traffic light onto Curry Avenue","Continue straight for 800 m — pass the park","Turn left into Spice Lane","Restaurant is on your right · " + nearest.name];
  const typeLabel = type === "food" ? "Dish" : "Beverage";
  const basePrice = parseFloat(dish.price === "$$$" ? 25 : dish.price === "$$" ? 15 : 8);
  const backLabel = getBackLabel(dish.name);

  const html = `
    <button class="back-btn" id="backOrder"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    ${countryBannerHTML(countryName, "fa-motorcycle", `Ordering ${typeLabel} · ${dish.name}`)}
    <div class="section-head" style="margin-top:8px;">
      <h2><i class="fas fa-motorcycle"></i> Order ${dish.name}</h2>
      <p style="color:var(--text-muted);"><i class="fas fa-globe"></i> ${countryName} · nearest restaurant serving this ${type === 'food' ? 'dish' : 'beverage'}</p>
    </div>
    <div class="info-panel">
      <h3><i class="fas fa-store"></i> ${nearest.name}</h3>
      <p><span class="badge ${nearest.isOpen ? "open" : "closed"}"><i class="fas fa-clock"></i> ${nearest.isOpen ? "Open Now" : "Closed"}</span><span class="badge"><i class="fas fa-location-dot"></i> ${nearest.distance} away</span><span class="badge"><i class="fas fa-hourglass"></i> ${nearest.open}</span></p>
    </div>
    <div class="map-iframe-container"><iframe src="${mapUrl}" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    <div class="info-panel"><h3><i class="fas fa-route"></i> Directions</h3>${directions.map(d => `<div class="direction-item"><i class="fas fa-arrow-right" style="color:var(--gold);"></i><span>${d}</span></div>`).join("")}</div>
    <div class="info-panel" style="border-left-color:var(--success);">
      <h3><i class="fas fa-clipboard-list" style="color:var(--success);"></i> Order Details</h3>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:15px;">
        <div><strong style="font-size:1.1rem;">${dish.name}</strong><br><small style="color:var(--text-muted);">Price: ${dish.price || "$$"} (Est. $${basePrice.toFixed(2)})</small></div>
        <div class="qty-container"><button class="qty-btn" id="qtyMinus"><i class="fas fa-minus"></i></button><span class="qty-val" id="qtyVal">1</span><button class="qty-btn" id="qtyPlus"><i class="fas fa-plus"></i></button></div>
      </div>
      <div style="margin-bottom:15px;">
        <label style="display:block; font-size:0.9rem; margin-bottom:6px; color:var(--text-muted);"><i class="fas fa-phone"></i> Contact Number</label>
        <input type="tel" placeholder="e.g., +1 234 567 8900" id="contactInput" style="width:100%; padding:12px; border-radius:10px; border:1px solid rgba(255,255,255,0.1); background:rgba(0,0,0,0.2); color:white;">
      </div>
      <div style="margin-bottom:15px;">
        <label style="display:block; font-size:0.9rem; margin-bottom:6px; color:var(--text-muted);"><i class="fas fa-location-dot"></i> Delivery Address</label>
        <input type="text" placeholder="Street, city, ZIP" id="addressInput" style="width:100%; padding:12px; border-radius:10px; border:1px solid rgba(255,255,255,0.1); background:rgba(0,0,0,0.2); color:white;">
      </div>
      <div style="margin-bottom:20px;">
        <label style="display:block; font-size:0.9rem; margin-bottom:6px; color:var(--text-muted);"><i class="fas fa-credit-card"></i> Payment Method</label>
        <select id="paymentInput" style="width:100%; padding:12px; border-radius:10px; border:1px solid rgba(255,255,255,0.1); background:rgba(0,0,0,0.2); color:white;">
          <option value="Credit/Debit Card">💳 Credit / Debit Card</option>
          <option value="PayPal">💵 PayPal</option>
          <option value="Cash on Delivery">💵 Cash on Delivery</option>
        </select>
      </div>
      <div style="display:flex; justify-content:space-between; font-weight:bold; font-size:1.1rem; margin-bottom:16px; padding-top:16px; border-top:1px solid rgba(255,255,255,0.1);">
        <span>Total:</span><span id="totalPrice" style="color:var(--gold);">$${basePrice.toFixed(2)}</span>
      </div>
      <button class="btn" id="confirmBtn" style="width:100%; justify-content:center; background:var(--success); color:white; border:none; box-shadow:0 8px 18px rgba(111,207,151,0.3);">
        <i class="fas fa-check"></i> Confirm Order & Pay
      </button>
      <div id="confirmMsg"></div>
    </div>
  `;
  navigate(html, () => renderOrder(type, countryName, dish), `Order ${dish.name}`);
  document.getElementById("backOrder").addEventListener("click", goBackView);

  let qty = 1;
  const updateTotal = () => { document.getElementById("totalPrice").textContent = `$${(basePrice * qty).toFixed(2)}`; };
  document.getElementById("qtyMinus").addEventListener("click", () => { if(qty > 1) { qty--; document.getElementById("qtyVal").textContent = qty; updateTotal(); } });
  document.getElementById("qtyPlus").addEventListener("click", () => { qty++; document.getElementById("qtyVal").textContent = qty; updateTotal(); });

  document.getElementById("confirmBtn").addEventListener("click", () => {
    const addr = document.getElementById("addressInput").value.trim();
    const contact = document.getElementById("contactInput").value.trim();
    const payment = document.getElementById("paymentInput").value;
    if (!contact || contact.length < 7) { alert("Please enter a valid contact number."); return; }
    if (!addr) { alert("Please enter your delivery address."); return; }
    const finalTotal = (basePrice * qty).toFixed(2);
    document.getElementById("confirmMsg").innerHTML = `
      <div class="info-panel" style="border-left-color:var(--success); margin-top:15px;">
        <p><strong style="color:var(--success);">✅ Order Confirmed!</strong></p>
        <p><strong>${qty}x ${dish.name}</strong> from <strong>${nearest.name}</strong></p>
        <p><i class="fas fa-phone"></i> <strong>Contact:</strong> ${contact}</p>
        <p><i class="fas fa-location-dot"></i> <strong>Deliver to:</strong> ${addr}</p>
        <p><i class="fas fa-credit-card"></i> <strong>Payment:</strong> ${payment} ($${finalTotal})</p>
        <p><i class="fas fa-clock"></i> Estimated delivery: 25–35 minutes</p>
        <button class="btn" id="doneOrderBtn" style="margin-top:10px;"><i class="fas fa-thumbs-up"></i> Done</button>
      </div>
    `;
    document.getElementById("confirmBtn").style.display = "none";
    document.getElementById("doneOrderBtn").addEventListener("click", () => renderDishList(type, countryName));
  });
}

/* =================== RESTAURANTS LIST =================== */
function renderRestaurantList() {
  const backLabel = getBackLabel("Home");
  const html = `
    <button class="back-btn" id="backRestList"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    <div class="section-head"><h2><i class="fas fa-hotel"></i> All Restaurants</h2><p>${RESTAURANTS.length} curated restaurants · click any to see details</p></div>
    <div class="card-grid" id="restGrid"></div>
  `;
  navigate(html, renderRestaurantList, "All Restaurants");
  document.getElementById("backRestList").addEventListener("click", goBackView);
  const grid = document.getElementById("restGrid");
  RESTAURANTS.forEach((r, idx) => {
    const div = document.createElement("div");
    div.className = "grid-card";
    const cuisines = getRestaurantCuisines(r);
    const cuisineText = cuisines.slice(0, 3).map(cn => {
      const c = COUNTRIES.find(x => x.name === cn);
      return (c ? c.flag : "") + " " + cn;
    }).join(" · ");
    div.innerHTML = `<img src="${r.img}" class="grid-card-img" alt="${r.name}"><div class="grid-card-body"><strong>${r.name}</strong><small><i class="fas fa-globe"></i> ${r.country} · ${r.distance}</small><div style="font-size:0.78rem;color:var(--text-muted);margin-top:4px;"><i class="fas fa-utensils"></i> ${cuisineText}</div><div class="card-meta"><span class="meta-pill" style="${r.isOpen ? 'color:var(--success);border-color:var(--success);' : 'color:var(--danger);border-color:var(--danger);'}">${r.isOpen ? "● Open" : "● Closed"}</span></div></div>`;
    div.addEventListener("click", () => renderRestaurantDetail(idx));
    grid.appendChild(div);
  });
}

/* =================== RESTAURANT DETAIL =================== */
function renderRestaurantDetail(indexOrObj) {
  const r = typeof indexOrObj === 'number' ? RESTAURANTS[indexOrObj] : indexOrObj;
  const idx = RESTAURANTS.indexOf(r);
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(r.address)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
  const popularList = getRestaurantPopular(r.name, r.popular);
  const cuisines = getRestaurantCuisines(r);
  const backLabel = getBackLabel("Restaurants");

  const popularBadges = popularList.map(d => {
    const found = findItemByName(d);
    if (found) {
      return `<span class="badge" style="cursor:pointer; transition: all 0.2s;" onclick="openItemFromRestaurant('${found.type}','${found.country}','${found.name.replace(/'/g, "\\'")}')" onmouseover="this.style.background='rgba(248,198,48,0.35)'" onmouseout="this.style.background='rgba(248,198,48,0.15)'"><i class="fas fa-${found.type === 'food' ? 'utensils' : 'mug-hot'}"></i> ${d}</span>`;
    }
    return `<span class="badge">${d}</span>`;
  }).join("");

  const html = `
    <button class="back-btn" id="backRestDetail"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    <img src="${r.img}" class="detail-img" alt="${r.name}">
    <h2 style="font-family:'Playfair Display',serif;font-size:2rem;display:flex;align-items:center;gap:12px;"><i class="fas fa-utensils" style="color:var(--gold);"></i> ${r.name}</h2>
    <p style="color:var(--text-muted);margin:10px 0 20px;"><i class="fas fa-globe"></i> ${r.country}</p>
    <div class="info-panel">
      <p><span class="badge ${r.isOpen ? "open" : "closed"}"><i class="fas fa-clock"></i> ${r.isOpen ? "Open Now" : "Closed"}</span><span class="badge"><i class="fas fa-location-dot"></i> ${r.distance} away</span><span class="badge"><i class="fas fa-hourglass"></i> ${r.open}</span></p>
      <div class="map-iframe-container"><iframe src="${mapUrl}" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
      <h3><i class="fas fa-globe-americas" style="color:var(--gold);"></i> Cuisines served here <small style="font-size:0.72rem; color:var(--text-muted); font-weight:400;">(${cuisines.length} countries - click to explore)</small></h3>
      <div style="margin-top:8px;">${cuisineChipsHTML(r)}</div>
      <h3 style="margin-top:18px;"><i class="fas fa-star" style="color:var(--gold);"></i> Popular dishes & beverages <small style="font-size:0.72rem; color:var(--text-muted); font-weight:400;">(click to view)</small></h3>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;">${popularBadges || '<span style="color:var(--text-muted);">No popular items listed</span>'}</div>
      <div style="margin-top:18px; display: flex; gap: 12px; flex-wrap: wrap;">
        <button class="btn" onclick="openBookingModal('${r.name.replace(/'/g, "\\'")}')"><i class="fas fa-calendar-check"></i> Book a table</button>
        <button class="btn secondary" id="browseMenuBtn"><i class="fas fa-book-open"></i> Browse Full Menu</button>
      </div>
    </div>
  `;
  navigate(html, () => renderRestaurantDetail(r), `${r.name}`);
  document.getElementById("backRestDetail").addEventListener("click", goBackView);
  document.getElementById("browseMenuBtn").addEventListener("click", () => renderRestaurantMenu(idx));
}

/* =================== RESTAURANT MENU =================== */
function renderRestaurantMenu(restaurantIndex) {
  const r = RESTAURANTS[restaurantIndex];
  const cuisines = getRestaurantCuisines(r);
  const backLabel = getBackLabel(r.name);

  let restaurantFoods = [];
  let restaurantDrinks = [];
  cuisines.forEach(cn => {
    if (DISHES[cn]) restaurantFoods = restaurantFoods.concat(DISHES[cn].map(d => ({ ...d, country: cn })));
    if (BEVERAGES[cn]) restaurantDrinks = restaurantDrinks.concat(BEVERAGES[cn].map(d => ({ ...d, country: cn })));
  });

  const popularList = getRestaurantPopular(r.name, r.popular);
  popularList.forEach(itemName => {
    const found = findItemByName(itemName);
    if (found && found.type === 'food') {
      if (!restaurantFoods.find(f => f.name === found.name && f.country === found.country)) {
        restaurantFoods.push({ ...found.data, country: found.country });
      }
    } else if (found && found.type === 'beverages') {
      if (!restaurantDrinks.find(d => d.name === found.name && d.country === found.country)) {
        restaurantDrinks.push({ ...found.data, country: found.country });
      }
    }
  });

  const html = `
    <button class="back-btn" id="backMenu"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    <div class="section-head" style="margin-top:8px;">
      <h2><i class="fas fa-utensils"></i> ${r.name} · Full Menu</h2>
      <p style="color:var(--text-muted);"><i class="fas fa-location-dot"></i> ${r.address} · ${r.distance} away</p>
    </div>
    <div class="info-panel" style="margin-bottom:20px;">
      <h3><i class="fas fa-globe-americas" style="color:var(--gold);"></i> Cuisines served here</h3>
      <div style="margin-top:8px;">${cuisineChipsHTML(r)}</div>
    </div>
    <div class="section-head" style="margin-top:20px;"><h2><i class="fas fa-hamburger"></i> Foods (${restaurantFoods.length})</h2></div>
    <div class="card-grid" id="menuFoodsGrid"></div>
    <div class="section-head" style="margin-top:30px;"><h2><i class="fas fa-coffee"></i> Beverages (${restaurantDrinks.length})</h2></div>
    <div class="card-grid" id="menuDrinksGrid"></div>
  `;
  navigate(html, () => renderRestaurantMenu(restaurantIndex), `${r.name} Menu`);
  document.getElementById("backMenu").addEventListener("click", goBackView);

  const foodGrid = document.getElementById("menuFoodsGrid");
  restaurantFoods.forEach(d => {
    const div = document.createElement("div");
    div.className = "grid-card";
    div.innerHTML = `<img src="${d.img}" class="grid-card-img" alt="${d.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400'"><div class="grid-card-body"><strong>${d.name}</strong><small style="font-size:0.75rem;color:var(--text-muted);">${COUNTRIES.find(c=>c.name===d.country)?.flag || ""} ${d.country}</small><div class="card-meta"><span class="meta-pill">⭐ ${d.rating}</span>${d.price ? `<span class="meta-pill">${d.price}</span>` : ""}</div></div>`;
    div.addEventListener("click", () => renderChoice("food", d.country, d));
    foodGrid.appendChild(div);
  });

  const drinkGrid = document.getElementById("menuDrinksGrid");
  restaurantDrinks.forEach(d => {
    const div = document.createElement("div");
    div.className = "grid-card";
    div.innerHTML = `<img src="${d.img}" class="grid-card-img" alt="${d.name}" onerror="this.src='https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=400'"><div class="grid-card-body"><strong>${d.name}</strong><small style="font-size:0.75rem;color:var(--text-muted);">${COUNTRIES.find(c=>c.name===d.country)?.flag || ""} ${d.country}</small><div class="card-meta"><span class="meta-pill">⭐ ${d.rating}</span>${d.price ? `<span class="meta-pill">${d.price}</span>` : ""}</div></div>`;
    div.addEventListener("click", () => renderChoice("beverages", d.country, d));
    drinkGrid.appendChild(div);
  });
}

/* ---- Helpers ---- */
function findItemByName(name) {
  for (const [country, list] of Object.entries(DISHES)) {
    const item = list.find(d => d.name.toLowerCase() === name.toLowerCase());
    if (item) return { type: 'food', country, name: item.name, data: item };
  }
  for (const [country, list] of Object.entries(BEVERAGES)) {
    const item = list.find(d => d.name.toLowerCase() === name.toLowerCase());
    if (item) return { type: 'beverages', country, name: item.name, data: item };
  }
  return null;
}

function openItemFromRestaurant(type, country, name) {
  const list = type === 'food' ? DISHES[country] : BEVERAGES[country];
  const dish = (list || []).find(d => d.name === name);
  if (dish) renderChoice(type, country, dish);
  else alert(`${name} not found.`);
}

/* =================== MOODY =================== */
function renderMoody() {
  const backLabel = getBackLabel("Home");
  const html = `
    <button class="back-btn" id="backMoody"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    <div class="section-head"><h2><i class="fas fa-smile-wink"></i> Moody Foods</h2><p>Tell us your vibe — we'll match the perfect dish</p></div>
    <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000&auto=format&fit=crop" class="detail-img" alt="Moody food">
    <div class="moody-selector">
      <div class="moody-field"><label><i class="fas fa-face-smile"></i> How are you feeling?</label><select id="moodSelect">${MOODS.map(m => `<option>${m}</option>`).join("")}</select></div>
      <div class="moody-field"><label><i class="fas fa-location-dot"></i> Where are you at right now?</label><select id="locationSelect">${LOCATIONS.map(l => `<option value="${l}">${l}</option>`).join("")}</select></div>
      <div class="moody-field"><label><i class="fas fa-cloud-sun"></i> What's the weather like?</label><select id="weatherSelect">${WEATHERS.map(w => `<option>${w}</option>`).join("")}</select></div>
      <div class="moody-field"><label><i class="fas fa-tag"></i> Price range</label><select id="priceSelect">${PRICE_RANGES.map(p => `<option value="${p.value}">${p.label}</option>`).join("")}</select></div>
    </div>
    <button class="btn" id="matchBtn" style="margin-top:14px;"><i class="fas fa-wand-magic-sparkles"></i> Find my match</button>
    <div id="moodResult"></div>
  `;
  navigate(html, renderMoody, "Moody Foods");
  document.getElementById("backMoody").addEventListener("click", goBackView);
  document.getElementById("matchBtn").addEventListener("click", () => {
    const mood = document.getElementById("moodSelect").value;
    const loc = document.getElementById("locationSelect").value;
    const weather = document.getElementById("weatherSelect").value;
    const price = document.getElementById("priceSelect").value;
    let targetCountry = "USA";
    if (loc.includes("Home")) targetCountry = "Italy";
    else if (loc.includes("Office")) targetCountry = "Japan";
    else if (loc.includes("School")) targetCountry = "USA";
    else if (loc.includes("Party")) targetCountry = "Mexico";
    else if (loc.includes("Gym")) targetCountry = "Greece";
    else if (loc.includes("Café")) targetCountry = "France";
    else if (loc.includes("Park")) targetCountry = "Thailand";
    else if (loc.includes("Hotel")) targetCountry = "India";
    const countryDishes = DISHES[targetCountry] || [];
    let recommendedDish = countryDishes.find(d => d.price === price) || countryDishes[0];
    if (!recommendedDish) { document.getElementById("moodResult").innerHTML = `<p style="color:var(--danger); margin-top:20px;">Sorry, no recommendations found.</p>`; return; }
    const targetCountryObj = COUNTRIES.find(c => c.name === targetCountry);
    const targetFlag = targetCountryObj ? targetCountryObj.flag : "";
    document.getElementById("moodResult").innerHTML = `
      <div class="info-panel" style="margin-top:20px;">
        <img src="${recommendedDish.img}" alt="${recommendedDish.name}" style="width:100%;height:220px;object-fit:cover;border-radius:16px;margin-bottom:16px;" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600'">
        <h3>🎯 We recommend: ${recommendedDish.name}</h3>
        <p style="margin-bottom:12px;"><strong style="color:var(--gold);"><i class="fas fa-globe"></i> From ${targetFlag} ${targetCountry}</strong></p>
        <p>Perfect for a <strong>${mood}</strong> vibe while you are at <strong>${loc}</strong> in this <strong>${weather}</strong> weather. We matched it to your <strong>${price}</strong> budget!</p>
        <div style="margin-top:14px;"><button class="btn" id="moodOrderBtn"><i class="fas fa-motorcycle"></i> Order now</button><button class="btn secondary" id="moodCookBtn"><i class="fas fa-utensils"></i> Cook it</button></div>
      </div>
    `;
    document.getElementById("moodOrderBtn").addEventListener("click", () => renderOrder("food", targetCountry, recommendedDish));
    document.getElementById("moodCookBtn").addEventListener("click", () => renderCook("food", targetCountry, recommendedDish));
  });
}

/* =================== CART =================== */
function renderCart() {
  let totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const backLabel = getBackLabel("Home");
  const html = `
    <button class="back-btn" id="backCart"><i class="fas fa-arrow-left"></i> Back to ${backLabel}</button>
    <div class="section-head"><h2><i class="fas fa-shopping-cart"></i> Your Cart</h2><p>${totalQty} item${totalQty !== 1 ? 's' : ''} in your cart</p></div>
    <div id="cartItemsList">
      ${cart.length === 0
        ? `<div style="text-align:center; padding:40px; color:var(--text-muted);"><i class="fas fa-shopping-basket" style="font-size:4rem; margin-bottom:16px; opacity:0.3;"></i><p>Your cart is empty. Start adding some delicious food!</p></div>`
        : cart.map((item, index) => `
          <div class="cart-item">
            <img src="${DISHES[item.country]?.find(d => d.name === item.name)?.img || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=200&auto=format&fit=crop'}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=200'">
            <div class="cart-item-info"><h4>${item.name}</h4><p>${item.country} · ${item.price}</p></div>
            <div class="qty-container" style="margin:0;"><button class="qty-btn" onclick="updateCartQty(${index}, -1)"><i class="fas fa-minus"></i></button><span class="qty-val">${item.qty}</span><button class="qty-btn" onclick="updateCartQty(${index}, 1)"><i class="fas fa-plus"></i></button></div>
            <button class="cart-item-remove" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button>
          </div>
        `).join('')
      }
    </div>
    ${cart.length > 0 ? `<div class="cart-summary"><h3>Total Items: ${totalQty}</h3><p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:16px;">Proceed to checkout to complete your order.</p><button class="btn" onclick="alert('Checkout successful! Thank you for ordering.')"><i class="fas fa-credit-card"></i> Checkout</button></div>` : ''}
  `;
  navigate(html, renderCart, "Cart");
  document.getElementById("backCart").addEventListener("click", goBackView);
}

/* =================== HELP =================== */
function openHelp() {
  showModal(`
    <h3><i class="fas fa-question-circle"></i> Help Center</h3>
    <div style="line-height:1.9;color:rgba(255,255,255,0.85);font-size:0.94rem;">
      <p style="margin-bottom:12px;"><strong style="color:var(--gold);">How do I find where to eat?</strong><br>Open any dish → see "Where to get this" section with restaurants and a live Google Map.</p>
      <p style="margin-bottom:12px;"><strong style="color:var(--gold);">How do I order food?</strong><br>Food/Beverages → choose a country → click a dish → "Order Now" → fill in contact, address, and payment method.</p>
      <p style="margin-bottom:12px;"><strong style="color:var(--gold);">How do I cook?</strong><br>Food/Beverages → choose a country → click a dish → "Cook It" → get ingredients + step-by-step instructions.</p>
      <p style="margin-bottom:12px;"><strong style="color:var(--gold);">Can I rate dishes?</strong><br>Yes! On any dish detail page, click the stars to rate out of 5.</p>
      <p><strong style="color:var(--gold);">Contact:</strong><br><i class="fas fa-envelope"></i> help@worldbites.com</p>
    </div>
  `);
}


/* ===================================================================
   🔗 GLOBAL CLICK HANDLER FOR NAV LINKS
   =================================================================== */
document.addEventListener("click", (e) => {
  const link = e.target.closest("[data-view]");
  if (!link) return;
  const view = link.dataset.view;
  if (!view) return;
  if (view === "home") {
    e.preventDefault();
    goHome();
  } else if (view === "trending") {
    e.preventDefault();
    if (navStack.length === 0 && document.getElementById("trendingSection")) {
      document.getElementById("trendingSection").scrollIntoView({ behavior: "smooth" });
    } else {
      goHome();
      setTimeout(() => {
        const el = document.getElementById("trendingSection");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  } else if (view === "help") {
    e.preventDefault();
    openHelp();
  } else if (view === "signup") {
    e.preventDefault();
    openAuthChoice();
  }
});

/* =================== HEADER EVENTS =================== */
document.getElementById("logoBtn").addEventListener("click", goHome);
document.getElementById("cartBtn").addEventListener("click", () => renderCart());

document.getElementById("searchBtn").addEventListener("click", () => {
  showModal(`
    <h3><i class="fas fa-search"></i> Search</h3>
    <input type="text" placeholder="Search dishes, countries or restaurants..." id="searchInput">
    <button class="btn-profile primary" id="searchGoBtn" style="width:100%;justify-content:center;"><i class="fas fa-search"></i> Search</button>
  `);
  document.getElementById("searchGoBtn").addEventListener("click", () => {
    const q = document.getElementById("searchInput").value.trim();
    closeModal();
    if (q) alert(`Searching for "${q}"... (demo)`);
  });
});

document.getElementById("profileBtn").addEventListener("click", openProfileMenu);

/* =================== MODAL CLOSE =================== */
(function bindModalClosers() {
  const closeBtn = document.getElementById("closeModalBtn");
  if (closeBtn) {
    closeBtn.onclick = (e) => { e.preventDefault(); e.stopPropagation(); closeModal(); };
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
  });
})();

/* =================== INIT =================== */
loadSession();
if (currentUser) {
  const label = document.getElementById("profileLabel");
  if (label) label.textContent = currentUser;
}

renderHome();
updateCartBadge();
console.log("🍽️ World Bites ready — " + COUNTRIES.length + " countries · nav/back/help all wired");