/* Contenido tomado de las seis presentaciones del curso de quechua (Puno, quechua collao).
   Mismo formato que contenido.js. + = viene del curso y no está en la fuente del Minedu.
   Las frases se escriben en chanka y CAMBIOS las pasa a Cusco-Collao. */
window.CAMBIOS.push(["chupa","ch'upa"],["qasqu","qhasqu"],["ñaqcha","ñaqch'a"],["ukucha","huk'ucha"],["pawa","phawa"],["kikllu","k'ikllu"],["wiqru","k'alla"],["qari","qhari"],["mincha","minchha"],["wak(?!\\p{L})","haqay"],["wakpi","haqaypi"],["wakkuna","haqaykuna"],["llamta","llamt'a"],["qapaq","qhapaq"],["kuchi","khuchi"],["machaqway","mach'aqwa"],["mayqan","mayqin"],["añay","sulpayki"],["sacha","sach'a"],["wawqi","wayqi"],["qillqa","qhilqa"],["achka","achkha"],["allqu","alqu"],["allpa","hallp'a"],["rinri","ninri"],["rirpu","lirpu"],["qillwa","qiywa"],["kirkinchu","khirkhinchu"],["imataq suti","iman suti"],["imaynallam kachkanki","imayna kashanki"],["kachka","kasha"]);

