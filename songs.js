/*
  बालगीत अंगण — गाण्यांची यादी (song list)

  How to add a song:
    1. Find the song on YouTube (prefer the official channel of the label/artist).
    2. Copy its link and paste it between the quotes after  yt:
       e.g.  yt:'https://www.youtube.com/watch?v=XXXXXXXXXXX'
    3. Save this file and refresh the page.

  Songs with an empty yt:'' show in the list as "लिंक जोडा" (link needed).
  Tip: open the page, switch on "पालक मोड", paste links there, then press
  "songs.js कॉपी करा" and replace this whole file with what it copies.

  lang: 'mr' = मराठी, 'hi' = हिंदी
  c (category): bad बडबडगीते · pau पाऊस-निसर्ग · pra प्राणी-पक्षी · ang अंगाई · sha शाळा-खेळ
*/
window.SONGS = [
  {id:'s1',  lang:'mr', c:'pau', t:'ये रे ये रे पावसा',            yt:''},
  {id:'s2',  lang:'mr', c:'bad', t:'चांदोबा चांदोबा भागलास का',    yt:''},
  {id:'s3',  lang:'mr', c:'pau', t:'सांग सांग भोलानाथ',           yt:''},
  {id:'s4',  lang:'mr', c:'pra', t:'नाच रे मोरा',                 yt:''},
  {id:'s5',  lang:'mr', c:'pra', t:'ससा रे ससा',                  yt:''},
  {id:'s6',  lang:'mr', c:'pra', t:'चिऊताई चिऊताई दार उघड',       yt:''},
  {id:'s7',  lang:'mr', c:'bad', t:'झुकझुक झुकझुक आगीनगाडी',      yt:''},
  {id:'s8',  lang:'mr', c:'pra', t:'टप टप टप टप टाकीत टापा',      yt:''},
  {id:'s9',  lang:'mr', c:'ang', t:'निंबोणीच्या झाडामागे',         yt:''},
  {id:'s10', lang:'mr', c:'ang', t:'अडगुलं मडगुलं',               yt:''},
  {id:'s11', lang:'mr', c:'bad', t:'गोरी गोरी पान फुलासारखी छान', yt:''},
  {id:'s12', lang:'mr', c:'bad', t:'असावा सुंदर चॉकलेटचा बंगला',  yt:''},
  {id:'s13', lang:'mr', c:'sha', t:'छडी लागे छम छम',              yt:''},
  {id:'s14', lang:'mr', c:'sha', t:'शाळा सुटली पाटी फुटली',        yt:''},
  {id:'s15', lang:'mr', c:'sha', t:'आपडी थापडी',                  yt:''},
  {id:'s16', lang:'mr', c:'pau', t:'उठा उठा चिऊताई',              yt:''},
  {id:'h1',  lang:'hi', c:'pra', t:'मछली जल की रानी है',          yt:''},
  {id:'h2',  lang:'hi', c:'bad', t:'चंदा मामा दूर के',             yt:''},
  {id:'h3',  lang:'hi', c:'bad', t:'लकड़ी की काठी',                yt:''},
  {id:'h4',  lang:'hi', c:'pra', t:'नानी तेरी मोरनी को मोर ले गए', yt:''},
  {id:'h5',  lang:'hi', c:'bad', t:'आलू कचालू बेटा कहाँ गए थे',    yt:''},
  {id:'h6',  lang:'hi', c:'pra', t:'एक मोटा हाथी',                 yt:''},
  {id:'h7',  lang:'hi', c:'pra', t:'हाथी राजा कहाँ चले',           yt:''},
  {id:'h8',  lang:'hi', c:'pra', t:'चूँ चूँ करती आई चिड़िया',       yt:''},
  {id:'h9',  lang:'hi', c:'bad', t:'रेलगाड़ी छुक छुक',              yt:''},
  {id:'h10', lang:'hi', c:'pra', t:'बिल्ली मौसी बिल्ली मौसी',       yt:''}
];

/* Original short rhymes written for this portal — read aloud by the browser's voice. */
window.RHYMES = [
  {id:'n1', lang:'mr', t:'पाच बोटं', l:['एक माझा चेंडू लाल,','दोन ससे टुणटुण चाल,','तीन चिमण्या चिव चिव गाती,','चार फुलं बागेत हसती,','पाच बोटं माझ्या हाती!']},
  {id:'n2', lang:'mr', t:'कागदाची होडी', l:['ढग आले काळे काळे,','थेंब पडले गोल गोल,','होडी माझी कागदाची,','पाण्यावरती डोल डोल!']},
  {id:'n3', lang:'mr', t:'मनी माऊ', l:['मनी माऊ म्याव म्याव,','दूध पिते गटागटा,','शेपूट हलवत येते जवळ,','खेळू आपण पटापटा!']},
  {id:'n4', lang:'mr', t:'हत्तीदादा', l:['हत्तीदादा हत्तीदादा, सोंड तुझी लांब,','कान तुझे सुपासारखे, थांब जरा थांब!','पाठीवरती बसव मला,','ने ना जत्रेला!']},
  {id:'n5', lang:'mr', t:'चांदण्यांची अंगाई', l:['चांदण्या आल्या आकाशात,','चंदा हसतो गालात,','बाळ माझं झोपी जाई,','गोड गोड स्वप्नात!'], slow:1},
  {id:'r1', lang:'hi', t:'गिनती गाना', l:['एक चिड़िया डाल पे बैठी,','दो तितली फूलों पे,','तीन मछलियाँ पानी में,','चार गिलहरी झूलों पे!']},
  {id:'r2', lang:'hi', t:'काग़ज़ की नाव', l:['बादल आए काले काले,','बूँदें गिरीं टप टप टप,','नाव चली काग़ज़ वाली,','पानी में छप छप छप!']},
  {id:'r3', lang:'hi', t:'तारों की लोरी', l:['तारे चमके नीले नभ में,','चंदा मुस्काए,','सो जा मेरे राजदुलारे,','मीठे सपने आए!'], slow:1}
];
