export const STATES = ["Assam","Arunachal Pradesh","Manipur","Meghalaya","Mizoram","Nagaland","Sikkim","Tripura"];
export const CATEGORIES = ["Fruit & vegetables","Spices & chilli","Rice, grains & tea","Textiles & weaving"];
// Every entry below appears in at least one cited GI source (see SOURCES). Descriptions use only facts from those sources.
export const PRODUCTS = [
 ["Tezpur Litchi","Assam","Tezpur area, Sonitpur",0,"A litchi from the Tezpur area, registered as a GI product of Assam."],
 ["Kaji Nemu (Assam Lemon)","Assam","Across Assam, esp. Upper Assam",0,"A large, aromatic lemon with a sharp tang, essential in Assamese cuisine."],
 ["Karbi Anglong Ginger","Assam","Karbi Anglong",1,"Ginger from the Karbi Anglong hills, registered as a GI product."],
 ["Joha Rice","Assam","Across Assam",2,"An aromatic rice of Assam, registered as a GI product."],
 ["Boka Chaul","Assam","Across Assam",2,"A traditional rice of Assam with a GI registration."],
 ["Chokuwa Rice","Assam","Across Assam",2,"A traditional rice of Assam with a GI registration."],
 ["Assam (Orthodox) Tea","Assam","Brahmaputra valley",2,"Orthodox-process tea, registered as a GI tea in 2008-09."],
 ["Muga Silk","Assam","Brahmaputra valley",3,"Naturally golden silk, registered as a GI handicraft in 2007-08."],
 ["Chak-Hao Black Rice","Manipur","Across Manipur",2,"A black rice of Manipur, registered as a GI product."],
 ["Kachai Lemon","Manipur","Kachai, Ukhrul district",0,"A lemon known for a very high ascorbic acid (vitamin C) content."],
 ["Tamenglong Orange","Manipur","Tamenglong district",0,"An orange of the mandarin family grown mostly in Tamenglong."],
 ["Hathei Chilli","Manipur","Manipur hills",1,"A chilli from Manipur with a GI registration."],
 ["Khasi Mandarin","Meghalaya","Khasi Hills",0,"A mandarin orange grown in the Khasi Hills."],
 ["Memong Narang","Meghalaya","Garo Hills",0,"A distinctive wild citrus of ecological and cultural importance in the Garo Hills."],
 ["Mizo Chilli","Mizoram","Across Mizoram",1,"The bird's-eye chilli of Mizoram, registered as a GI product."],
 ["Mizo Ginger","Mizoram","Across Mizoram",1,"A ginger from Mizoram with a GI registration."],
 ["Mizo Puanchei","Mizoram","Aizawl and Thenzawl",3,"The most colourful Mizo textile, worn at festive dances and ceremonies."],
 ["Mizo Tawlhlohpuan","Mizoram","Aizawl and Thenzawl",3,"A compactly woven hand-woven fabric of great cultural significance."],
 ["Naga Mircha","Nagaland","Across Nagaland",1,"The Naga chilli, an integral part of Naga cuisine."],
 ["Naga Tree Tomato","Nagaland","Naga hills",0,"A tree tomato (tamarillo) of Nagaland, registered as a GI product."],
 ["Naga Cucumber","Nagaland","Mokokchung, Mon, Wokha, Kohima, Peren",0,"A cucumber grown organically across several Naga districts."],
 ["Chakhesang Shawl","Nagaland","Phek",3,"A hand-woven shawl of the Chakhesang community with a GI tag."],
 ["Sikkim Large Cardamom","Sikkim","Across Sikkim",1,"Large cardamom from Sikkim, registered as a GI spice."],
 ["Dalle Khursani","Sikkim","West, South and East Sikkim",1,"A chilli from the central hills of Sikkim."],
 ["Tripura Queen Pineapple","Tripura","Across Tripura",0,"The Queen pineapple of Tripura, registered as a GI product."],
 ["Arunachal Orange","Arunachal Pradesh","Sub-tropical Arunachal",0,"An orange known for a sweet-sour taste and high juice content."]
].map(([name,state,area,cat,blurb],i)=>({id:i,name,state,area,cat,blurb}));
export const RESOURCES = [
 ["North Eastern Council","https://necouncil.gov.in/","The nodal agency for economic and social development of the eight states."],
 ["Ministry of DoNER","https://www.mdoner.gov.in/","Central ministry for the development of the North Eastern Region."],
 ["NEDFi","https://www.nedfi.com/","Development finance for enterprises in the North Eastern Region."],
 ["National ODOP explorer","https://www.india.gov.in/explore-india/odop","One District One Product listings, including Tamenglong Orange."],
 ["GI Registry public search","https://search.ipindia.gov.in/GIRPublic/","Check a product's official GI application and registration status."]
];
export const FACTS = [
 ["7.97%","of India's area is covered by the North Eastern Region (Ministry of Home Affairs)."],
 ["3.78%","of India's population lives here, per Census 2011 (Ministry of Home Affairs)."],
 ["200+","ethnic groups, each with its own languages, dialects and traditions (Ministry of Home Affairs)."],
 ["22","agri-horticultural crops from the region were GI-registered by mid-2025 (ICAR, Indian Farming)."]
];
export const SOURCES = [
 ["Ministry of Home Affairs: North East Division (area, population, ethnic groups)","https://www.mha.gov.in/en/commoncontent/north-east-division"],
 ["North Eastern Council: Year Book 2024","https://necouncil.gov.in/sites/default/files/NEC%20year%20book%202024_0.pdf"],
 ["ICAR, Indian Farming (July 2025): GI-registered crops of the North East","https://epubs.icar.org.in/index.php/IndFarm/article/download/173994/63835/503055"],
 ["ICAR, Indian Horticulture: GI-recognised horticulture products of North-Eastern India","https://epubs.icar.org.in/index.php/IndHort/article/download/148497/53874/472668"],
 ["Sentinel Assam: GI tags for 13 NE products and about 800 farmers","https://sentinelassam.com/north-east-india-news/centre-nods-sanctioning-gi-tags-to-13-northeastern-products-to-800-farmers-649366"],
 ["PIB / DoNER: North East agricultural treasures (2024)","https://static.pib.gov.in/WriteReadData/specificdocs/documents/2024/dec/doc2024129467601.pdf"],
 ["IP India GI Registry: Arunachal Orange and Tamenglong Orange records","https://search.ipindia.gov.in/GIRPublic/Application/Details/375"],
 ["MISTIC Mizoram: registration of five Mizo puan textiles (2019)","https://www.sstp.dst.gov.in/ss?pgId=13"]
];
export const CAT_COLORS = ["#0B6E80","#C4501B","#3F6B3A","#7A4B8C"];
export const OWNER = "Unthav";
export const REPO = "https://github.com/Unthav/GramConnect_NE";