/* fotos del curso: clave chanka -> archivo en img/ */
window.FOTOS=Object.fromEntries('allqu añas:anas atuq anka aycha challwa charapa wallpa chilliku chupa chullunku:chhullunku hampi kuntur kuchuy wiqru:kalla kirkinchu:khirkhinchu kuchi:khuchi lachiwa lawa llama:i-animales lliklla masu nawus ñaqcha:naqcha paqucha pacha pitay piña:phina pukuy:phukuy qillwa:qiywa qallu qapaq:qhapaq runtu sunqu:i-cuerpo2 tunki turu tullu tanta tiqtina:thiqtina latapa:thanta usa urpi yupi yachachiq misi chunpi lampa manka:i-cocina punchu:i-ropa kimsa:i-numeros rimay:i-hablar paway:i-acciones mama:i-mama tayta:i-tayta wawa:i-wawa warma:i-warma warmi:i-warmi qari:i-qari wawqi:i-wawqi pani:i-pani ñaña:i-nana turi:i-turi ayllu:i-ayllu runa:i-runa wayna:i-wayna sipas:i-sipas machu:i-machu paya:i-paya masi:i-masi qusa:i-qusa ipa:i-ipa kaka:i-kaka willka:i-haway kuraq:i-kuraq sullka:i-sullka wasi:i-wasi punku:i-punku tuqu:i-tuqu pirqa:i-pirqa puñuna:i-pununa tiyana:i-tiyana hampara:i-hampara pichana:i-pichana qatana:i-qatana rirpu:i-rirpu kichana:i-kichana kanchana:i-kanchana quwi:i-quwi uwiha:i-uwiha kawallu:i-kawallu asnu:i-asnu puma:i-puma ukumari:i-ukumari taruka:i-taruka wikuña:i-wikuna wiskacha:i-wiskacha kusillu:i-kusillu ukucha:i-ukucha machaqway:i-machaqway hampatu:i-hampatu qaraywa:i-qaraywa pisqu:i-pisqu qinti:i-qinti tuku:i-tuku waman:i-waman pariwana:i-pariwana patu:i-patu utulu:i-kanka pillpintu:i-pillpintu sisi:i-sisi wanquyru:i-wanquyru apasanka:i-apasanka kuru:i-kuru churu:i-churu piki:i-piki mikuy:i-mikuy upyay:i-upyay puñuy:i-punuy puriy:i-puriy llamkay:i-llamkay yachay:i-yachay takiy:i-takiy tusuy:i-tusuy pukllay:i-pukllay qaway:i-qaway rantiy:i-rantiy qillqay:i-qillqay ñawinchay:i-nawinchay inti:i-inti killa:i-killa quyllur:i-quyllur urqu:i-urqu mayu:i-mayu para:i-para wayra:i-wayra sacha:i-sacha wayta:i-tika rumi:i-rumi nina:i-nina allpa:i-allpa chuqllu:i-chuqllu purutu:i-purutu hawas:i-hawas tarwi:i-tarwi lichi:i-lichi kisu:i-kisu hamka:i-hamka ulluku:i-ulluku sapallu:i-sapallu ruqutu:i-ruqutu aqa:i-aqha chuñu:i-chunu inchik:i-inchik charki:i-charki'.split(' ').map(x=>{const [k,f=k]=x.split(':');return[k,f]}));Object.assign(window.FOTOS,{'yachay wasi':'i-escuela',awicha:'i-hatunmama',awicho:'i-hatuntayta','hatun mama':'i-hatunmama','hatun tayta':'i-hatuntayta','wasi masi':'i-wasimasi','wasi qata':'i-wasiqata','wasi kancha':'i-wasikancha','miski ruru':'i-miskiruru'});
/* dibujos juntos en una lamina de 5x3 por leccion: palabra -> s-<leccion>#<lugar> */
for(const [l,w] of Object.entries({cuerpo:"uma,ñawi,rinri,sinqa,simi,maki,chaki,wiksa,kiru,chukcha",
tiempo:"punchaw,tuta,chisin,tutamanta,kunan,paqarin,qayna punchaw,qanchischaw,wata,chawpi punchaw,chawpi tuta,paqariy",
pueblo:"llaqta,mama llaqta,suyu,ñan,chakra,muhu,sapi,rapi,ruru,qura,kichka,chaki taklla,rawkana",
cielo:"puyu,riti,chikchi,illapa,qaqya,kuychi,chaska,sulla,qucha,mama qucha,pukyu,paqcha,qaqa,aqu",
musica:"qina,antara,lawata,tinya,wankar,charanhu,pututu,raymi,Inti Raymi,layqa tusuy",
mundo:"Pacha Mama,Tayta Inti,Mama Killa,Mama Qucha,Apu,hanaq pacha,kay pacha,uku pacha,chakana,saywa,challay,illa",
cualidades:"hatun,uchuy,allin,sumaq,musuq,miski,hayaq,quñi,chiri,achka,kusisqa,llakisqa,pisipasqa",
oficios:"hampi kamayuq,yanuq,tanta ruraq,awaq,siraq,takiq,tusuq,pirqaq,llaqllaq,uywa michiq,pukllaq,nina tasnuq",
 faenas:"yanuy,mayllay,taqsay,pichay,kichay,wichqay,tarpuy,qarpay,aymuray,pallay,uyway,away,puchkay",
 hablar:"uyariy,tapuy,willakuy,asikuy,waqay,tiyay,lluqsiy,yaykuy,yanapay,munakuy,kutiy",
 masacciones:"suyay,apay,maskay,takay,kuyuy,quy,pusay,churay",
 escuela:"yachakuq,qillqana maytu,qillqana pirqa,siqiy,llimpiy,yupay,yachachiy,yachakuy",
 cuerpo2:"mati,kunka,rikra,marqa,sillu,wasa,qunqur,yawar",
 varios:"nanay,chulli,humpi,kiri,qasqu,muchay,llakiy,quncha,maran,kallana,qaytu,kumpa,chumpa,tulumpi,siwi"}))w.split(',').forEach((k,i)=>window.FOTOS[k]='s-'+l+'#'+i);


window.MUNDOS.push({t:'Observa y aprende',c:'#2f7d3d',u:[
['masanimales','Animales en fotos','tunki',`añas|zorrino
anka|águila, gavilán
charapa|tortuga
chiwchi|pollito
ch'illiku/chilliku|grillo
khirkhinchu/kirkinchu|armadillo
k'alla/wiqru|loro
lachiwa|abeja
masu|murciélago
qiywa/qillwa|gaviota
tunki|gallito de las rocas
turu|toro
usa|piojo`,[['Tunkiqa sachapi takichkan','El gallito de las rocas está cantando en el árbol','Masuqa'],['Charapaqa mayupi kawsan','La tortuga vive en el río','urqupi']]],
['salud','Salud y sentimientos','hampi',`hampi|medicina
nanay|dolor
chhulli/chulli|catarro, resfrío
hump'i/humpi|sudor
k'iri/kiri|herida
ch'upa/chupa|pantorrilla
qhasqu/qasqu|pecho
+much'ay/muchay|besar
+llakiy|tristeza
+phiña/piña|enojado, enojada`,[['Ñuqaqa hampitam munani','Yo quiero medicina','aychatam'],['Chupaymi nanachkan','Me duele la pantorrilla','Qasquymi']]],
['cosas','Cosas de cada día','ñaqcha',`ñaqch'a/ñaqcha|peine
nawus|nabo
+lampa|pala
+chunpi|faja tejida
+thiqtina/tiqtina|sartén
+q'aytu/qaytu|hilo, cordón
+chhullunku/chullunku|hielo
+thanta/latapa|ropa vieja
+yupi|huella
+qhapaq/qapaq|rico, poderoso
+khunpa/kumpa|amigo, amiga`,[['Taytayqa lampawan llamkachkan','Mi papá está trabajando con la pala','ñaqchawan'],['Ñaqchawan chukchayta ñaqchakuni','Me peino el cabello con el peine','Lampawan']]],
['masacciones','Más acciones','pitay',`kuchuy|cortar
+p'itay/pitay|saltar
+phaway/paway|correr
+phukuy/pukuy|soplar
+suyay|esperar
+apay|llevar
+pusay|guiar, llevar a alguien
+churay|poner
+maskay|buscar
+quy|dar
+k'uyuy/kuyuy|enrollar, torcer
+t'akay/takay|derramar`,[['Mamayqa aychata kuchuchkan','Mi mamá está cortando la carne','suyachkan'],['Ukuchaqa wasipi pawachkan','El ratón está corriendo en la casa','suyachkan']]],
['saludos2','Saludos y despedidas','hola',`+¿imaynalla?/imaynalla|hola, ¿qué tal?
+¿allinllachu?/allinllachu|¿estás bien?
+allin sukha/allin chisi|buenas tardes
+llaqta masi|paisano, paisana
+sunquchay|corazoncito mío
+¿maymanta hamunki?/maymanta hamunki|¿de dónde vienes?
+asllakama|hasta luego
+minchhakama/minchakama|hasta pasado mañana
+huk p'unchaykama/huk punchawkama|hasta otro día
+q'aya watakama/qaya watakama|hasta el próximo año
+huk watakama|hasta otro año
+qhawakuspa purinki/qawakuspa purinki|ve con cuidado
+sumaq p'unchayniyki kachun/sumaq punchaw kachun|que tengas buen día`,[['¿Maymantam hamunki?','¿De dónde vienes?','Maytam'],['Asllakama llaqta masi','Hasta luego, paisano','Imaynalla']]],
['personas','Yo, tú, este, aquel','warma',`+ñuqa|yo
+qam|tú
+pay|él, ella
+ñuqanchik|nosotros, contigo incluido
+ñuqayku|nosotros, sin ti
+qamkuna|ustedes
+paykuna|ellos, ellas
+kay|este, esta
+chay|ese, esa
+haqay/wak|aquel, aquella
+kaypi|aquí
+chaypi|ahí
+haqaypi/wakpi|allá`,[['Paykunaqa sumaqta tusunku','Ellos bailan bonito','Ñuqanchikqa'],['Wak runaqa papata rantichkan','Aquella persona está comprando papa','Kay']]]
]});

window.CHARLAS.push({id:'encuentro',t:'María y Juan',e:'Se conocen en la calle',ic:'mama',a:['cara-juan.jpg','cara-maria.jpg'],l:[
['Allin punchaw. ¿Imataq sutiyki?','Buenos días. ¿Cómo te llamas?',[['Allin punchaw. Sutiymi María.','Buenos días. Me llamo María.'],['Pichqa sulmi.','Son cinco soles.'],['Asllakama.','Hasta luego.']],'A un saludo se responde con el mismo saludo.'],
['Sumaqmi sutiyki. Ñuqaqa Juanmi kani.','Tu nombre es bonito. Yo soy Juan.',[['¿Imapim yanapaykiman?','¿En qué te puedo ayudar?'],['Papatam munani.','Quiero papa.'],['Umaymi nanachkan.','Me duele la cabeza.']],'«-ykiman» sirve para ofrecer algo con amabilidad.'],
['Llaqta umalliqtam maskachkani. ¿Maypim kawsan?','Estoy buscando al alcalde. ¿Dónde vive?',[['Ura kikllupim kawsan.','Vive en la calle de abajo.'],['Limamantam kani.','Soy de Lima.'],['Manam mikunichu.','No como.']],'«Llaqta umalliq» es quien encabeza el pueblo: de «uma», cabeza.'],
['¿Imataq sutin?','¿Cómo se llama?',[['Sutinmi Pedro.','Se llama Pedro.'],['Sutiymi María.','Me llamo María.'],['Sumaqmi sutiyki.','Tu nombre es bonito.']],'Con «-n» es su nombre; con «-y», el mío; con «-yki», el tuyo.'],
['Sulpayki, María. ¡Tupananchikkama!','Gracias, María. ¡Hasta que nos encontremos!',[['Tupananchikkama, Juan.','Hasta que nos encontremos, Juan.'],['¿Maymantam hamunki?','¿De dónde vienes?'],['Iskay kilutam.','Dos kilos.']],'«Sulpayki» y «yusulpayki» quieren decir gracias. En el diálogo del curso se usa «uspalay».']]});

/* abecedario: [letra, cómo suena, ¿solo collao?] */
window.LETRAS=[['a','Como en español.'],['ch','Como en «chico».'],["ch'",'Una ch con golpe seco: corta el aire en la garganta y suéltalo de golpe.',1],['chh','Una ch con un soplo de aire detrás.',1],['h','Como una j suave.'],['i','Como en español. Junto a q suena casi «e».'],['k','Como la c de «casa».'],["k'",'Una k que estalla, con golpe seco.',1],['kh','Una k con un soplo de aire detrás.',1],['l','Como en español.'],['ll','Con la lengua pegada al paladar, distinta de la y.'],['m','Como en español.'],['n','Como en español.'],['ñ','Como en «niño».'],['p','Como en español.'],["p'",'Una p que estalla entre los labios.',1],['ph','Una p con soplo, como al apagar una vela.',1],['q','Más atrás que la k, al fondo de la garganta.'],["q'",'Una q que estalla al fondo de la garganta.',1],['qh','Una q con soplo, áspera.',1],['r','Suave, como en «cara», también al comenzar.'],['s','Como en español.'],['t','Como en español.'],["t'",'Una t que estalla, con golpe seco.',1],['th','Una t con un soplo de aire detrás.',1],['u','Como en español. Junto a q suena casi «o».'],['w','Como la u de «hueso».'],['y','Como en «yo».']];
window.PARES=[[['chupa','cola'],["ch'upa",'pantorrilla']],[['paqucha','alpaca'],["p'aqucha",'rubiecito']],[['chaki','pie'],["ch'aki",'seco']],[['tanta','reunión'],["t'anta",'pan'],['thanta','ropa vieja']]];

/* gramática: x = tabla [quechua, español]; p = preguntas, la primera opción es la correcta */
window.GRAMA=[
{id:'orden',t:'El orden de la frase',e:'El verbo va al final',ic:'book',h:'En español decimos «tú hablas quechua». En quechua el orden es otro: primero quien actúa, luego aquello de lo que se habla y al final la acción.',
bl:[[['Qam','tú'],['runasimita','quechua'],['rimanki','hablas']],[['Paymi','él'],['tantata','pan'],['mikun','come']],[['Ñuqayku','nosotros'],['waytata','flores'],['rantiyku','compramos']]],n:'La pieza «-ta» marca aquello que recibe la acción: «tantata», «waytata».',
p:[['¿Qué va al final de la frase?',['La acción','Quien actúa','El saludo']],['«El zorro mira la luna»',['Atuqqa killata qawan','Qawan atuqqa killata','Killata qawan atuqqa']],['¿Qué pieza marca lo que se come?',['-ta','-pi','-kuna']],['«Yo tomo agua»',['Ñuqaqa yakuta upyani','Upyani ñuqaqa yakuta','Yakuqa ñuqata upyani']]]},
{id:'pronombres',t:'Las personas',e:'Dos maneras de decir nosotros',ic:'ayllu',h:'El quechua distingue si tú estás dentro del grupo o no. «Ñuqanchik» te incluye; «ñuqayku» te deja fuera.',
x:[['Ñuqa rini','yo voy'],['Qam rinki','tú vas'],['Pay rin','él o ella va'],['Ñuqanchik rinchik','nosotros vamos, tú también'],['Ñuqayku riyku','nosotros vamos, tú no'],['Qamkuna rinkichik','ustedes van'],['Paykuna rinku','ellos van']],n:'La acción ya dice quién la hace. Por eso muchas veces basta con «rini» o «rinku».',
p:[['Tu amiga dice: «vamos los dos». ¿Qué usa?',['Ñuqanchik','Ñuqayku','Paykuna']],['«Nosotros vamos, pero tú no»',['Ñuqayku riyku','Ñuqanchik rinchik','Qamkuna rinkichik']],['¿Quién habla en «rini»?',['Yo','Tú','Ellos']],['«Ustedes»',['Qamkuna','Paykuna','Qam']]]},
{id:'senas',t:'Este, ese, aquel',e:'Señala de cerca y de lejos',ic:'juan',foto:'juan.png',h:'Para señalar hay tres distancias. La palabra va antes de la cosa y no cambia si hay muchas.',
x:[['kay wawa','este bebé, aquí conmigo'],['chay chiwchi','ese pollito, cerca de ti'],['wak punku','aquella puerta, lejos de los dos'],['kaykuna','estos, estas'],['chaykuna','esos, esas'],['wakkuna','aquellos, aquellas']],n:'Con «-pi» dices el lugar: «kaypi», aquí; «chaypi», ahí; «wakpi», allá.',
p:[['Tienes un bebé en brazos. «Este bebé»',['Kay wawa','Chay wawa','Wak wawa']],['La puerta está lejos de los dos',['Wak punku','Kay punku','Chay punku']],['«Ahí»',['Chaypi','Kaypi','Wakpi']],['«Estos»',['Kaykuna','Chaykuna','Wakkuna']]]},
{id:'crece',t:'La palabra que crece',e:'Pega piezas una por una',ic:'wasi',torre:1,h:'Una sola palabra en quechua puede decir lo que en español pide una frase entera. La raíz («sapi») va primero y las piezas se pegan detrás, siempre en el mismo orden.',n:'La pieza «-cha» hace pequeño o cariñoso: «wasicha», casita.',
p:[['¿Qué significa «wasicha»?',['casita','mis casas','desde la casa']],['«Mi manito»',['makichay','makiycha','chamakiy']],['¿Qué va siempre primero?',['La raíz','El plural','El dueño']],['«Desde tus casas»',['wasiykikunamanta','wasimantaykikuna','mantawasiykikuna']]]},
{id:'puente',t:'El puente -ni-',e:'Cuando la palabra acaba en consonante',ic:'atuq',h:'Si la palabra termina en consonante, no se puede pegar la pieza del dueño directamente. Se pone «-ni-» en medio, como un puente.',
x:[['atuq + y = atuqniy','mi zorro'],['atuq + yki = atuqniyki','tu zorro'],['yawar + nchik = yawarninchik','nuestra sangre'],['wasi + y = wasiy','mi casa, sin puente']],n:'Si termina en vocal, no hace falta: «sunquy», «makiyki».',
p:[['«Mi zorro»',['atuqniy','atuqy','atuqiy']],['«Nuestra sangre»',['yawarninchik','yawarnchik','yawarchikni']],['¿Cuál no necesita puente?',['wasi','atuq','yawar']],['«Su cóndor»',['kunturnin','kunturn','kunturin']]]},
{id:'dueno',t:'Con, sin, grande y chico',e:'Piezas que crean palabras nuevas',ic:'uma',h:'Estas piezas no solo acompañan a la palabra: la convierten en otra.',
x:[['wasiyuq','dueño de casa, quien tiene casa'],['mana wasiyuq','quien no tiene casa'],['umasapa','cabezón'],['wiksasapa','barrigón'],['allqucha','perrito'],['misintin','con su gato']],n:'«-yuq» es tener, «-sapa» es tener mucho o muy grande, «-ntin» es estar acompañado.',
p:[['«Quien tiene casa»',['wasiyuq','wasisapa','wasicha']],['¿Qué es «umasapa»?',['cabezón','cabecita','sin cabeza']],['«Perrito»',['allqucha','allqusapa','allquyuq']],['«Sin casa»',['mana wasiyuq','wasintin','wasisapa']]]},
{id:'oficio',t:'De la acción a la persona',e:'Rimay, rimaq, rimana',ic:'awaq',h:'Con una acción puedes nombrar a quien la hace, lo ya hecho y la herramienta.',
x:[['tusuy','bailar'],['tusuq','quien baila, bailarín'],['hampiq','quien cura'],['qillqasqa','escrito, lo que se escribió'],['kuchuna','cuchillo, lo que sirve para cortar'],['qillqana','lapicero, lo que sirve para escribir']],n:'«-y» nombra la acción, «-q» a quien la hace, «-sqa» el resultado y «-na» la herramienta.',
p:[['«Takiy» es cantar. ¿Cómo se dice cantante?',['takiq','takina','takisqa']],['¿Para qué sirve una «pichana»? «Pichay» es barrer',['Para barrer','Para cantar','Es alguien que barre']],['«Quien cura»',['hampiq','hampiy','hampisqa']],['«Escrito»',['qillqasqa','qillqaq','qillqana']]]},
{id:'certeza',t:'¿Lo viste o te lo contaron?',e:'-mi, -si, -chá, -chu',ic:'mama',h:'En quechua se nota cómo sabes lo que dices: si te consta, si te lo contaron o si solo lo supones.',
x:[['Runam','es una persona, me consta'],['Mamaysi hamunqa','dicen que vendrá mi mamá'],['Hamunqachá','tal vez venga'],['Puñunchu','¿duerme?'],['Manam puñunchu','no duerme'],['Allinpuni','está realmente bien'],['Pukllayyá','¡juega, pues!']],n:'Tras vocal se usa «-m» y «-s»; tras consonante, «-mi» y «-si». Después de vocal también se oye una n: runan, pin, iman.',
p:[['Te lo contó tu vecina. ¿Qué pieza usas?',['-si','-mi','-chá']],['«Tal vez venga»',['Hamunqachá','Hamunqapuni','Hamunqam']],['«No duerme»',['Manam puñunchu','Puñunchu','Puñunmi']],['Lo viste con tus ojos',['-mi','-si','-chu']]]},
{id:'ideas',t:'También, todavía, ya',e:'-pas, -raq, -ña, -lla',ic:'qinti',h:'Al final de la palabra se pegan piezas pequeñas que en español son palabras sueltas.',
x:[['Misiqa aychatam mikun','el gato, pues, come carne'],['Payri','¿y él?'],['Warmipas qaripas','tanto la mujer como el hombre'],['Mikuchkanraq','todavía está comiendo'],['Mikunña','ya come'],['Yakullatam munani','solo quiero agua']],n:'«-qa» señala de quién o de qué estamos hablando: «misiqa», en cuanto al gato.',
p:[['«Todavía está comiendo»',['Mikuchkanraq','Mikuchkanña','Mikuchkanpas']],['«Solo agua»',['yakulla','yakuraq','yakupas']],['¿Qué añade «-pas»?',['también','ya','tal vez']],['«¿Y él?»',['Payri','Payña','Payraq']]]},
{id:'silabas',t:'Sílabas y acento',e:'Parte las palabras y acentúa bien',ic:'quyllur',h:'La fuerza de la voz cae casi siempre en la penúltima sílaba. Si la palabra crece, el acento se corre hacia el final.',
x:[['wa·si','<b>wa</b>si'],['wa·si·cha','wa<b>si</b>cha'],['wa·si·cha·yki','wasi<b>cha</b>yki'],['kun·tur','<b>kun</b>tur'],['a·tuq','<b>a</b>tuq'],['way·na','<b>way</b>na']],n:'Solo llevan tilde las palabras que acentúan el final, como «arí». En una sílaba nunca hay dos vocales juntas.',
p:[['¿Dónde cae la fuerza en «wasicha»?',['si','wa','cha']],['¿Cómo se parte «kuntur»?',['kun·tur','ku·ntur','kunt·ur']],['¿Cuál lleva la fuerza al final?',['arí','wasi','atuq']],['¿Cuántas sílabas tiene «wasichayki»?',['Cuatro','Tres','Cinco']]]}];
/* torres: raíz y piezas con el significado acumulado */
window.TORRES=[['wasi','casa',[['cha','casita'],['yki','tu casita'],['kuna','tus casitas'],['manta','desde tus casitas'],['raq','todavía desde tus casitas'],['mi','todavía desde tus casitas, me consta']]],['ñawi','ojo',[['cha','ojito'],['y','mi ojito'],['kuna','mis ojitos'],['man','hacia mis ojitos'],['raq','todavía hacia mis ojitos'],['mi','todavía hacia mis ojitos, me consta']]],['sunqu','corazón',[['cha','corazoncito'],['yki','tu corazoncito'],['kuna','tus corazoncitos'],['paq','para tus corazoncitos']]],['atuq','zorro',[['ni','el puente, porque acaba en consonante'],['y','mi zorro'],['kuna','mis zorros'],['wan','con mis zorros'],['pas','también con mis zorros']]]];

/* raíces: datos de las presentaciones del curso */
window.REGIONES=[['Apurímac',70.8],['Huancavelica',65.8],['Ayacucho',63],['Cusco',56],['Puno',43],['Áncash',30],['Huánuco',28.4]];
window.RAIZ=[['¿En cuántos países se habla quechua, según el curso?',['Seis','Dos','Uno']],['¿Quién publicó la primera gramática quechua, en 1560?',['Domingo de Santo Tomás','El Inca Garcilaso','Alonso de Huerta']],['¿Qué región del Perú tiene mayor proporción de hablantes?',['Apurímac','Puno','Áncash']],['¿Qué rama del quechua aprendes aquí?',['II-C, sureño','I, central','II-A, norteño']],['¿Cuántas personas hablan quechua en el Perú, según el censo de 2017?',['3,8 millones','1 millón','10 millones']]];

/* voces grabadas: palabra -> [archivo voz-<nombre>.js, inicio, largo] en muestras de 16 kHz */
window.VOCES={"allin punchaw":["saludos",0,18240],"allin tuta":["saludos",18240,18240],"allinllam kachkani":["saludos",36480,21120],"ama hina kaspa":["saludos",57600,24960],"arí":["saludos",82560,10560],"imataq sutiyki":["saludos",93120,24000],"imaynallam kachkanki":["saludos",117120,22720],"manam":["saludos",139840,13120],"paqarinkama":["saludos",152960,18240],"rimaykullayki":["saludos",171200,19840],"tupananchikkama":["saludos",191040,19520]};
Object.assign(window.VOCES,{"hatun mama":["familia",0,19520],"hatun tayta":["familia",19520,22720],"mama":["familia",42240,13440],"ñaña":["familia",55680,16000],"pani":["familia",71680,12160],"qari":["familia",83840,11840],"tayta":["familia",95680,11840],"turi":["familia",107520,10240],"warma":["familia",117760,14080],"warmi":["familia",131840,13440],"wawa":["familia",145280,13120],"wawqi":["familia",158400,16960]});
Object.assign(window.VOCES,{"hayka":["preguntas",0,12800],"haykapi":["preguntas",12800,12160],"ima":["preguntas",24960,12480],"imarayku":["preguntas",37440,16960],"imayna":["preguntas",54400,14720],"maypi":["preguntas",69120,17920],"mayqan":["preguntas",87040,14400],"pi":["preguntas",101440,9920]});
Object.assign(window.VOCES,{"chaki":["cuerpo",0,13440],"chukcha":["cuerpo",13440,11200],"kiru":["cuerpo",24640,10560],"maki":["cuerpo",35200,13440],"rinri":["cuerpo",48640,12480],"ñawi":["cuerpo",61120,16960],"simi":["cuerpo",78080,12480],"sinqa":["cuerpo",90560,11520],"uma":["cuerpo",102080,11200],"wiksa":["cuerpo",113280,12160]});
Object.assign(window.VOCES,{"willka":["personas",0,14720],"ipa":["personas",14720,11840],"kaka":["personas",26560,13120],"kuraq":["personas",39680,9600],"machu":["personas",49280,12160],"masi":["personas",61440,14080],"paya":["personas",75520,11520],"qusa":["personas",87040,14080],"runa":["personas",101120,13120],"sipas":["personas",114240,10560],"sullka":["personas",124800,10560],"wasi masi":["personas",135360,24960],"wayna":["personas",160320,14400]});
Object.assign(window.VOCES,{"hampara":["casa",0,22400],"kanchana":["casa",22400,26720],"kichana":["casa",49120,22456],"rirpu":["casa",71576,24376],"pichana":["casa",95952,23416],"pirqa":["casa",119368,15520],"punku":["casa",134888,21440],"puñuna":["casa",156328,24000],"qatana":["casa",180328,23840],"tiyana":["casa",204168,22560],"tuqu":["casa",226728,18720],"wasi kancha":["casa",245448,34296],"wasi qata":["casa",279744,23680],"wasi":["casa",303424,23040]});
Object.assign(window.VOCES,{"allqu":["animales",0,15360],"atuq":["animales",15360,11520],"challwa":["animales",26880,11040],"kuchi":["animales",37920,11680],"kuntur":["animales",49600,10720],"llama":["animales",60320,12000],"misi":["animales",72320,12960],"paqucha":["animales",85280,11840],"urpi":["animales",97120,10880],"waka":["animales",108000,11360],"wallpa":["animales",119360,13280]});
Object.assign(window.VOCES,{"asnu":["campo",0,10560],"hampatu":["campo",10560,13920],"ukucha":["campo",24480,12640],"kawallu":["campo",37120,14560],"kusillu":["campo",51680,15680],"machaqway":["campo",67360,15200],"puma":["campo",82560,11520],"qaraywa":["campo",94080,12960],"quwi":["campo",107040,12160],"taruka":["campo",119200,12960],"ukumari":["campo",132160,15040],"uwiha":["campo",147200,11520],"wikuña":["campo",158720,14240],"wiskacha":["campo",172960,12800]});
Object.assign(window.VOCES,{"kallana":["cocina",0,27520],"kuchuna":["cocina",27520,29120],"yanta":["cocina",56640,20376],"manka":["cocina",77016,25920],"maran":["cocina",102936,26080],"puku":["cocina",129016,20800],"qiru":["cocina",149816,23200],"quncha":["cocina",173016,20536],"upyana":["cocina",193552,18296],"wislla":["cocina",211848,25600],"wisllacha":["cocina",237448,29600]});
Object.assign(window.VOCES,{"allin chisi":["despedida",0,15200],"allinllachu":["despedida",15200,12800],"asllakama":["despedida",28000,16800],"huk punchawkama":["despedida",44800,17600],"huk watakama":["despedida",62400,17120],"imaynalla":["despedida",79520,15840],"llaqta masi":["despedida",95360,17600],"maymanta hamunki":["despedida",112960,21440],"minchakama":["despedida",134400,29120],"qaya watakama":["despedida",163520,25440],"qawakuspa purinki":["despedida",188960,24320],"sumaq punchaw kachun":["despedida",213280,26560],"sunquchay":["despedida",239840,16320]});
Object.assign(window.VOCES,{"yana":["colores",0,23896],"puka":["colores",23896,12480],"yuraq":["colores",36376,11200],"qillu":["colores",47576,13280],"qumir":["colores",60856,12320],"anqas":["colores",73176,12000],"uqi":["colores",85176,11200],"chumpi":["colores",96376,13760],"kulli":["colores",110136,12160],"puka qillu":["colores",122296,18560],"panti":["colores",140856,11520],"qusi":["colores",152376,10880]});
