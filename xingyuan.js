'use strict';
// 五语星渊 · 全方位语译引擎（离线、无依赖；UMD：浏览器 window.Xingyuan / Node module.exports）
// 同源词根 → 林栖语 / 熵寂语 / 轮回语 / 逻各斯语 / 混沌语 五种世界观语言；支持 8 种常用语言 + 5 种星渊语全向互译。
// 数据：{"lex":[{"id":"i","pos":"pron","root":"ma","nat":{"zh":"我","en":"I","ja":"私","ko":"나","fr":"je","de":"ich","es":"yo","ru":"я"},"stems":{"linqi":"mȧ","shangji":"mō","lunhui":"mā","hundun":"m∅"},"logos":"MA({x})","al_en":["me","my","mine"],"obj_en":"me"},{"id":"you","pos":"pron","root":"ta","nat":{"zh":"你","en":"you","ja":"あなた","ko":"너","fr":"tu","de":"du","es":"tú","ru":"ты"},"stems":{"linqi":"tȧ","shangji":"tō","lunhui":"tā","hundun":"t∅"},"logos":"TA({x})","al_en":["you","your","yours"],"obj_en":"you"},{"id":"he","pos":"pron","root":"ko","nat":{"zh":"他","en":"he","ja":"彼","ko":"그","fr":"il","de":"er","es":"él","ru":"он"},"stems":{"linqi":"ko","shangji":"kō","lunhui":"kō","hundun":"k"},"logos":"KO({x})","al_en":["him","his"],"obj_en":"him"},{"id":"she","pos":"pron","root":"sa","nat":{"zh":"她","en":"she","ja":"彼女","ko":"그녀","fr":"elle","de":"sie","es":"ella","ru":"она"},"stems":{"linqi":"sȧ","shangji":"sō","lunhui":"sā","hundun":"s∅"},"logos":"SA({x})","al_en":["her","hers"],"obj_en":"her"},{"id":"we","pos":"pron","root":"mi","nat":{"zh":"我们","en":"we","ja":"私たち","ko":"우리","fr":"nous","de":"wir","es":"nosotros","ru":"мы"},"stems":{"linqi":"mí","shangji":"mī","lunhui":"mī","hundun":"m"},"logos":"MI({x})","al_en":["us","our","ours"],"obj_en":"us"},{"id":"they","pos":"pron","root":"lu","nat":{"zh":"他们","en":"they","ja":"彼ら","ko":"그들","fr":"ils","de":"sie","es":"ellos","ru":"они"},"stems":{"linqi":"lu","shangji":"lū","lunhui":"lū","hundun":"l"},"logos":"LU({x})","al_en":["them","their","theirs"],"obj_en":"them"},{"id":"who","pos":"pron","root":"peta","nat":{"zh":"谁","en":"who","ja":"誰","ko":"누구","fr":"qui","de":"wer","es":"quién","ru":"кто"},"stems":{"linqi":"petȧ","shangji":"pētō","lunhui":"pētā","hundun":"p∅t"},"logos":"PETA({x})","al_en":["whom","whose"]},{"id":"what","pos":"pron","root":"mume","nat":{"zh":"什么","en":"what","ja":"何","ko":"무엇","fr":"quoi","de":"was","es":"qué","ru":"что"},"stems":{"linqi":"mume","shangji":"mūmē","lunhui":"mūmē","hundun":"m∝m"},"logos":"MUME({x})"},{"id":"one","pos":"num","root":"kinu","nat":{"zh":"一","en":"one","ja":"一","ko":"하나","fr":"un","de":"eins","es":"uno","ru":"один"},"stems":{"linqi":"kínu","shangji":"kīnū","lunhui":"kīnū","hundun":"k∝n"},"logos":"KINU({x})"},{"id":"two","pos":"num","root":"paka","nat":{"zh":"二","en":"two","ja":"二","ko":"둘","fr":"deux","de":"zwei","es":"dos","ru":"два"},"stems":{"linqi":"pȧka","shangji":"pōkō","lunhui":"pākā","hundun":"p∅k"},"logos":"PAKA({x})"},{"id":"three","pos":"num","root":"fuha","nat":{"zh":"三","en":"three","ja":"三","ko":"셋","fr":"trois","de":"drei","es":"tres","ru":"три"},"stems":{"linqi":"fuhȧ","shangji":"fūhō","lunhui":"fūhā","hundun":"f∝h"},"logos":"FUHA({x})"},{"id":"ten","pos":"num","root":"logo","nat":{"zh":"十","en":"ten","ja":"十","ko":"열","fr":"dix","de":"zehn","es":"diez","ru":"десять"},"stems":{"linqi":"logo","shangji":"lōgō","lunhui":"lōgō","hundun":"l∝g"},"logos":"LOGO({x})"},{"id":"life","pos":"n","root":"pipu","nat":{"zh":"生命","en":"life","ja":"生命","ko":"생명","fr":"vie","de":"Leben","es":"vida","ru":"жизнь"},"stems":{"linqi":"pípu","shangji":"pīpū","lunhui":"pīpū","hundun":"p∝p"},"logos":"PIPU({x})","opp":"death","mass":true},{"id":"death","pos":"n","root":"supa","nat":{"zh":"死亡","en":"death","ja":"死","ko":"죽음","fr":"mort","de":"Tod","es":"muerte","ru":"смерть"},"stems":{"linqi":"supȧ","shangji":"sūpō","lunhui":"sūpā","hundun":"s∝p"},"logos":"SUPA({x})","opp":"life","mass":true},{"id":"tree","pos":"n","root":"tar","nat":{"zh":"树","en":"tree","ja":"木","ko":"나무","fr":"arbre","de":"Baum","es":"árbol","ru":"дерево"},"stems":{"linqi":"tȧr","shangji":"tōr","lunhui":"tār","hundun":"t∅r"},"logos":"TAR({x})","gloss_s":"朽木 / 骸骨"},{"id":"flower","pos":"n","root":"hafa","nat":{"zh":"花","en":"flower","ja":"花","ko":"꽃","fr":"fleur","de":"Blume","es":"flor","ru":"цветок"},"stems":{"linqi":"hȧfa","shangji":"hōfō","lunhui":"hāfā","hundun":"h∅f"},"logos":"HAFA({x})"},{"id":"forest","pos":"n","root":"relu","nat":{"zh":"森林","en":"forest","ja":"森","ko":"숲","fr":"forêt","de":"Wald","es":"bosque","ru":"лес"},"stems":{"linqi":"relu","shangji":"rēlū","lunhui":"rēlū","hundun":"r∅l"},"logos":"RELU({x})"},{"id":"water","pos":"n","root":"al","nat":{"zh":"水","en":"water","ja":"水","ko":"물","fr":"eau","de":"Wasser","es":"agua","ru":"вода"},"stems":{"linqi":"ȧl","shangji":"āl","lunhui":"āl","hundun":"∝l"},"logos":"AL({x})","gloss_s":"死水 / 毒液","mass":true},{"id":"fire","pos":"n","root":"kene","nat":{"zh":"火","en":"fire","ja":"火","ko":"불","fr":"feu","de":"Feuer","es":"fuego","ru":"огонь"},"stems":{"linqi":"kene","shangji":"kēnē","lunhui":"kēnē","hundun":"k∅n"},"logos":"KENE({x})","mass":true},{"id":"earth","pos":"n","root":"bime","nat":{"zh":"大地","en":"earth","ja":"大地","ko":"땅","fr":"terre","de":"Erde","es":"tierra","ru":"земля"},"stems":{"linqi":"bíme","shangji":"bīmē","lunhui":"bīmē","hundun":"b∝m"},"logos":"BIME({x})"},{"id":"sky","pos":"n","root":"sote","nat":{"zh":"天空","en":"sky","ja":"空","ko":"하늘","fr":"ciel","de":"Himmel","es":"cielo","ru":"небо"},"stems":{"linqi":"sote","shangji":"sōtē","lunhui":"sōtē","hundun":"s∝t"},"logos":"SOTE({x})"},{"id":"sun","pos":"n","root":"gahe","nat":{"zh":"太阳","en":"sun","ja":"太陽","ko":"해","fr":"soleil","de":"Sonne","es":"sol","ru":"солнце"},"stems":{"linqi":"gȧhe","shangji":"gōhē","lunhui":"gāhē","hundun":"g∅h"},"logos":"GAHE({x})"},{"id":"moon","pos":"n","root":"rime","nat":{"zh":"月亮","en":"moon","ja":"月","ko":"달","fr":"lune","de":"Mond","es":"luna","ru":"луна"},"stems":{"linqi":"ríme","shangji":"rīmē","lunhui":"rīmē","hundun":"r∝m"},"logos":"RIME({x})"},{"id":"star","pos":"n","root":"gafa","nat":{"zh":"星星","en":"star","ja":"星","ko":"별","fr":"étoile","de":"Stern","es":"estrella","ru":"звезда"},"stems":{"linqi":"gȧfa","shangji":"gōfō","lunhui":"gāfā","hundun":"g∅f"},"logos":"GAFA({x})"},{"id":"starlight","pos":"n","root":"silme","nat":{"zh":"星光","en":"starlight","ja":"星光","ko":"별빛","fr":"lumière stellaire","de":"Sternenlicht","es":"luz estelar","ru":"звёздный свет"},"stems":{"linqi":"silme","shangji":"sīlme","lunhui":"sīlme","hundun":"s∝lm"},"logos":"SIL({x})","gloss_s":"黑暗","mass":true},{"id":"light","pos":"n","root":"funa","nat":{"zh":"光明","en":"light","ja":"光","ko":"빛","fr":"lumière","de":"Licht","es":"luz","ru":"свет"},"stems":{"linqi":"funȧ","shangji":"fūnō","lunhui":"fūnā","hundun":"f∝n"},"logos":"FUNA({x})","opp":"darkness","mass":true},{"id":"darkness","pos":"n","root":"dosi","nat":{"zh":"黑暗","en":"darkness","ja":"闇","ko":"어둠","fr":"obscurité","de":"Dunkelheit","es":"oscuridad","ru":"тьма"},"stems":{"linqi":"dosí","shangji":"dōsī","lunhui":"dōsī","hundun":"d∝s"},"logos":"DOSI({x})","opp":"light","mass":true},{"id":"wind","pos":"n","root":"nubo","nat":{"zh":"风","en":"wind","ja":"風","ko":"바람","fr":"vent","de":"Wind","es":"viento","ru":"ветер"},"stems":{"linqi":"nubo","shangji":"nūbō","lunhui":"nūbō","hundun":"n∝b"},"logos":"NUBO({x})","mass":true},{"id":"rain","pos":"n","root":"riva","nat":{"zh":"雨","en":"rain","ja":"雨","ko":"비","fr":"pluie","de":"Regen","es":"lluvia","ru":"дождь"},"stems":{"linqi":"rívȧ","shangji":"rīvō","lunhui":"rīvā","hundun":"r∝v"},"logos":"RIVA({x})","mass":true},{"id":"mountain","pos":"n","root":"zobo","nat":{"zh":"山","en":"mountain","ja":"山","ko":"산","fr":"montagne","de":"Berg","es":"montaña","ru":"гора"},"stems":{"linqi":"zobo","shangji":"zōbō","lunhui":"zōbō","hundun":"z∝b"},"logos":"ZOBO({x})"},{"id":"river","pos":"n","root":"rifo","nat":{"zh":"河","en":"river","ja":"川","ko":"강","fr":"rivière","de":"Fluss","es":"río","ru":"река"},"stems":{"linqi":"rífo","shangji":"rīfō","lunhui":"rīfō","hundun":"r∝f"},"logos":"RIFO({x})"},{"id":"sea","pos":"n","root":"runo","nat":{"zh":"海","en":"sea","ja":"海","ko":"바다","fr":"mer","de":"Meer","es":"mar","ru":"море"},"stems":{"linqi":"runo","shangji":"rūnō","lunhui":"rūnō","hundun":"r∝n"},"logos":"RUNO({x})"},{"id":"home","pos":"n","root":"zogo","nat":{"zh":"家","en":"home","ja":"家","ko":"집","fr":"maison","de":"Haus","es":"casa","ru":"дом"},"stems":{"linqi":"zogo","shangji":"zōgō","lunhui":"zōgō","hundun":"z∝g"},"logos":"ZOGO({x})"},{"id":"world","pos":"n","root":"dira","nat":{"zh":"世界","en":"world","ja":"世界","ko":"세계","fr":"monde","de":"Welt","es":"mundo","ru":"мир"},"stems":{"linqi":"dírȧ","shangji":"dīrō","lunhui":"dīrā","hundun":"d∝r"},"logos":"DIRA({x})"},{"id":"time","pos":"n","root":"pede","nat":{"zh":"时间","en":"time","ja":"時間","ko":"시간","fr":"temps","de":"Zeit","es":"tiempo","ru":"время"},"stems":{"linqi":"pede","shangji":"pēdē","lunhui":"pēdē","hundun":"p∅d"},"logos":"PEDE({x})","mass":true},{"id":"day","pos":"n","root":"huzi","nat":{"zh":"白天","en":"day","ja":"昼","ko":"낮","fr":"jour","de":"Tag","es":"día","ru":"день"},"stems":{"linqi":"huzí","shangji":"hūzī","lunhui":"hūzī","hundun":"h∝z"},"logos":"HUZI({x})","opp":"night"},{"id":"night","pos":"n","root":"sufa","nat":{"zh":"夜晚","en":"night","ja":"夜","ko":"밤","fr":"nuit","de":"Nacht","es":"noche","ru":"ночь"},"stems":{"linqi":"sufȧ","shangji":"sūfō","lunhui":"sūfā","hundun":"s∝f"},"logos":"SUFA({x})","opp":"day"},{"id":"year","pos":"n","root":"koku","nat":{"zh":"年","en":"year","ja":"年","ko":"해","fr":"année","de":"Jahr","es":"año","ru":"год"},"stems":{"linqi":"koku","shangji":"kōkū","lunhui":"kōkū","hundun":"k∝k"},"logos":"KOKU({x})"},{"id":"weather","pos":"n","root":"zatu","nat":{"zh":"天气","en":"weather","ja":"天気","ko":"날씨","fr":"temps","de":"Wetter","es":"tiempo","ru":"погода"},"stems":{"linqi":"zȧtu","shangji":"zōtū","lunhui":"zātū","hundun":"z∅t"},"logos":"ZATU({x})"},{"id":"abyss","pos":"n","root":"refa","nat":{"zh":"深渊","en":"abyss","ja":"深淵","ko":"심연","fr":"abîme","de":"Abgrund","es":"abismo","ru":"бездна"},"stems":{"linqi":"refȧ","shangji":"rēfō","lunhui":"rēfā","hundun":"r∅f"},"logos":"REFA({x})"},{"id":"universe","pos":"n","root":"vivo","nat":{"zh":"宇宙","en":"universe","ja":"宇宙","ko":"우주","fr":"univers","de":"Universum","es":"universo","ru":"вселенная"},"stems":{"linqi":"vívo","shangji":"vīvō","lunhui":"vīvō","hundun":"v∝v"},"logos":"VIVO({x})"},{"id":"origin","pos":"n","root":"roti","nat":{"zh":"起源","en":"origin","ja":"起源","ko":"기원","fr":"origine","de":"Ursprung","es":"origen","ru":"происхождение"},"stems":{"linqi":"rotí","shangji":"rōtī","lunhui":"rōtī","hundun":"r∝t"},"logos":"ROTI({x})"},{"id":"order","pos":"n","root":"dika","nat":{"zh":"秩序","en":"order","ja":"秩序","ko":"질서","fr":"ordre","de":"Ordnung","es":"orden","ru":"порядок"},"stems":{"linqi":"díkȧ","shangji":"dīkō","lunhui":"dīkā","hundun":"d∝k"},"logos":"DIKA({x})","mass":true},{"id":"chaos","pos":"n","root":"maza","nat":{"zh":"混沌","en":"chaos","ja":"混沌","ko":"혼돈","fr":"chaos","de":"Chaos","es":"caos","ru":"хаос"},"stems":{"linqi":"mȧza","shangji":"mōzō","lunhui":"māzā","hundun":"m∅z"},"logos":"MAZA({x})","mass":true},{"id":"logic","pos":"n","root":"muke","nat":{"zh":"逻辑","en":"logic","ja":"論理","ko":"논리","fr":"logique","de":"Logik","es":"lógica","ru":"логика"},"stems":{"linqi":"muke","shangji":"mūkē","lunhui":"mūkē","hundun":"m∝k"},"logos":"MUKE({x})","mass":true},{"id":"soul","pos":"n","root":"zono","nat":{"zh":"灵魂","en":"soul","ja":"魂","ko":"영혼","fr":"âme","de":"Seele","es":"alma","ru":"душа"},"stems":{"linqi":"zono","shangji":"zōnō","lunhui":"zōnō","hundun":"z∝n"},"logos":"ZONO({x})"},{"id":"heart","pos":"n","root":"tuti","nat":{"zh":"心","en":"heart","ja":"心","ko":"마음","fr":"cœur","de":"Herz","es":"corazón","ru":"сердце"},"stems":{"linqi":"tutí","shangji":"tūtī","lunhui":"tūtī","hundun":"t∝t"},"logos":"TUTI({x})"},{"id":"dream","pos":"n","root":"hunu","nat":{"zh":"梦","en":"dream","ja":"夢","ko":"꿈","fr":"rêve","de":"Traum","es":"sueño","ru":"мечта"},"stems":{"linqi":"hunu","shangji":"hūnū","lunhui":"hūnū","hundun":"h∝n"},"logos":"HUNU({x})"},{"id":"hope","pos":"n","root":"vani","nat":{"zh":"希望","en":"hope","ja":"希望","ko":"희망","fr":"espoir","de":"Hoffnung","es":"esperanza","ru":"надежда"},"stems":{"linqi":"vȧní","shangji":"vōnī","lunhui":"vānī","hundun":"v∅n"},"logos":"VANI({x})","mass":true},{"id":"peace","pos":"n","root":"muli","nat":{"zh":"和平","en":"peace","ja":"平和","ko":"평화","fr":"paix","de":"Frieden","es":"paz","ru":"мир"},"stems":{"linqi":"mulí","shangji":"mūlī","lunhui":"mūlī","hundun":"m∝l"},"logos":"MULI({x})","opp":"war","mass":true},{"id":"war","pos":"n","root":"gone","nat":{"zh":"战争","en":"war","ja":"戦争","ko":"전쟁","fr":"guerre","de":"Krieg","es":"guerra","ru":"война"},"stems":{"linqi":"gone","shangji":"gōnē","lunhui":"gōnē","hundun":"g∝n"},"logos":"GONE({x})","opp":"peace","mass":true},{"id":"freedom","pos":"n","root":"lemu","nat":{"zh":"自由","en":"freedom","ja":"自由","ko":"자유","fr":"liberté","de":"Freiheit","es":"libertad","ru":"свобода"},"stems":{"linqi":"lemu","shangji":"lēmū","lunhui":"lēmū","hundun":"l∅m"},"logos":"LEMU({x})","mass":true},{"id":"truth","pos":"n","root":"dumi","nat":{"zh":"真理","en":"truth","ja":"真理","ko":"진리","fr":"vérité","de":"Wahrheit","es":"verdad","ru":"истина"},"stems":{"linqi":"dumí","shangji":"dūmī","lunhui":"dūmī","hundun":"d∝m"},"logos":"DUMI({x})","mass":true},{"id":"knowledge","pos":"n","root":"pepo","nat":{"zh":"知识","en":"knowledge","ja":"知識","ko":"지식","fr":"savoir","de":"Wissen","es":"conocimiento","ru":"знание"},"stems":{"linqi":"pepo","shangji":"pēpō","lunhui":"pēpō","hundun":"p∅p"},"logos":"PEPO({x})","mass":true},{"id":"wisdom","pos":"n","root":"boti","nat":{"zh":"智慧","en":"wisdom","ja":"知恵","ko":"지혜","fr":"sagesse","de":"Weisheit","es":"sabiduría","ru":"мудрость"},"stems":{"linqi":"botí","shangji":"bōtī","lunhui":"bōtī","hundun":"b∝t"},"logos":"BOTI({x})","mass":true},{"id":"word","pos":"n","root":"ruha","nat":{"zh":"词语","en":"word","ja":"言葉","ko":"단어","fr":"mot","de":"Wort","es":"palabra","ru":"слово"},"stems":{"linqi":"ruhȧ","shangji":"rūhō","lunhui":"rūhā","hundun":"r∝h"},"logos":"RUHA({x})"},{"id":"language","pos":"n","root":"mebe","nat":{"zh":"语言","en":"language","ja":"言語","ko":"언어","fr":"langue","de":"Sprache","es":"lengua","ru":"язык"},"stems":{"linqi":"mebe","shangji":"mēbē","lunhui":"mēbē","hundun":"m∅b"},"logos":"MEBE({x})"},{"id":"name","pos":"n","root":"fahu","nat":{"zh":"名字","en":"name","ja":"名前","ko":"이름","fr":"nom","de":"Name","es":"nombre","ru":"имя"},"stems":{"linqi":"fȧhu","shangji":"fōhū","lunhui":"fāhū","hundun":"f∅h"},"logos":"FAHU({x})"},{"id":"book","pos":"n","root":"naba","nat":{"zh":"书","en":"book","ja":"本","ko":"책","fr":"livre","de":"Buch","es":"libro","ru":"книга"},"stems":{"linqi":"nȧba","shangji":"nōbō","lunhui":"nābā","hundun":"n∅b"},"logos":"NABA({x})"},{"id":"story","pos":"n","root":"kohu","nat":{"zh":"故事","en":"story","ja":"物語","ko":"이야기","fr":"histoire","de":"Geschichte","es":"historia","ru":"история"},"stems":{"linqi":"kohu","shangji":"kōhū","lunhui":"kōhū","hundun":"k∝h"},"logos":"KOHU({x})"},{"id":"friend","pos":"n","root":"deto","nat":{"zh":"朋友","en":"friend","ja":"友達","ko":"친구","fr":"ami","de":"Freund","es":"amigo","ru":"друг"},"stems":{"linqi":"deto","shangji":"dētō","lunhui":"dētō","hundun":"d∅t"},"logos":"DETO({x})"},{"id":"family","pos":"n","root":"bovu","nat":{"zh":"家庭","en":"family","ja":"家族","ko":"가족","fr":"famille","de":"Familie","es":"familia","ru":"семья"},"stems":{"linqi":"bovu","shangji":"bōvū","lunhui":"bōvū","hundun":"b∝v"},"logos":"BOVU({x})"},{"id":"child","pos":"n","root":"vuzi","nat":{"zh":"孩子","en":"child","ja":"子供","ko":"아이","fr":"enfant","de":"Kind","es":"niño","ru":"ребёнок"},"stems":{"linqi":"vuzí","shangji":"vūzī","lunhui":"vūzī","hundun":"v∝z"},"logos":"VUZI({x})"},{"id":"person","pos":"n","root":"kamo","nat":{"zh":"人","en":"person","ja":"人","ko":"사람","fr":"personne","de":"Person","es":"persona","ru":"человек"},"stems":{"linqi":"kȧmo","shangji":"kōmō","lunhui":"kāmō","hundun":"k∅m"},"logos":"KAMO({x})"},{"id":"bird","pos":"n","root":"nevu","nat":{"zh":"鸟","en":"bird","ja":"鳥","ko":"새","fr":"oiseau","de":"Vogel","es":"pájaro","ru":"птица"},"stems":{"linqi":"nevu","shangji":"nēvū","lunhui":"nēvū","hundun":"n∅v"},"logos":"NEVU({x})"},{"id":"cat","pos":"n","root":"lima","nat":{"zh":"猫","en":"cat","ja":"猫","ko":"고양이","fr":"chat","de":"Katze","es":"gato","ru":"кошка"},"stems":{"linqi":"límȧ","shangji":"līmō","lunhui":"līmā","hundun":"l∝m"},"logos":"LIMA({x})"},{"id":"dog","pos":"n","root":"vati","nat":{"zh":"狗","en":"dog","ja":"犬","ko":"개","fr":"chien","de":"Hund","es":"perro","ru":"собака"},"stems":{"linqi":"vȧtí","shangji":"vōtī","lunhui":"vātī","hundun":"v∅t"},"logos":"VATI({x})"},{"id":"fish","pos":"n","root":"badu","nat":{"zh":"鱼","en":"fish","ja":"魚","ko":"물고기","fr":"poisson","de":"Fisch","es":"pez","ru":"рыба"},"stems":{"linqi":"bȧdu","shangji":"bōdū","lunhui":"bādū","hundun":"b∅d"},"logos":"BADU({x})"},{"id":"food","pos":"n","root":"ludo","nat":{"zh":"食物","en":"food","ja":"食べ物","ko":"음식","fr":"nourriture","de":"Essen","es":"comida","ru":"еда"},"stems":{"linqi":"ludo","shangji":"lūdō","lunhui":"lūdō","hundun":"l∝d"},"logos":"LUDO({x})","mass":true},{"id":"eye","pos":"n","root":"pudo","nat":{"zh":"眼睛","en":"eye","ja":"目","ko":"눈","fr":"œil","de":"Auge","es":"ojo","ru":"глаз"},"stems":{"linqi":"pudo","shangji":"pūdō","lunhui":"pūdō","hundun":"p∝d"},"logos":"PUDO({x})"},{"id":"hand","pos":"n","root":"zaru","nat":{"zh":"手","en":"hand","ja":"手","ko":"손","fr":"main","de":"Hand","es":"mano","ru":"рука"},"stems":{"linqi":"zȧru","shangji":"zōrū","lunhui":"zārū","hundun":"z∅r"},"logos":"ZARU({x})"},{"id":"head","pos":"n","root":"ramo","nat":{"zh":"头","en":"head","ja":"頭","ko":"머리","fr":"tête","de":"Kopf","es":"cabeza","ru":"голова"},"stems":{"linqi":"rȧmo","shangji":"rōmō","lunhui":"rāmō","hundun":"r∅m"},"logos":"RAMO({x})"},{"id":"body","pos":"n","root":"suze","nat":{"zh":"身体","en":"body","ja":"体","ko":"몸","fr":"corps","de":"Körper","es":"cuerpo","ru":"тело"},"stems":{"linqi":"suze","shangji":"sūzē","lunhui":"sūzē","hundun":"s∝z"},"logos":"SUZE({x})"},{"id":"mind","pos":"n","root":"hera","nat":{"zh":"心智","en":"mind","ja":"精神","ko":"마음","fr":"esprit","de":"Geist","es":"mente","ru":"ум"},"stems":{"linqi":"herȧ","shangji":"hērō","lunhui":"hērā","hundun":"h∅r"},"logos":"HERA({x})"},{"id":"school","pos":"n","root":"toso","nat":{"zh":"学校","en":"school","ja":"学校","ko":"학교","fr":"école","de":"Schule","es":"escuela","ru":"школа"},"stems":{"linqi":"toso","shangji":"tōsō","lunhui":"tōsō","hundun":"t∝s"},"logos":"TOSO({x})"},{"id":"teacher","pos":"n","root":"keko","nat":{"zh":"老师","en":"teacher","ja":"先生","ko":"선생님","fr":"professeur","de":"Lehrer","es":"profesor","ru":"учитель"},"stems":{"linqi":"keko","shangji":"kēkō","lunhui":"kēkō","hundun":"k∅k"},"logos":"KEKO({x})"},{"id":"student","pos":"n","root":"sepen","nat":{"zh":"学生","en":"student","ja":"学生","ko":"학생","fr":"élève","de":"Student","es":"estudiante","ru":"студент"},"stems":{"linqi":"sepen","shangji":"sēpēn","lunhui":"sēpēn","hundun":"s∅p∝n"},"logos":"SEPEN({x})"},{"id":"power","pos":"n","root":"vuse","nat":{"zh":"力量","en":"power","ja":"力","ko":"힘","fr":"pouvoir","de":"Kraft","es":"poder","ru":"сила"},"stems":{"linqi":"vuse","shangji":"vūsē","lunhui":"vūsē","hundun":"v∝s"},"logos":"VUSE({x})","mass":true},{"id":"void","pos":"n","root":"ladu","nat":{"zh":"虚无","en":"void","ja":"虚無","ko":"공허","fr":"vide","de":"Leere","es":"vacío","ru":"пустота"},"stems":{"linqi":"lȧdu","shangji":"lōdū","lunhui":"lādū","hundun":"l∅d"},"logos":"LADU({x})","mass":true},{"id":"exist","pos":"v","root":"puko","nat":{"zh":"存在","en":"exist","ja":"存在する","ko":"존재하다","fr":"exister","de":"existieren","es":"existir","ru":"существовать"},"stems":{"linqi":"puko","shangji":"pūkō","lunhui":"pūkō","hundun":"p∝k"},"logos":"PUKO({x})","ongoing":true},{"id":"live","pos":"v","root":"fego","nat":{"zh":"活着","en":"live","ja":"生きる","ko":"살다","fr":"vivre","de":"leben","es":"vivir","ru":"жить"},"stems":{"linqi":"fego","shangji":"fēgō","lunhui":"fēgō","hundun":"f∅g"},"logos":"FEGO({x})","opp":"die","ongoing":true},{"id":"die","pos":"v","root":"puto","nat":{"zh":"死亡","en":"die","ja":"死ぬ","ko":"죽다","fr":"mourir","de":"sterben","es":"morir","ru":"умирать"},"stems":{"linqi":"puto","shangji":"pūtō","lunhui":"pūtō","hundun":"p∝t"},"logos":"PUTO({x})","opp":"live"},{"id":"grow","pos":"v","root":"wel","nat":{"zh":"生长","en":"grow","ja":"育つ","ko":"자라다","fr":"grandir","de":"wachsen","es":"crecer","ru":"расти"},"stems":{"linqi":"wel","shangji":"wel","lunhui":"wēl","hundun":"w∝l"},"logos":"ΔΨ({x})>0","opp":"decay","gloss_s":"剥落 / 衰退","ongoing":true},{"id":"decay","pos":"v","root":"line","nat":{"zh":"衰败","en":"decay","ja":"朽ちる","ko":"쇠하다","fr":"se dégrader","de":"verfallen","es":"decaer","ru":"разрушаться"},"stems":{"linqi":"líne","shangji":"līnē","lunhui":"līnē","hundun":"l∝n"},"logos":"ΔΨ({x})<0","opp":"grow","ongoing":true},{"id":"change","pos":"v","root":"ragu","nat":{"zh":"变化","en":"change","ja":"変わる","ko":"변하다","fr":"changer","de":"sich verändern","es":"cambiar","ru":"меняться"},"stems":{"linqi":"rȧgu","shangji":"rōgū","lunhui":"rāgū","hundun":"r∅g"},"logos":"RAGU({x})","ongoing":true},{"id":"return","pos":"v","root":"talra","nat":{"zh":"回归","en":"return","ja":"帰る","ko":"돌아오다","fr":"revenir","de":"zurückkehren","es":"regresar","ru":"возвращаться"},"stems":{"linqi":"talȧr","shangji":"tālōr","lunhui":"tālār","hundun":"t∝lr"},"logos":"VEC({x})","gloss_s":"永远放逐","ongoing":true},{"id":"move","pos":"v","root":"nura","nat":{"zh":"移动","en":"move","ja":"動く","ko":"움직이다","fr":"bouger","de":"sich bewegen","es":"moverse","ru":"двигаться"},"stems":{"linqi":"nurȧ","shangji":"nūrō","lunhui":"nūrā","hundun":"n∝r"},"logos":"NURA({x})","ongoing":true},{"id":"flow","pos":"v","root":"hlora","nat":{"zh":"流动","en":"flow","ja":"流れる","ko":"흐르다","fr":"couler","de":"fließen","es":"fluir","ru":"течь"},"stems":{"linqi":"hlora","shangji":"hlōrō","lunhui":"hlōrā","hundun":"hl∝r"},"logos":"FLOW({x})","ongoing":true},{"id":"shine","pos":"v","root":"roze","nat":{"zh":"闪耀","en":"shine","ja":"輝く","ko":"빛나다","fr":"briller","de":"scheinen","es":"brillar","ru":"сиять"},"stems":{"linqi":"roze","shangji":"rōzē","lunhui":"rōzē","hundun":"r∝z"},"logos":"ROZE({x})","ongoing":true},{"id":"see","pos":"v","root":"bose","nat":{"zh":"看见","en":"see","ja":"見る","ko":"보다","fr":"voir","de":"sehen","es":"ver","ru":"видеть"},"stems":{"linqi":"bose","shangji":"bōsē","lunhui":"bōsē","hundun":"b∝s"},"logos":"BOSE({x},{y})","trans":true},{"id":"speak","pos":"v","root":"fofi","nat":{"zh":"说","en":"speak","ja":"話す","ko":"말하다","fr":"parler","de":"sprechen","es":"hablar","ru":"говорить"},"stems":{"linqi":"fofí","shangji":"fōfī","lunhui":"fōfī","hundun":"f∝f"},"logos":"FOFI({x},{y})","trans":true},{"id":"read","pos":"v","root":"fopa","nat":{"zh":"阅读","en":"read","ja":"読む","ko":"읽다","fr":"lire","de":"lesen","es":"leer","ru":"читать"},"stems":{"linqi":"fopȧ","shangji":"fōpō","lunhui":"fōpā","hundun":"f∝p"},"logos":"FOPA({x},{y})","trans":true},{"id":"write","pos":"v","root":"hesi","nat":{"zh":"写","en":"write","ja":"書く","ko":"쓰다","fr":"écrire","de":"schreiben","es":"escribir","ru":"писать"},"stems":{"linqi":"hesí","shangji":"hēsī","lunhui":"hēsī","hundun":"h∅s"},"logos":"HESI({x},{y})","trans":true},{"id":"learn","pos":"v","root":"goke","nat":{"zh":"学习","en":"learn","ja":"学ぶ","ko":"배우다","fr":"apprendre","de":"lernen","es":"aprender","ru":"учиться"},"stems":{"linqi":"goke","shangji":"gōkē","lunhui":"gōkē","hundun":"g∝k"},"logos":"GOKE({x},{y})","trans":true},{"id":"know","pos":"v","root":"ziti","nat":{"zh":"知道","en":"know","ja":"知る","ko":"알다","fr":"savoir","de":"wissen","es":"saber","ru":"знать"},"stems":{"linqi":"zíti","shangji":"zītī","lunhui":"zītī","hundun":"z∝t"},"logos":"ZITI({x},{y})","trans":true},{"id":"think","pos":"v","root":"movu","nat":{"zh":"思考","en":"think","ja":"考える","ko":"생각하다","fr":"penser","de":"denken","es":"pensar","ru":"думать"},"stems":{"linqi":"movu","shangji":"mōvū","lunhui":"mōvū","hundun":"m∝v"},"logos":"MOVU({x})"},{"id":"understand","pos":"v","root":"nohe","nat":{"zh":"理解","en":"understand","ja":"理解する","ko":"이해하다","fr":"comprendre","de":"verstehen","es":"entender","ru":"понимать"},"stems":{"linqi":"nohe","shangji":"nōhē","lunhui":"nōhē","hundun":"n∝h"},"logos":"NOHE({x},{y})","trans":true},{"id":"love","pos":"v","root":"nola","nat":{"zh":"爱","en":"love","ja":"愛する","ko":"사랑하다","fr":"aimer","de":"lieben","es":"amar","ru":"любить"},"stems":{"linqi":"nolȧ","shangji":"nōlō","lunhui":"nōlā","hundun":"n∝l"},"logos":"NOLA({x},{y})","trans":true},{"id":"want","pos":"v","root":"bala","nat":{"zh":"想要","en":"want","ja":"望む","ko":"원하다","fr":"vouloir","de":"wollen","es":"querer","ru":"хотеть"},"stems":{"linqi":"bȧla","shangji":"bōlō","lunhui":"bālā","hundun":"b∅l"},"logos":"BALA({x},{y})","trans":true},{"id":"need","pos":"v","root":"feta","nat":{"zh":"需要","en":"need","ja":"必要とする","ko":"필요하다","fr":"avoir besoin de","de":"brauchen","es":"necesitar","ru":"нуждаться"},"stems":{"linqi":"fetȧ","shangji":"fētō","lunhui":"fētā","hundun":"f∅t"},"logos":"FETA({x},{y})","trans":true},{"id":"give","pos":"v","root":"kifi","nat":{"zh":"给予","en":"give","ja":"与える","ko":"주다","fr":"donner","de":"geben","es":"dar","ru":"давать"},"stems":{"linqi":"kífi","shangji":"kīfī","lunhui":"kīfī","hundun":"k∝f"},"logos":"KIFI({x},{y})","opp":"take","trans":true},{"id":"take","pos":"v","root":"halo","nat":{"zh":"拿","en":"take","ja":"取る","ko":"가져가다","fr":"prendre","de":"nehmen","es":"tomar","ru":"брать"},"stems":{"linqi":"hȧlo","shangji":"hōlō","lunhui":"hālō","hundun":"h∅l"},"logos":"HALO({x},{y})","opp":"give","trans":true},{"id":"make","pos":"v","root":"niti","nat":{"zh":"制作","en":"make","ja":"作る","ko":"만들다","fr":"faire","de":"machen","es":"hacer","ru":"делать"},"stems":{"linqi":"níti","shangji":"nītī","lunhui":"nītī","hundun":"n∝t"},"logos":"NITI({x},{y})","trans":true},{"id":"create","pos":"v","root":"hato","nat":{"zh":"创造","en":"create","ja":"創造する","ko":"창조하다","fr":"créer","de":"erschaffen","es":"crear","ru":"создавать"},"stems":{"linqi":"hȧto","shangji":"hōtō","lunhui":"hātō","hundun":"h∅t"},"logos":"HATO({x},{y})","opp":"destroy","trans":true},{"id":"destroy","pos":"v","root":"kumi","nat":{"zh":"毁灭","en":"destroy","ja":"破壊する","ko":"파괴하다","fr":"détruire","de":"zerstören","es":"destruir","ru":"разрушать"},"stems":{"linqi":"kumí","shangji":"kūmī","lunhui":"kūmī","hundun":"k∝m"},"logos":"KUMI({x},{y})","opp":"create","trans":true},{"id":"open","pos":"v","root":"gale","nat":{"zh":"打开","en":"open","ja":"開ける","ko":"열다","fr":"ouvrir","de":"öffnen","es":"abrir","ru":"открывать"},"stems":{"linqi":"gȧle","shangji":"gōlē","lunhui":"gālē","hundun":"g∅l"},"logos":"GALE({x},{y})","opp":"close","trans":true},{"id":"close","pos":"v","root":"sapu","nat":{"zh":"关闭","en":"close","ja":"閉じる","ko":"닫다","fr":"fermer","de":"schließen","es":"cerrar","ru":"закрывать"},"stems":{"linqi":"sȧpu","shangji":"sōpū","lunhui":"sāpū","hundun":"s∅p"},"logos":"SAPU({x},{y})","opp":"open","trans":true},{"id":"go","pos":"v","root":"bone","nat":{"zh":"去","en":"go","ja":"行く","ko":"가다","fr":"aller","de":"gehen","es":"ir","ru":"идти"},"stems":{"linqi":"bone","shangji":"bōnē","lunhui":"bōnē","hundun":"b∝n"},"logos":"BONE({x})","opp":"come"},{"id":"come","pos":"v","root":"rano","nat":{"zh":"来","en":"come","ja":"来る","ko":"오다","fr":"venir","de":"kommen","es":"venir","ru":"приходить"},"stems":{"linqi":"rȧno","shangji":"rōnō","lunhui":"rānō","hundun":"r∅n"},"logos":"RANO({x})","opp":"go"},{"id":"walk","pos":"v","root":"numi","nat":{"zh":"走","en":"walk","ja":"歩く","ko":"걷다","fr":"marcher","de":"gehen","es":"caminar","ru":"ходить"},"stems":{"linqi":"numí","shangji":"nūmī","lunhui":"nūmī","hundun":"n∝m"},"logos":"NUMI({x})","ongoing":true},{"id":"run","pos":"v","root":"ruda","nat":{"zh":"跑","en":"run","ja":"走る","ko":"달리다","fr":"courir","de":"laufen","es":"correr","ru":"бегать"},"stems":{"linqi":"rudȧ","shangji":"rūdō","lunhui":"rūdā","hundun":"r∝d"},"logos":"RUDA({x})","ongoing":true},{"id":"fly","pos":"v","root":"raba","nat":{"zh":"飞","en":"fly","ja":"飛ぶ","ko":"날다","fr":"voler","de":"fliegen","es":"volar","ru":"летать"},"stems":{"linqi":"rȧba","shangji":"rōbō","lunhui":"rābā","hundun":"r∅b"},"logos":"RABA({x})","ongoing":true},{"id":"eat","pos":"v","root":"redo","nat":{"zh":"吃","en":"eat","ja":"食べる","ko":"먹다","fr":"manger","de":"essen","es":"comer","ru":"есть"},"stems":{"linqi":"redo","shangji":"rēdō","lunhui":"rēdō","hundun":"r∅d"},"logos":"REDO({x},{y})","trans":true},{"id":"drink","pos":"v","root":"hoso","nat":{"zh":"喝","en":"drink","ja":"飲む","ko":"마시다","fr":"boire","de":"trinken","es":"beber","ru":"пить"},"stems":{"linqi":"hoso","shangji":"hōsō","lunhui":"hōsō","hundun":"h∝s"},"logos":"HOSO({x},{y})","trans":true},{"id":"sleep","pos":"v","root":"kasu","nat":{"zh":"睡觉","en":"sleep","ja":"眠る","ko":"자다","fr":"dormir","de":"schlafen","es":"dormir","ru":"спать"},"stems":{"linqi":"kȧsu","shangji":"kōsū","lunhui":"kāsū","hundun":"k∅s"},"logos":"KASU({x})"},{"id":"work","pos":"v","root":"hehi","nat":{"zh":"工作","en":"work","ja":"働く","ko":"일하다","fr":"travailler","de":"arbeiten","es":"trabajar","ru":"работать"},"stems":{"linqi":"hehí","shangji":"hēhī","lunhui":"hēhī","hundun":"h∅h"},"logos":"HEHI({x})","ongoing":true},{"id":"play","pos":"v","root":"vera","nat":{"zh":"玩","en":"play","ja":"遊ぶ","ko":"놀다","fr":"jouer","de":"spielen","es":"jugar","ru":"играть"},"stems":{"linqi":"verȧ","shangji":"vērō","lunhui":"vērā","hundun":"v∅r"},"logos":"VERA({x})","ongoing":true},{"id":"help","pos":"v","root":"fabe","nat":{"zh":"帮助","en":"help","ja":"助ける","ko":"돕다","fr":"aider","de":"helfen","es":"ayudar","ru":"помогать"},"stems":{"linqi":"fȧbe","shangji":"fōbē","lunhui":"fābē","hundun":"f∅b"},"logos":"FABE({x},{y})","trans":true},{"id":"find","pos":"v","root":"kaza","nat":{"zh":"找到","en":"find","ja":"見つける","ko":"찾다","fr":"trouver","de":"finden","es":"encontrar","ru":"находить"},"stems":{"linqi":"kȧza","shangji":"kōzō","lunhui":"kāzā","hundun":"k∅z"},"logos":"KAZA({x},{y})","trans":true},{"id":"search","pos":"v","root":"solu","nat":{"zh":"寻找","en":"search","ja":"探す","ko":"탐색하다","fr":"chercher","de":"suchen","es":"buscar","ru":"искать"},"stems":{"linqi":"solu","shangji":"sōlū","lunhui":"sōlū","hundun":"s∝l"},"logos":"SOLU({x},{y})","ongoing":true,"trans":true,"enprep":"for"},{"id":"wait","pos":"v","root":"dodig","nat":{"zh":"等待","en":"wait","ja":"待つ","ko":"기다리다","fr":"attendre","de":"warten","es":"esperar","ru":"ждать"},"stems":{"linqi":"dodíg","shangji":"dōdīg","lunhui":"dōdīg","hundun":"d∝d∝g"},"logos":"DODIG({x})","ongoing":true,"enprep":"for"},{"id":"use","pos":"v","root":"hika","nat":{"zh":"使用","en":"use","ja":"使う","ko":"사용하다","fr":"utiliser","de":"benutzen","es":"usar","ru":"использовать"},"stems":{"linqi":"híkȧ","shangji":"hīkō","lunhui":"hīkā","hundun":"h∝k"},"logos":"HIKA({x},{y})","trans":true},{"id":"remember","pos":"v","root":"lika","nat":{"zh":"记得","en":"remember","ja":"覚える","ko":"기억하다","fr":"se souvenir","de":"sich erinnern","es":"recordar","ru":"помнить"},"stems":{"linqi":"líkȧ","shangji":"līkō","lunhui":"līkā","hundun":"l∝k"},"logos":"LIKA({x},{y})","opp":"forget","trans":true},{"id":"forget","pos":"v","root":"nefo","nat":{"zh":"忘记","en":"forget","ja":"忘れる","ko":"잊다","fr":"oublier","de":"vergessen","es":"olvidar","ru":"забывать"},"stems":{"linqi":"nefo","shangji":"nēfō","lunhui":"nēfō","hundun":"n∅f"},"logos":"NEFO({x},{y})","opp":"remember","trans":true},{"id":"cycle","pos":"v","root":"tuhi","nat":{"zh":"循环","en":"cycle","ja":"循環する","ko":"순환하다","fr":"cycler","de":"kreisen","es":"ciclar","ru":"циклироваться"},"stems":{"linqi":"tuhí","shangji":"tūhī","lunhui":"tūhī","hundun":"t∝h"},"logos":"TUHI({x})","ongoing":true},{"id":"have","pos":"v","root":"lero","nat":{"zh":"有","en":"have","ja":"持つ","ko":"가지다","fr":"avoir","de":"haben","es":"tener","ru":"иметь"},"stems":{"linqi":"lero","shangji":"lērō","lunhui":"lērō","hundun":"l∅r"},"logos":"LERO({x},{y})","trans":true},{"id":"big","pos":"a","root":"zesi","nat":{"zh":"大","en":"big","ja":"大きい","ko":"큰","fr":"grand","de":"groß","es":"grande","ru":"большой"},"stems":{"linqi":"zesí","shangji":"zēsī","lunhui":"zēsī","hundun":"z∅s"},"logos":"ZESI({x})","opp":"small"},{"id":"small","pos":"a","root":"vudu","nat":{"zh":"小","en":"small","ja":"小さい","ko":"작은","fr":"petit","de":"klein","es":"pequeño","ru":"маленький"},"stems":{"linqi":"vudu","shangji":"vūdū","lunhui":"vūdū","hundun":"v∝d"},"logos":"VUDU({x})","opp":"big"},{"id":"good","pos":"a","root":"resi","nat":{"zh":"好","en":"good","ja":"良い","ko":"좋은","fr":"bon","de":"gut","es":"bueno","ru":"хороший"},"stems":{"linqi":"resí","shangji":"rēsī","lunhui":"rēsī","hundun":"r∅s"},"logos":"RESI({x})","opp":"bad"},{"id":"bad","pos":"a","root":"lili","nat":{"zh":"坏","en":"bad","ja":"悪い","ko":"나쁜","fr":"mauvais","de":"schlecht","es":"malo","ru":"плохой"},"stems":{"linqi":"líli","shangji":"līlī","lunhui":"līlī","hundun":"l∝l"},"logos":"LILI({x})","opp":"good"},{"id":"new","pos":"a","root":"gosa","nat":{"zh":"新","en":"new","ja":"新しい","ko":"새로운","fr":"nouveau","de":"neu","es":"nuevo","ru":"новый"},"stems":{"linqi":"gosȧ","shangji":"gōsō","lunhui":"gōsā","hundun":"g∝s"},"logos":"GOSA({x})","opp":"old"},{"id":"old","pos":"a","root":"nake","nat":{"zh":"旧","en":"old","ja":"古い","ko":"오래된","fr":"vieux","de":"alt","es":"viejo","ru":"старый"},"stems":{"linqi":"nȧke","shangji":"nōkē","lunhui":"nākē","hundun":"n∅k"},"logos":"NAKE({x})","opp":"new"},{"id":"beautiful","pos":"a","root":"bugu","nat":{"zh":"美","en":"beautiful","ja":"美しい","ko":"아름다운","fr":"beau","de":"schön","es":"hermoso","ru":"красивый"},"stems":{"linqi":"bugu","shangji":"būgū","lunhui":"būgū","hundun":"b∝g"},"logos":"BUGU({x})"},{"id":"bright","pos":"a","root":"tina","nat":{"zh":"明亮","en":"bright","ja":"明るい","ko":"밝은","fr":"lumineux","de":"hell","es":"brillante","ru":"яркий"},"stems":{"linqi":"tínȧ","shangji":"tīnō","lunhui":"tīnā","hundun":"t∝n"},"logos":"TINA({x})","opp":"dark"},{"id":"dark","pos":"a","root":"punu","nat":{"zh":"黑暗的","en":"dark","ja":"暗い","ko":"어두운","fr":"sombre","de":"dunkel","es":"oscuro","ru":"тёмный"},"stems":{"linqi":"punu","shangji":"pūnū","lunhui":"pūnū","hundun":"p∝n"},"logos":"PUNU({x})","opp":"bright"},{"id":"cold","pos":"a","root":"gaga","nat":{"zh":"冷","en":"cold","ja":"寒い","ko":"추운","fr":"froid","de":"kalt","es":"frío","ru":"холодный"},"stems":{"linqi":"gȧga","shangji":"gōgō","lunhui":"gāgā","hundun":"g∅g"},"logos":"GAGA({x})","opp":"warm"},{"id":"warm","pos":"a","root":"huri","nat":{"zh":"温暖","en":"warm","ja":"暖かい","ko":"따뜻한","fr":"chaud","de":"warm","es":"cálido","ru":"тёплый"},"stems":{"linqi":"hurí","shangji":"hūrī","lunhui":"hūrī","hundun":"h∝r"},"logos":"HURI({x})","opp":"cold"},{"id":"deep","pos":"a","root":"kopav","nat":{"zh":"深","en":"deep","ja":"深い","ko":"깊은","fr":"profond","de":"tief","es":"profundo","ru":"глубокий"},"stems":{"linqi":"kopȧv","shangji":"kōpōv","lunhui":"kōpāv","hundun":"k∝p∝v"},"logos":"KOPAV({x})"},{"id":"true","pos":"a","root":"gepe","nat":{"zh":"真实","en":"true","ja":"真実の","ko":"참된","fr":"vrai","de":"wahr","es":"verdadero","ru":"истинный"},"stems":{"linqi":"gepe","shangji":"gēpē","lunhui":"gēpē","hundun":"g∅p"},"logos":"GEPE({x})","opp":"false"},{"id":"false","pos":"a","root":"favo","nat":{"zh":"虚假","en":"false","ja":"偽りの","ko":"거짓의","fr":"faux","de":"falsch","es":"falso","ru":"ложный"},"stems":{"linqi":"fȧvo","shangji":"fōvō","lunhui":"fāvō","hundun":"f∅v"},"logos":"FAVO({x})","opp":"true"},{"id":"strong","pos":"a","root":"tamu","nat":{"zh":"强","en":"strong","ja":"強い","ko":"강한","fr":"fort","de":"stark","es":"fuerte","ru":"сильный"},"stems":{"linqi":"tȧmu","shangji":"tōmū","lunhui":"tāmū","hundun":"t∅m"},"logos":"TAMU({x})"},{"id":"quiet","pos":"a","root":"tete","nat":{"zh":"安静","en":"quiet","ja":"静かな","ko":"조용한","fr":"calme","de":"still","es":"silencioso","ru":"тихий"},"stems":{"linqi":"tete","shangji":"tētē","lunhui":"tētē","hundun":"t∅t"},"logos":"TETE({x})"},{"id":"fast","pos":"a","root":"hapu","nat":{"zh":"快","en":"fast","ja":"速い","ko":"빠른","fr":"rapide","de":"schnell","es":"rápido","ru":"быстрый"},"stems":{"linqi":"hȧpu","shangji":"hōpū","lunhui":"hāpū","hundun":"h∅p"},"logos":"HAPU({x})","opp":"slow"},{"id":"slow","pos":"a","root":"tuko","nat":{"zh":"慢","en":"slow","ja":"遅い","ko":"느린","fr":"lent","de":"langsam","es":"lento","ru":"медленный"},"stems":{"linqi":"tuko","shangji":"tūkō","lunhui":"tūkō","hundun":"t∝k"},"logos":"TUKO({x})","opp":"fast"},{"id":"happy","pos":"a","root":"vula","nat":{"zh":"快乐","en":"happy","ja":"嬉しい","ko":"행복한","fr":"heureux","de":"glücklich","es":"feliz","ru":"счастливый"},"stems":{"linqi":"vulȧ","shangji":"vūlō","lunhui":"vūlā","hundun":"v∝l"},"logos":"VULA({x})","opp":"sad"},{"id":"sad","pos":"a","root":"zumi","nat":{"zh":"悲伤","en":"sad","ja":"悲しい","ko":"슬픈","fr":"triste","de":"traurig","es":"triste","ru":"печальный"},"stems":{"linqi":"zumí","shangji":"zūmī","lunhui":"zūmī","hundun":"z∝m"},"logos":"ZUMI({x})","opp":"happy"},{"id":"peaceful","pos":"a","root":"bule","nat":{"zh":"和平的","en":"peaceful","ja":"平和な","ko":"평화로운","fr":"paisible","de":"friedlich","es":"pacífico","ru":"мирный"},"stems":{"linqi":"bule","shangji":"būlē","lunhui":"būlē","hundun":"b∝l"},"logos":"BULE({x})"},{"id":"free","pos":"a","root":"fafo","nat":{"zh":"自由的","en":"free","ja":"自由な","ko":"자유로운","fr":"libre","de":"frei","es":"libre","ru":"свободный"},"stems":{"linqi":"fȧfo","shangji":"fōfō","lunhui":"fāfō","hundun":"f∅f"},"logos":"FAFO({x})"},{"id":"eternal","pos":"a","root":"zufi","nat":{"zh":"永恒","en":"eternal","ja":"永遠の","ko":"영원한","fr":"éternel","de":"ewig","es":"eterno","ru":"вечный"},"stems":{"linqi":"zufí","shangji":"zūfī","lunhui":"zūfī","hundun":"z∝f"},"logos":"ZUFI({x})"},{"id":"full","pos":"a","root":"maku","nat":{"zh":"满","en":"full","ja":"満ちた","ko":"가득한","fr":"plein","de":"voll","es":"lleno","ru":"полный"},"stems":{"linqi":"mȧku","shangji":"mōkū","lunhui":"mākū","hundun":"m∅k"},"logos":"MAKU({x})","opp":"empty"},{"id":"empty","pos":"a","root":"kodu","nat":{"zh":"空","en":"empty","ja":"空の","ko":"빈","fr":"vide","de":"leer","es":"vacío","ru":"пустой"},"stems":{"linqi":"kodu","shangji":"kōdū","lunhui":"kōdū","hundun":"k∝d"},"logos":"KODU({x})","opp":"full"},{"id":"many","pos":"a","root":"mutu","nat":{"zh":"多","en":"many","ja":"多い","ko":"많은","fr":"nombreux","de":"viele","es":"muchos","ru":"много"},"stems":{"linqi":"mutu","shangji":"mūtū","lunhui":"mūtū","hundun":"m∝t"},"logos":"MUTU({x})"},{"id":"same","pos":"a","root":"seli","nat":{"zh":"相同","en":"same","ja":"同じ","ko":"같은","fr":"même","de":"gleich","es":"mismo","ru":"одинаковый"},"stems":{"linqi":"selí","shangji":"sēlī","lunhui":"sēlī","hundun":"s∅l"},"logos":"SELI({x})"},{"id":"very","pos":"adv","root":"gebu","nat":{"zh":"很","en":"very","ja":"とても","ko":"매우","fr":"très","de":"sehr","es":"muy","ru":"очень"},"stems":{"linqi":"gebu","shangji":"gēbū","lunhui":"gēbū","hundun":"g∅b"},"logos":"GEBU({x})"},{"id":"also","pos":"adv","root":"damo","nat":{"zh":"也","en":"also","ja":"も","ko":"또한","fr":"aussi","de":"auch","es":"también","ru":"тоже"},"stems":{"linqi":"dȧmo","shangji":"dōmō","lunhui":"dāmō","hundun":"d∅m"},"logos":"DAMO({x})"},{"id":"together","pos":"adv","root":"gezi","nat":{"zh":"一起","en":"together","ja":"一緒に","ko":"함께","fr":"ensemble","de":"zusammen","es":"juntos","ru":"вместе"},"stems":{"linqi":"gezí","shangji":"gēzī","lunhui":"gēzī","hundun":"g∅z"},"logos":"GEZI({x})"},{"id":"always","pos":"adv","root":"fese","nat":{"zh":"总是","en":"always","ja":"いつも","ko":"항상","fr":"toujours","de":"immer","es":"siempre","ru":"всегда"},"stems":{"linqi":"fese","shangji":"fēsē","lunhui":"fēsē","hundun":"f∅s"},"logos":"FESE({x})"},{"id":"never","pos":"adv","root":"lelo","nat":{"zh":"从不","en":"never","ja":"決して","ko":"결코","fr":"jamais","de":"nie","es":"nunca","ru":"никогда"},"stems":{"linqi":"lelo","shangji":"lēlō","lunhui":"lēlō","hundun":"l∅l"},"logos":"LELO({x})"},{"id":"again","pos":"adv","root":"laka","nat":{"zh":"再次","en":"again","ja":"再び","ko":"다시","fr":"encore","de":"wieder","es":"otra vez","ru":"снова"},"stems":{"linqi":"lȧka","shangji":"lōkō","lunhui":"lākā","hundun":"l∅k"},"logos":"LAKA({x})"},{"id":"only","pos":"adv","root":"zudi","nat":{"zh":"只","en":"only","ja":"だけ","ko":"만","fr":"seulement","de":"nur","es":"solo","ru":"только"},"stems":{"linqi":"zudí","shangji":"zūdī","lunhui":"zūdī","hundun":"z∝d"},"logos":"ZUDI({x})"},{"id":"today","pos":"adv","root":"melo","nat":{"zh":"今天","en":"today","ja":"今日","ko":"오늘","fr":"aujourd'hui","de":"heute","es":"hoy","ru":"сегодня"},"stems":{"linqi":"melo","shangji":"mēlō","lunhui":"mēlō","hundun":"m∅l"},"logos":"MELO({x})"},{"id":"tomorrow","pos":"adv","root":"simu","nat":{"zh":"明天","en":"tomorrow","ja":"明日","ko":"내일","fr":"demain","de":"morgen","es":"mañana","ru":"завтра"},"stems":{"linqi":"símu","shangji":"sīmū","lunhui":"sīmū","hundun":"s∝m"},"logos":"SIMU({x})"},{"id":"yesterday","pos":"adv","root":"maru","nat":{"zh":"昨天","en":"yesterday","ja":"昨日","ko":"어제","fr":"hier","de":"gestern","es":"ayer","ru":"вчера"},"stems":{"linqi":"mȧru","shangji":"mōrū","lunhui":"mārū","hundun":"m∅r"},"logos":"MARU({x})"},{"id":"now","pos":"adv","root":"kelig","nat":{"zh":"现在","en":"now","ja":"今","ko":"지금","fr":"maintenant","de":"jetzt","es":"ahora","ru":"сейчас"},"stems":{"linqi":"kelíg","shangji":"kēlīg","lunhui":"kēlīg","hundun":"k∅l∝g"},"logos":"KELIG({x})"},{"id":"here","pos":"adv","root":"luto","nat":{"zh":"这里","en":"here","ja":"ここ","ko":"여기","fr":"ici","de":"hier","es":"aquí","ru":"здесь"},"stems":{"linqi":"luto","shangji":"lūtō","lunhui":"lūtō","hundun":"l∝t"},"logos":"LUTO({x})"},{"id":"maybe","pos":"adv","root":"dari","nat":{"zh":"也许","en":"maybe","ja":"たぶん","ko":"아마","fr":"peut-être","de":"vielleicht","es":"quizás","ru":"может быть"},"stems":{"linqi":"dȧrí","shangji":"dōrī","lunhui":"dārī","hundun":"d∅r"},"logos":"DARI({x})"},{"id":"please","pos":"adv","root":"bure","nat":{"zh":"请","en":"please","ja":"お願いします","ko":"부탁합니다","fr":"s'il vous plaît","de":"bitte","es":"por favor","ru":"пожалуйста"},"stems":{"linqi":"bure","shangji":"būrē","lunhui":"būrē","hundun":"b∝r"},"logos":"BURE({x})"},{"id":"thanks","pos":"adv","root":"pizu","nat":{"zh":"谢谢","en":"thanks","ja":"ありがとう","ko":"감사합니다","fr":"merci","de":"danke","es":"gracias","ru":"спасибо"},"stems":{"linqi":"pízu","shangji":"pīzū","lunhui":"pīzū","hundun":"p∝z"},"logos":"PIZU({x})"},{"id":"hello","pos":"adv","root":"duhu","nat":{"zh":"你好","en":"hello","ja":"こんにちは","ko":"안녕하세요","fr":"bonjour","de":"hallo","es":"hola","ru":"привет"},"stems":{"linqi":"duhu","shangji":"dūhū","lunhui":"dūhū","hundun":"d∝h"},"logos":"DUHU({x})"},{"id":"goodbye","pos":"adv","root":"kipin","nat":{"zh":"再见","en":"goodbye","ja":"さようなら","ko":"안녕히 가세요","fr":"au revoir","de":"auf Wiedersehen","es":"adiós","ru":"до свидания"},"stems":{"linqi":"kípin","shangji":"kīpīn","lunhui":"kīpīn","hundun":"k∝p∝n"},"logos":"KIPIN({x})"},{"id":"yes","pos":"adv","root":"nipe","nat":{"zh":"是","en":"yes","ja":"はい","ko":"네","fr":"oui","de":"ja","es":"sí","ru":"да"},"stems":{"linqi":"nípe","shangji":"nīpē","lunhui":"nīpē","hundun":"n∝p"},"logos":"NIPE({x})"},{"id":"no","pos":"adv","root":"zafa","nat":{"zh":"不","en":"no","ja":"いいえ","ko":"아니요","fr":"non","de":"nein","es":"no","ru":"нет"},"stems":{"linqi":"zȧfa","shangji":"zōfō","lunhui":"zāfā","hundun":"z∅f"},"logos":"ZAFA({x})"},{"id":"sorry","pos":"adv","root":"bifi","nat":{"zh":"对不起","en":"sorry","ja":"ごめんなさい","ko":"죄송합니다","fr":"désolé","de":"Entschuldigung","es":"lo siento","ru":"извините"},"stems":{"linqi":"bífi","shangji":"bīfī","lunhui":"bīfī","hundun":"b∝f"},"logos":"BIFI({x})"},{"id":"all","pos":"adv","root":"ruri","nat":{"zh":"一切","en":"all","ja":"すべて","ko":"모든","fr":"tout","de":"alle","es":"todo","ru":"всё"},"stems":{"linqi":"rurí","shangji":"rūrī","lunhui":"rūrī","hundun":"r∝r"},"logos":"RURI({x})"},{"id":"minute","pos":"n","root":"liza","nat":{"zh":"分钟","en":"minute","ja":"分","ko":"분","fr":"minute","de":"Minute","es":"minuto","ru":"минута"},"stems":{"linqi":"lízȧ","shangji":"līzō","lunhui":"līzā","hundun":"l∝z"},"logos":"LIZA({x})"},{"id":"hour","pos":"n","root":"zulu","nat":{"zh":"小时","en":"hour","ja":"時","ko":"시","fr":"heure","de":"Stunde","es":"hora","ru":"час"},"stems":{"linqi":"zulu","shangji":"zūlū","lunhui":"zūlū","hundun":"z∝l"},"logos":"ZULU({x})"},{"id":"week","pos":"n","root":"guva","nat":{"zh":"周","en":"week","ja":"週","ko":"주","fr":"semaine","de":"Woche","es":"semana","ru":"неделя"},"stems":{"linqi":"guvȧ","shangji":"gūvō","lunhui":"gūvā","hundun":"g∝v"},"logos":"GUVA({x})"},{"id":"month","pos":"n","root":"live","nat":{"zh":"月份","en":"month","ja":"月","ko":"달","fr":"mois","de":"Monat","es":"mes","ru":"месяц"},"stems":{"linqi":"líve","shangji":"līvē","lunhui":"līvē","hundun":"l∝v"},"logos":"LIVE({x})"},{"id":"morning","pos":"n","root":"seki","nat":{"zh":"早晨","en":"morning","ja":"朝","ko":"아침","fr":"matin","de":"Morgen","es":"mañana","ru":"утро"},"stems":{"linqi":"sekí","shangji":"sēkī","lunhui":"sēkī","hundun":"s∅k"},"logos":"SEKI({x})"},{"id":"afternoon","pos":"n","root":"dopa","nat":{"zh":"下午","en":"afternoon","ja":"午後","ko":"오후","fr":"après-midi","de":"Nachmittag","es":"tarde","ru":"полдень"},"stems":{"linqi":"dopȧ","shangji":"dōpō","lunhui":"dōpā","hundun":"d∝p"},"logos":"DOPA({x})"},{"id":"evening","pos":"n","root":"zedo","nat":{"zh":"傍晚","en":"evening","ja":"夕方","ko":"저녁","fr":"soir","de":"Abend","es":"atardecer","ru":"вечер"},"stems":{"linqi":"zedo","shangji":"zēdō","lunhui":"zēdō","hundun":"z∅d"},"logos":"ZEDO({x})"},{"id":"season","pos":"n","root":"vube","nat":{"zh":"季节","en":"season","ja":"季節","ko":"계절","fr":"saison","de":"Jahreszeit","es":"estación","ru":"сезон"},"stems":{"linqi":"vube","shangji":"vūbē","lunhui":"vūbē","hundun":"v∝b"},"logos":"VUBE({x})"},{"id":"spring","pos":"n","root":"pevo","nat":{"zh":"春天","en":"spring","ja":"春","ko":"봄","fr":"printemps","de":"Frühling","es":"primavera","ru":"весна"},"stems":{"linqi":"pevo","shangji":"pēvō","lunhui":"pēvō","hundun":"p∅v"},"logos":"PEVO({x})"},{"id":"summer","pos":"n","root":"late","nat":{"zh":"夏天","en":"summer","ja":"夏","ko":"여름","fr":"été","de":"Sommer","es":"verano","ru":"лето"},"stems":{"linqi":"lȧte","shangji":"lōtē","lunhui":"lātē","hundun":"l∅t"},"logos":"LATE({x})"},{"id":"autumn","pos":"n","root":"paho","nat":{"zh":"秋天","en":"autumn","ja":"秋","ko":"가을","fr":"automne","de":"Herbst","es":"otoño","ru":"осень"},"stems":{"linqi":"pȧho","shangji":"pōhō","lunhui":"pāhō","hundun":"p∅h"},"logos":"PAHO({x})"},{"id":"winter","pos":"n","root":"mepi","nat":{"zh":"冬天","en":"winter","ja":"冬","ko":"겨울","fr":"hiver","de":"Winter","es":"invierno","ru":"зима"},"stems":{"linqi":"mepí","shangji":"mēpī","lunhui":"mēpī","hundun":"m∅p"},"logos":"MEPI({x})"},{"id":"cloud","pos":"n","root":"matu","nat":{"zh":"云","en":"cloud","ja":"雲","ko":"구름","fr":"nuage","de":"Wolke","es":"nube","ru":"облако"},"stems":{"linqi":"mȧtu","shangji":"mōtū","lunhui":"mātū","hundun":"m∅t"},"logos":"MATU({x})"},{"id":"snow","pos":"n","root":"pupib","nat":{"zh":"雪","en":"snow","ja":"雪","ko":"눈","fr":"neige","de":"Schnee","es":"nieve","ru":"снег"},"stems":{"linqi":"pupíb","shangji":"pūpīb","lunhui":"pūpīb","hundun":"p∝p∝b"},"logos":"PUPIB({x})","mass":true},{"id":"ice","pos":"n","root":"dolo","nat":{"zh":"冰","en":"ice","ja":"氷","ko":"얼음","fr":"glace","de":"Eis","es":"hielo","ru":"лёд"},"stems":{"linqi":"dolo","shangji":"dōlō","lunhui":"dōlō","hundun":"d∝l"},"logos":"DOLO({x})","mass":true},{"id":"storm","pos":"n","root":"voke","nat":{"zh":"风暴","en":"storm","ja":"嵐","ko":"폭풍","fr":"tempête","de":"Sturm","es":"tormenta","ru":"буря"},"stems":{"linqi":"voke","shangji":"vōkē","lunhui":"vōkē","hundun":"v∝k"},"logos":"VOKE({x})"},{"id":"stone","pos":"n","root":"zaku","nat":{"zh":"石头","en":"stone","ja":"石","ko":"돌","fr":"pierre","de":"Stein","es":"piedra","ru":"камень"},"stems":{"linqi":"zȧku","shangji":"zōkū","lunhui":"zākū","hundun":"z∅k"},"logos":"ZAKU({x})"},{"id":"land","pos":"n","root":"lohi","nat":{"zh":"土地","en":"land","ja":"土地","ko":"땅","fr":"terre","de":"Boden","es":"tierra","ru":"суша"},"stems":{"linqi":"lohí","shangji":"lōhī","lunhui":"lōhī","hundun":"l∝h"},"logos":"LOHI({x})","mass":true},{"id":"island","pos":"n","root":"zabe","nat":{"zh":"岛","en":"island","ja":"島","ko":"섬","fr":"île","de":"Insel","es":"isla","ru":"остров"},"stems":{"linqi":"zȧbe","shangji":"zōbē","lunhui":"zābē","hundun":"z∅b"},"logos":"ZABE({x})"},{"id":"field","pos":"n","root":"bafi","nat":{"zh":"田野","en":"field","ja":"野原","ko":"들판","fr":"champ","de":"Feld","es":"campo","ru":"поле"},"stems":{"linqi":"bȧfí","shangji":"bōfī","lunhui":"bāfī","hundun":"b∅f"},"logos":"BAFI({x})"},{"id":"valley","pos":"n","root":"gimov","nat":{"zh":"山谷","en":"valley","ja":"谷","ko":"계곡","fr":"vallée","de":"Tal","es":"valle","ru":"долина"},"stems":{"linqi":"gímov","shangji":"gīmōv","lunhui":"gīmōv","hundun":"g∝m∝v"},"logos":"GIMOV({x})"},{"id":"cave","pos":"n","root":"dozeb","nat":{"zh":"洞穴","en":"cave","ja":"洞窟","ko":"동굴","fr":"grotte","de":"Höhle","es":"cueva","ru":"пещера"},"stems":{"linqi":"dozeb","shangji":"dōzēb","lunhui":"dōzēb","hundun":"d∝z∝b"},"logos":"DOZEB({x})"},{"id":"desert","pos":"n","root":"tasi","nat":{"zh":"沙漠","en":"desert","ja":"砂漠","ko":"사막","fr":"désert","de":"Wüste","es":"desierto","ru":"пустыня"},"stems":{"linqi":"tȧsí","shangji":"tōsī","lunhui":"tāsī","hundun":"t∅s"},"logos":"TASI({x})"},{"id":"wave","pos":"n","root":"zava","nat":{"zh":"波浪","en":"wave","ja":"波","ko":"파도","fr":"vague","de":"Welle","es":"ola","ru":"волна"},"stems":{"linqi":"zȧva","shangji":"zōvō","lunhui":"zāvā","hundun":"z∅v"},"logos":"ZAVA({x})"},{"id":"shadow","pos":"n","root":"tituk","nat":{"zh":"影子","en":"shadow","ja":"影","ko":"그림자","fr":"ombre","de":"Schatten","es":"sombra","ru":"тень"},"stems":{"linqi":"títuk","shangji":"tītūk","lunhui":"tītūk","hundun":"t∝t∝k"},"logos":"TITUK({x})"},{"id":"sound","pos":"n","root":"kila","nat":{"zh":"声音","en":"sound","ja":"音","ko":"소리","fr":"son","de":"Klang","es":"sonido","ru":"звук"},"stems":{"linqi":"kílȧ","shangji":"kīlō","lunhui":"kīlā","hundun":"k∝l"},"logos":"KILA({x})"},{"id":"color","pos":"n","root":"mipi","nat":{"zh":"颜色","en":"color","ja":"色","ko":"색","fr":"couleur","de":"Farbe","es":"color","ru":"цвет"},"stems":{"linqi":"mípi","shangji":"mīpī","lunhui":"mīpī","hundun":"m∝p"},"logos":"MIPI({x})"},{"id":"ear","pos":"n","root":"dote","nat":{"zh":"耳朵","en":"ear","ja":"耳","ko":"귀","fr":"oreille","de":"Ohr","es":"oreja","ru":"ухо"},"stems":{"linqi":"dote","shangji":"dōtē","lunhui":"dōtē","hundun":"d∝t"},"logos":"DOTE({x})"},{"id":"mouth","pos":"n","root":"gufo","nat":{"zh":"嘴巴","en":"mouth","ja":"口","ko":"입","fr":"bouche","de":"Mund","es":"boca","ru":"рот"},"stems":{"linqi":"gufo","shangji":"gūfō","lunhui":"gūfō","hundun":"g∝f"},"logos":"GUFO({x})"},{"id":"face","pos":"n","root":"muro","nat":{"zh":"脸","en":"face","ja":"顔","ko":"얼굴","fr":"visage","de":"Gesicht","es":"cara","ru":"лицо"},"stems":{"linqi":"muro","shangji":"mūrō","lunhui":"mūrō","hundun":"m∝r"},"logos":"MURO({x})"},{"id":"foot","pos":"n","root":"rero","nat":{"zh":"脚","en":"foot","ja":"足","ko":"발","fr":"pied","de":"Fuß","es":"pie","ru":"нога"},"stems":{"linqi":"rero","shangji":"rērō","lunhui":"rērō","hundun":"r∅r"},"logos":"RERO({x})"},{"id":"blood","pos":"n","root":"tahe","nat":{"zh":"血液","en":"blood","ja":"血","ko":"피","fr":"sang","de":"Blut","es":"sangre","ru":"кровь"},"stems":{"linqi":"tȧhe","shangji":"tōhē","lunhui":"tāhē","hundun":"t∅h"},"logos":"TAHE({x})","mass":true},{"id":"bone","pos":"n","root":"zopu","nat":{"zh":"骨头","en":"bone","ja":"骨","ko":"뼈","fr":"os","de":"Knochen","es":"hueso","ru":"кость"},"stems":{"linqi":"zopu","shangji":"zōpū","lunhui":"zōpū","hundun":"z∝p"},"logos":"ZOPU({x})"},{"id":"breath","pos":"n","root":"kota","nat":{"zh":"呼吸","en":"breath","ja":"息","ko":"숨","fr":"souffle","de":"Atem","es":"aliento","ru":"дыхание"},"stems":{"linqi":"kotȧ","shangji":"kōtō","lunhui":"kōtā","hundun":"k∝t"},"logos":"KOTA({x})","mass":true},{"id":"health","pos":"n","root":"hane","nat":{"zh":"健康","en":"health","ja":"健康","ko":"건강","fr":"santé","de":"Gesundheit","es":"salud","ru":"здоровье"},"stems":{"linqi":"hȧne","shangji":"hōnē","lunhui":"hānē","hundun":"h∅n"},"logos":"HANE({x})","mass":true},{"id":"medicine","pos":"n","root":"fadi","nat":{"zh":"药物","en":"medicine","ja":"薬","ko":"약","fr":"médicament","de":"Medizin","es":"medicina","ru":"лекарство"},"stems":{"linqi":"fȧdí","shangji":"fōdī","lunhui":"fādī","hundun":"f∅d"},"logos":"FADI({x})"},{"id":"pain","pos":"n","root":"fubo","nat":{"zh":"疼痛","en":"pain","ja":"痛み","ko":"고통","fr":"douleur","de":"Schmerz","es":"dolor","ru":"боль"},"stems":{"linqi":"fubo","shangji":"fūbō","lunhui":"fūbō","hundun":"f∝b"},"logos":"FUBO({x})"},{"id":"task","pos":"n","root":"ditag","nat":{"zh":"任务","en":"task","ja":"タスク","ko":"과제","fr":"tâche","de":"Aufgabe","es":"tarea","ru":"задача"},"stems":{"linqi":"dítȧg","shangji":"dītōg","lunhui":"dītāg","hundun":"d∝t∝g"},"logos":"DITAG({x})"},{"id":"plan","pos":"n","root":"funum","nat":{"zh":"计划","en":"plan","ja":"計画","ko":"계획","fr":"plan","de":"Plan","es":"plan","ru":"план"},"stems":{"linqi":"funum","shangji":"fūnūm","lunhui":"fūnūm","hundun":"f∝n∝m"},"logos":"FUNUM({x})"},{"id":"idea","pos":"n","root":"fotu","nat":{"zh":"想法","en":"idea","ja":"アイデア","ko":"아이디어","fr":"idée","de":"Idee","es":"idea","ru":"идея"},"stems":{"linqi":"fotu","shangji":"fōtū","lunhui":"fōtū","hundun":"f∝t"},"logos":"FOTU({x})"},{"id":"question","pos":"n","root":"pavek","nat":{"zh":"问题","en":"question","ja":"質問","ko":"질문","fr":"question","de":"Frage","es":"pregunta","ru":"вопрос"},"stems":{"linqi":"pȧvek","shangji":"pōvēk","lunhui":"pāvēk","hundun":"p∅v∝k"},"logos":"PAVEK({x})"},{"id":"answer","pos":"n","root":"tazu","nat":{"zh":"答案","en":"answer","ja":"答え","ko":"대답","fr":"réponse","de":"Antwort","es":"respuesta","ru":"ответ"},"stems":{"linqi":"tȧzu","shangji":"tōzū","lunhui":"tāzū","hundun":"t∅z"},"logos":"TAZU({x})"},{"id":"message","pos":"n","root":"tage","nat":{"zh":"消息","en":"message","ja":"メッセージ","ko":"메시지","fr":"message","de":"Nachricht","es":"mensaje","ru":"сообщение"},"stems":{"linqi":"tȧge","shangji":"tōgē","lunhui":"tāgē","hundun":"t∅g"},"logos":"TAGE({x})"},{"id":"letter","pos":"n","root":"mavi","nat":{"zh":"信件","en":"letter","ja":"手紙","ko":"편지","fr":"lettre","de":"Brief","es":"carta","ru":"письмо"},"stems":{"linqi":"mȧví","shangji":"mōvī","lunhui":"māvī","hundun":"m∅v"},"logos":"MAVI({x})"},{"id":"news","pos":"n","root":"besol","nat":{"zh":"新闻","en":"news","ja":"ニュース","ko":"뉴스","fr":"nouvelles","de":"Nachrichten","es":"noticias","ru":"новости"},"stems":{"linqi":"besol","shangji":"bēsōl","lunhui":"bēsōl","hundun":"b∅s∝l"},"logos":"BESOL({x})","mass":true},{"id":"money","pos":"n","root":"tuda","nat":{"zh":"钱","en":"money","ja":"お金","ko":"돈","fr":"argent","de":"Geld","es":"dinero","ru":"деньги"},"stems":{"linqi":"tudȧ","shangji":"tūdō","lunhui":"tūdā","hundun":"t∝d"},"logos":"TUDA({x})","mass":true},{"id":"price","pos":"n","root":"lana","nat":{"zh":"价格","en":"price","ja":"価格","ko":"가격","fr":"prix","de":"Preis","es":"precio","ru":"цена"},"stems":{"linqi":"lȧna","shangji":"lōnō","lunhui":"lānā","hundun":"l∅n"},"logos":"LANA({x})"},{"id":"market","pos":"n","root":"hetot","nat":{"zh":"市场","en":"market","ja":"市場","ko":"시장","fr":"marché","de":"Markt","es":"mercado","ru":"рынок"},"stems":{"linqi":"hetot","shangji":"hētōt","lunhui":"hētōt","hundun":"h∅t∝t"},"logos":"HETOT({x})"},{"id":"company","pos":"n","root":"nuse","nat":{"zh":"公司","en":"company","ja":"会社","ko":"회사","fr":"entreprise","de":"Unternehmen","es":"empresa","ru":"компания"},"stems":{"linqi":"nuse","shangji":"nūsē","lunhui":"nūsē","hundun":"n∝s"},"logos":"NUSE({x})"},{"id":"city","pos":"n","root":"veka","nat":{"zh":"城市","en":"city","ja":"都市","ko":"도시","fr":"ville","de":"Stadt","es":"ciudad","ru":"город"},"stems":{"linqi":"vekȧ","shangji":"vēkō","lunhui":"vēkā","hundun":"v∅k"},"logos":"VEKA({x})"},{"id":"country","pos":"n","root":"kuse","nat":{"zh":"国家","en":"country","ja":"国","ko":"나라","fr":"pays","de":"Land","es":"país","ru":"страна"},"stems":{"linqi":"kuse","shangji":"kūsē","lunhui":"kūsē","hundun":"k∝s"},"logos":"KUSE({x})"},{"id":"road","pos":"n","root":"vemo","nat":{"zh":"道路","en":"road","ja":"道","ko":"길","fr":"route","de":"Straße","es":"carretera","ru":"дорога"},"stems":{"linqi":"vemo","shangji":"vēmō","lunhui":"vēmō","hundun":"v∅m"},"logos":"VEMO({x})"},{"id":"car","pos":"n","root":"fame","nat":{"zh":"汽车","en":"car","ja":"車","ko":"자동차","fr":"voiture","de":"Auto","es":"coche","ru":"автомобиль"},"stems":{"linqi":"fȧme","shangji":"fōmē","lunhui":"fāmē","hundun":"f∅m"},"logos":"FAME({x})"},{"id":"train","pos":"n","root":"mahe","nat":{"zh":"火车","en":"train","ja":"列車","ko":"기차","fr":"train","de":"Zug","es":"tren","ru":"поезд"},"stems":{"linqi":"mȧhe","shangji":"mōhē","lunhui":"māhē","hundun":"m∅h"},"logos":"MAHE({x})"},{"id":"plane","pos":"n","root":"vipu","nat":{"zh":"飞机","en":"plane","ja":"飛行機","ko":"비행기","fr":"avion","de":"Flugzeug","es":"avión","ru":"самолёт"},"stems":{"linqi":"vípu","shangji":"vīpū","lunhui":"vīpū","hundun":"v∝p"},"logos":"VIPU({x})"},{"id":"ship","pos":"n","root":"ravu","nat":{"zh":"船","en":"ship","ja":"船","ko":"배","fr":"navire","de":"Schiff","es":"barco","ru":"корабль"},"stems":{"linqi":"rȧvu","shangji":"rōvū","lunhui":"rāvū","hundun":"r∅v"},"logos":"RAVU({x})"},{"id":"phone","pos":"n","root":"hupu","nat":{"zh":"电话","en":"phone","ja":"電話","ko":"전화","fr":"téléphone","de":"Telefon","es":"teléfono","ru":"телефон"},"stems":{"linqi":"hupu","shangji":"hūpū","lunhui":"hūpū","hundun":"h∝p"},"logos":"HUPU({x})"},{"id":"computer","pos":"n","root":"lafu","nat":{"zh":"电脑","en":"computer","ja":"コンピューター","ko":"컴퓨터","fr":"ordinateur","de":"Computer","es":"computadora","ru":"компьютер"},"stems":{"linqi":"lȧfu","shangji":"lōfū","lunhui":"lāfū","hundun":"l∅f"},"logos":"LAFU({x})"},{"id":"network","pos":"n","root":"gefid","nat":{"zh":"网络","en":"network","ja":"ネットワーク","ko":"네트워크","fr":"réseau","de":"Netzwerk","es":"red","ru":"сеть"},"stems":{"linqi":"gefíd","shangji":"gēfīd","lunhui":"gēfīd","hundun":"g∅f∝d"},"logos":"GEFID({x})"},{"id":"data","pos":"n","root":"supab","nat":{"zh":"数据","en":"data","ja":"データ","ko":"데이터","fr":"données","de":"Daten","es":"datos","ru":"данные"},"stems":{"linqi":"supȧb","shangji":"sūpōb","lunhui":"sūpāb","hundun":"s∝p∝b"},"logos":"SUPAB({x})","mass":true},{"id":"machine","pos":"n","root":"dido","nat":{"zh":"机器","en":"machine","ja":"機械","ko":"기계","fr":"machine","de":"Maschine","es":"máquina","ru":"машина"},"stems":{"linqi":"dído","shangji":"dīdō","lunhui":"dīdō","hundun":"d∝d"},"logos":"DIDO({x})"},{"id":"tool","pos":"n","root":"lipi","nat":{"zh":"工具","en":"tool","ja":"道具","ko":"도구","fr":"outil","de":"Werkzeug","es":"herramienta","ru":"инструмент"},"stems":{"linqi":"lípi","shangji":"līpī","lunhui":"līpī","hundun":"l∝p"},"logos":"LIPI({x})"},{"id":"key","pos":"n","root":"tigi","nat":{"zh":"钥匙","en":"key","ja":"鍵","ko":"열쇠","fr":"clé","de":"Schlüssel","es":"llave","ru":"ключ"},"stems":{"linqi":"tígi","shangji":"tīgī","lunhui":"tīgī","hundun":"t∝g"},"logos":"TIGI({x})"},{"id":"door","pos":"n","root":"feru","nat":{"zh":"门","en":"door","ja":"ドア","ko":"문","fr":"porte","de":"Tür","es":"puerta","ru":"дверь"},"stems":{"linqi":"feru","shangji":"fērū","lunhui":"fērū","hundun":"f∅r"},"logos":"FERU({x})"},{"id":"window","pos":"n","root":"zohe","nat":{"zh":"窗户","en":"window","ja":"窓","ko":"창문","fr":"fenêtre","de":"Fenster","es":"ventana","ru":"окно"},"stems":{"linqi":"zohe","shangji":"zōhē","lunhui":"zōhē","hundun":"z∝h"},"logos":"ZOHE({x})"},{"id":"room","pos":"n","root":"dapi","nat":{"zh":"房间","en":"room","ja":"部屋","ko":"방","fr":"chambre","de":"Zimmer","es":"habitación","ru":"комната"},"stems":{"linqi":"dȧpí","shangji":"dōpī","lunhui":"dāpī","hundun":"d∅p"},"logos":"DAPI({x})"},{"id":"garden","pos":"n","root":"nade","nat":{"zh":"花园","en":"garden","ja":"庭","ko":"정원","fr":"jardin","de":"Garten","es":"jardín","ru":"сад"},"stems":{"linqi":"nȧde","shangji":"nōdē","lunhui":"nādē","hundun":"n∅d"},"logos":"NADE({x})"},{"id":"bridge","pos":"n","root":"gihu","nat":{"zh":"桥","en":"bridge","ja":"橋","ko":"다리","fr":"pont","de":"Brücke","es":"puente","ru":"мост"},"stems":{"linqi":"gíhu","shangji":"gīhū","lunhui":"gīhū","hundun":"g∝h"},"logos":"GIHU({x})"},{"id":"wall","pos":"n","root":"bidu","nat":{"zh":"墙","en":"wall","ja":"壁","ko":"벽","fr":"mur","de":"Wand","es":"pared","ru":"стена"},"stems":{"linqi":"bídu","shangji":"bīdū","lunhui":"bīdū","hundun":"b∝d"},"logos":"BIDU({x})"},{"id":"enemy","pos":"n","root":"nages","nat":{"zh":"敌人","en":"enemy","ja":"敵","ko":"적","fr":"ennemi","de":"Feind","es":"enemigo","ru":"враг"},"stems":{"linqi":"nȧges","shangji":"nōgēs","lunhui":"nāgēs","hundun":"n∅g∝s"},"logos":"NAGES({x})"},{"id":"guest","pos":"n","root":"fodud","nat":{"zh":"客人","en":"guest","ja":"客","ko":"손님","fr":"invité","de":"Gast","es":"huésped","ru":"гость"},"stems":{"linqi":"fodud","shangji":"fōdūd","lunhui":"fōdūd","hundun":"f∝d∝d"},"logos":"FODUD({x})"},{"id":"team","pos":"n","root":"tadu","nat":{"zh":"团队","en":"team","ja":"チーム","ko":"팀","fr":"équipe","de":"Team","es":"equipo","ru":"команда"},"stems":{"linqi":"tȧdu","shangji":"tōdū","lunhui":"tādū","hundun":"t∅d"},"logos":"TADU({x})"},{"id":"leader","pos":"n","root":"lepu","nat":{"zh":"领袖","en":"leader","ja":"指導者","ko":"지도자","fr":"chef","de":"Führer","es":"líder","ru":"лидер"},"stems":{"linqi":"lepu","shangji":"lēpū","lunhui":"lēpū","hundun":"l∅p"},"logos":"LEPU({x})"},{"id":"god","pos":"n","root":"rikuk","nat":{"zh":"神","en":"god","ja":"神","ko":"신","fr":"dieu","de":"Gott","es":"dios","ru":"бог"},"stems":{"linqi":"ríkuk","shangji":"rīkūk","lunhui":"rīkūk","hundun":"r∝k∝k"},"logos":"RIKUK({x})"},{"id":"spirit","pos":"n","root":"dumof","nat":{"zh":"灵气","en":"spirit","ja":"精霊","ko":"정령","fr":"esprit","de":"Geist","es":"espíritu","ru":"дух"},"stems":{"linqi":"dumof","shangji":"dūmōf","lunhui":"dūmōf","hundun":"d∝m∝f"},"logos":"DUMOF({x})"},{"id":"start","pos":"v","root":"buze","nat":{"zh":"开始","en":"start","ja":"始める","ko":"시작하다","fr":"commencer","de":"beginnen","es":"empezar","ru":"начинать"},"stems":{"linqi":"buze","shangji":"būzē","lunhui":"būzē","hundun":"b∝z"},"logos":"BUZE({x},{y})","opp":"stop","trans":true},{"id":"stop","pos":"v","root":"rosu","nat":{"zh":"停止","en":"stop","ja":"止まる","ko":"멈추다","fr":"arrêter","de":"stoppen","es":"detenerse","ru":"останавливаться"},"stems":{"linqi":"rosu","shangji":"rōsū","lunhui":"rōsū","hundun":"r∝s"},"logos":"ROSU({x})","opp":"start"},{"id":"finish","pos":"v","root":"tebit","nat":{"zh":"完成","en":"finish","ja":"終える","ko":"끝내다","fr":"finir","de":"beenden","es":"terminar","ru":"заканчивать"},"stems":{"linqi":"tebít","shangji":"tēbīt","lunhui":"tēbīt","hundun":"t∅b∝t"},"logos":"TEBIT({x},{y})","trans":true},{"id":"continue","pos":"v","root":"buko","nat":{"zh":"继续","en":"continue","ja":"続ける","ko":"계속하다","fr":"continuer","de":"fortsetzen","es":"continuar","ru":"продолжать"},"stems":{"linqi":"buko","shangji":"būkō","lunhui":"būkō","hundun":"b∝k"},"logos":"BUKO({x},{y})","trans":true},{"id":"try","pos":"v","root":"libo","nat":{"zh":"尝试","en":"try","ja":"試す","ko":"시도하다","fr":"essayer","de":"versuchen","es":"intentar","ru":"пытаться"},"stems":{"linqi":"líbo","shangji":"lībō","lunhui":"lībō","hundun":"l∝b"},"logos":"LIBO({x},{y})","trans":true},{"id":"choose","pos":"v","root":"guzu","nat":{"zh":"选择","en":"choose","ja":"選ぶ","ko":"고르다","fr":"choisir","de":"wählen","es":"elegir","ru":"выбирать"},"stems":{"linqi":"guzu","shangji":"gūzū","lunhui":"gūzū","hundun":"g∝z"},"logos":"GUZU({x},{y})","trans":true},{"id":"decide","pos":"v","root":"razo","nat":{"zh":"决定","en":"decide","ja":"決める","ko":"결정하다","fr":"décider","de":"entscheiden","es":"decidir","ru":"решать"},"stems":{"linqi":"rȧzo","shangji":"rōzō","lunhui":"rāzō","hundun":"r∅z"},"logos":"RAZO({x},{y})","trans":true},{"id":"ask","pos":"v","root":"gipu","nat":{"zh":"询问","en":"ask","ja":"尋ねる","ko":"묻다","fr":"demander","de":"fragen","es":"preguntar","ru":"спрашивать"},"stems":{"linqi":"gípu","shangji":"gīpū","lunhui":"gīpū","hundun":"g∝p"},"logos":"GIPU({x},{y})","trans":true},{"id":"send","pos":"v","root":"tufu","nat":{"zh":"发送","en":"send","ja":"送る","ko":"보내다","fr":"envoyer","de":"senden","es":"enviar","ru":"отправлять"},"stems":{"linqi":"tufu","shangji":"tūfū","lunhui":"tūfū","hundun":"t∝f"},"logos":"TUFU({x},{y})","trans":true},{"id":"bring","pos":"v","root":"fuso","nat":{"zh":"带来","en":"bring","ja":"持ってくる","ko":"가져오다","fr":"apporter","de":"bringen","es":"traer","ru":"приносить"},"stems":{"linqi":"fuso","shangji":"fūsō","lunhui":"fūsō","hundun":"f∝s"},"logos":"FUSO({x},{y})","trans":true},{"id":"carry","pos":"v","root":"mide","nat":{"zh":"携带","en":"carry","ja":"運ぶ","ko":"나르다","fr":"porter","de":"tragen","es":"llevar","ru":"нести"},"stems":{"linqi":"míde","shangji":"mīdē","lunhui":"mīdē","hundun":"m∝d"},"logos":"MIDE({x},{y})","trans":true},{"id":"build","pos":"v","root":"kokog","nat":{"zh":"建造","en":"build","ja":"建てる","ko":"짓다","fr":"construire","de":"bauen","es":"construir","ru":"строить"},"stems":{"linqi":"kokog","shangji":"kōkōg","lunhui":"kōkōg","hundun":"k∝k∝g"},"logos":"KOKOG({x},{y})","trans":true},{"id":"break","pos":"v","root":"mukis","nat":{"zh":"打破","en":"break","ja":"壊す","ko":"부수다","fr":"casser","de":"brechen","es":"romper","ru":"ломать"},"stems":{"linqi":"mukís","shangji":"mūkīs","lunhui":"mūkīs","hundun":"m∝k∝s"},"logos":"MUKIS({x},{y})","trans":true},{"id":"fix","pos":"v","root":"dize","nat":{"zh":"修理","en":"fix","ja":"直す","ko":"고치다","fr":"réparer","de":"reparieren","es":"arreglar","ru":"чинить"},"stems":{"linqi":"díze","shangji":"dīzē","lunhui":"dīzē","hundun":"d∝z"},"logos":"DIZE({x},{y})","trans":true},{"id":"cut","pos":"v","root":"baba","nat":{"zh":"切","en":"cut","ja":"切る","ko":"자르다","fr":"couper","de":"schneiden","es":"cortar","ru":"резать"},"stems":{"linqi":"bȧba","shangji":"bōbō","lunhui":"bābā","hundun":"b∅b"},"logos":"BABA({x},{y})","trans":true},{"id":"draw","pos":"v","root":"duga","nat":{"zh":"绘画","en":"draw","ja":"描く","ko":"그리다","fr":"dessiner","de":"zeichnen","es":"dibujar","ru":"рисовать"},"stems":{"linqi":"dugȧ","shangji":"dūgō","lunhui":"dūgā","hundun":"d∝g"},"logos":"DUGA({x},{y})","trans":true},{"id":"sing","pos":"v","root":"tagid","nat":{"zh":"唱歌","en":"sing","ja":"歌う","ko":"노래하다","fr":"chanter","de":"singen","es":"cantar","ru":"петь"},"stems":{"linqi":"tȧgíd","shangji":"tōgīd","lunhui":"tāgīd","hundun":"t∅g∝d"},"logos":"TAGID({x},{y})","trans":true},{"id":"dance","pos":"v","root":"hagu","nat":{"zh":"跳舞","en":"dance","ja":"踊る","ko":"춤추다","fr":"danser","de":"tanzen","es":"bailar","ru":"танцевать"},"stems":{"linqi":"hȧgu","shangji":"hōgū","lunhui":"hāgū","hundun":"h∅g"},"logos":"HAGU({x})","ongoing":true},{"id":"jump","pos":"v","root":"gabaf","nat":{"zh":"跳","en":"jump","ja":"跳ぶ","ko":"뛰다","fr":"sauter","de":"springen","es":"saltar","ru":"прыгать"},"stems":{"linqi":"gȧbaf","shangji":"gōbōf","lunhui":"gābāf","hundun":"g∅b∝f"},"logos":"GABAF({x})"},{"id":"laugh","pos":"v","root":"sesa","nat":{"zh":"笑","en":"laugh","ja":"笑う","ko":"웃다","fr":"rire","de":"lachen","es":"reír","ru":"смеяться"},"stems":{"linqi":"sesȧ","shangji":"sēsō","lunhui":"sēsā","hundun":"s∅s"},"logos":"SESA({x})","ongoing":true},{"id":"cry","pos":"v","root":"zapo","nat":{"zh":"哭","en":"cry","ja":"泣く","ko":"울다","fr":"pleurer","de":"weinen","es":"llorar","ru":"плакать"},"stems":{"linqi":"zȧpo","shangji":"zōpō","lunhui":"zāpō","hundun":"z∅p"},"logos":"ZAPO({x})","ongoing":true},{"id":"smile","pos":"v","root":"nuvo","nat":{"zh":"微笑","en":"smile","ja":"微笑む","ko":"미소짓다","fr":"sourire","de":"lächeln","es":"sonreír","ru":"улыбаться"},"stems":{"linqi":"nuvo","shangji":"nūvō","lunhui":"nūvō","hundun":"n∝v"},"logos":"NUVO({x})","ongoing":true},{"id":"listen","pos":"v","root":"nudu","nat":{"zh":"听","en":"listen","ja":"聞く","ko":"듣다","fr":"écouter","de":"zuhören","es":"escuchar","ru":"слушать"},"stems":{"linqi":"nudu","shangji":"nūdū","lunhui":"nūdū","hundun":"n∝d"},"logos":"NUDU({x},{y})","trans":true,"enprep":"to"},{"id":"touch","pos":"v","root":"vavo","nat":{"zh":"触摸","en":"touch","ja":"触れる","ko":"만지다","fr":"toucher","de":"berühren","es":"tocar","ru":"трогать"},"stems":{"linqi":"vȧvo","shangji":"vōvō","lunhui":"vāvō","hundun":"v∅v"},"logos":"VAVO({x},{y})","trans":true},{"id":"hold","pos":"v","root":"hezo","nat":{"zh":"握住","en":"hold","ja":"握る","ko":"잡다","fr":"tenir","de":"halten","es":"sostener","ru":"держать"},"stems":{"linqi":"hezo","shangji":"hēzō","lunhui":"hēzō","hundun":"h∅z"},"logos":"HEZO({x},{y})","trans":true},{"id":"throw","pos":"v","root":"zusi","nat":{"zh":"投掷","en":"throw","ja":"投げる","ko":"던지다","fr":"lancer","de":"werfen","es":"lanzar","ru":"бросать"},"stems":{"linqi":"zusí","shangji":"zūsī","lunhui":"zūsī","hundun":"z∝s"},"logos":"ZUSI({x},{y})","trans":true},{"id":"catch","pos":"v","root":"bako","nat":{"zh":"接住","en":"catch","ja":"受け止める","ko":"받다","fr":"attraper","de":"fangen","es":"atrapar","ru":"ловить"},"stems":{"linqi":"bȧko","shangji":"bōkō","lunhui":"bākō","hundun":"b∅k"},"logos":"BAKO({x},{y})","trans":true},{"id":"push","pos":"v","root":"zazu","nat":{"zh":"推","en":"push","ja":"押す","ko":"밀다","fr":"pousser","de":"schieben","es":"empujar","ru":"толкать"},"stems":{"linqi":"zȧzu","shangji":"zōzū","lunhui":"zāzū","hundun":"z∅z"},"logos":"ZAZU({x},{y})","trans":true},{"id":"pull","pos":"v","root":"vasaf","nat":{"zh":"拉","en":"pull","ja":"引く","ko":"당기다","fr":"tirer","de":"ziehen","es":"tirar","ru":"тянуть"},"stems":{"linqi":"vȧsaf","shangji":"vōsōf","lunhui":"vāsāf","hundun":"v∅s∝f"},"logos":"VASAF({x},{y})","trans":true},{"id":"climb","pos":"v","root":"kozu","nat":{"zh":"攀爬","en":"climb","ja":"登る","ko":"오르다","fr":"grimper","de":"klettern","es":"escalar","ru":"взбираться"},"stems":{"linqi":"kozu","shangji":"kōzū","lunhui":"kōzū","hundun":"k∝z"},"logos":"KOZU({x},{y})","trans":true},{"id":"swim","pos":"v","root":"kobor","nat":{"zh":"游泳","en":"swim","ja":"泳ぐ","ko":"수영하다","fr":"nager","de":"schwimmen","es":"nadar","ru":"плавать"},"stems":{"linqi":"kobor","shangji":"kōbōr","lunhui":"kōbōr","hundun":"k∝b∝r"},"logos":"KOBOR({x})"},{"id":"wash","pos":"v","root":"vaha","nat":{"zh":"洗","en":"wash","ja":"洗う","ko":"씻다","fr":"laver","de":"waschen","es":"lavar","ru":"мыть"},"stems":{"linqi":"vȧha","shangji":"vōhō","lunhui":"vāhā","hundun":"v∅h"},"logos":"VAHA({x},{y})","trans":true},{"id":"cook","pos":"v","root":"turi","nat":{"zh":"烹饪","en":"cook","ja":"料理する","ko":"요리하다","fr":"cuisiner","de":"kochen","es":"cocinar","ru":"готовить"},"stems":{"linqi":"turí","shangji":"tūrī","lunhui":"tūrī","hundun":"t∝r"},"logos":"TURI({x},{y})","trans":true},{"id":"buy","pos":"v","root":"gidi","nat":{"zh":"买","en":"buy","ja":"買う","ko":"사다","fr":"acheter","de":"kaufen","es":"comprar","ru":"покупать"},"stems":{"linqi":"gídi","shangji":"gīdī","lunhui":"gīdī","hundun":"g∝d"},"logos":"GIDI({x},{y})","opp":"sell","trans":true},{"id":"sell","pos":"v","root":"bazo","nat":{"zh":"卖","en":"sell","ja":"売る","ko":"팔다","fr":"vendre","de":"verkaufen","es":"vender","ru":"продавать"},"stems":{"linqi":"bȧzo","shangji":"bōzō","lunhui":"bāzō","hundun":"b∅z"},"logos":"BAZO({x},{y})","opp":"buy","trans":true},{"id":"pay","pos":"v","root":"neha","nat":{"zh":"支付","en":"pay","ja":"払う","ko":"지불하다","fr":"payer","de":"bezahlen","es":"pagar","ru":"платить"},"stems":{"linqi":"nehȧ","shangji":"nēhō","lunhui":"nēhā","hundun":"n∅h"},"logos":"NEHA({x},{y})","trans":true},{"id":"teach","pos":"v","root":"lumak","nat":{"zh":"教","en":"teach","ja":"教える","ko":"가르치다","fr":"enseigner","de":"unterrichten","es":"enseñar","ru":"учить"},"stems":{"linqi":"lumȧk","shangji":"lūmōk","lunhui":"lūmāk","hundun":"l∝m∝k"},"logos":"LUMAK({x},{y})","trans":true},{"id":"meet","pos":"v","root":"kope","nat":{"zh":"遇见","en":"meet","ja":"会う","ko":"만나다","fr":"rencontrer","de":"treffen","es":"encontrar","ru":"встречать"},"stems":{"linqi":"kope","shangji":"kōpē","lunhui":"kōpē","hundun":"k∝p"},"logos":"KOPE({x},{y})","trans":true},{"id":"leave","pos":"v","root":"boduv","nat":{"zh":"离开","en":"leave","ja":"去る","ko":"떠나다","fr":"partir","de":"verlassen","es":"irse","ru":"уходить"},"stems":{"linqi":"boduv","shangji":"bōdūv","lunhui":"bōdūv","hundun":"b∝d∝v"},"logos":"BODUV({x})","opp":"arrive"},{"id":"arrive","pos":"v","root":"keta","nat":{"zh":"到达","en":"arrive","ja":"着く","ko":"도착하다","fr":"arriver","de":"ankommen","es":"llegar","ru":"прибывать"},"stems":{"linqi":"ketȧ","shangji":"kētō","lunhui":"kētā","hundun":"k∅t"},"logos":"KETA({x})","opp":"leave"},{"id":"follow","pos":"v","root":"gobib","nat":{"zh":"跟随","en":"follow","ja":"ついて行く","ko":"따르다","fr":"suivre","de":"folgen","es":"seguir","ru":"следовать"},"stems":{"linqi":"gobíb","shangji":"gōbīb","lunhui":"gōbīb","hundun":"g∝b∝b"},"logos":"GOBIB({x},{y})","trans":true},{"id":"lead","pos":"v","root":"home","nat":{"zh":"带领","en":"lead","ja":"導く","ko":"이끌다","fr":"mener","de":"führen","es":"liderar","ru":"вести"},"stems":{"linqi":"home","shangji":"hōmē","lunhui":"hōmē","hundun":"h∝m"},"logos":"HOME({x},{y})","trans":true},{"id":"protect","pos":"v","root":"fovav","nat":{"zh":"保护","en":"protect","ja":"守る","ko":"보호하다","fr":"protéger","de":"schützen","es":"proteger","ru":"защищать"},"stems":{"linqi":"fovȧv","shangji":"fōvōv","lunhui":"fōvāv","hundun":"f∝v∝v"},"logos":"FOVAV({x},{y})","trans":true},{"id":"heal","pos":"v","root":"nifu","nat":{"zh":"治愈","en":"heal","ja":"癒す","ko":"치유하다","fr":"guérir","de":"heilen","es":"curar","ru":"лечить"},"stems":{"linqi":"nífu","shangji":"nīfū","lunhui":"nīfū","hundun":"n∝f"},"logos":"NIFU({x},{y})","trans":true},{"id":"hurt","pos":"v","root":"gora","nat":{"zh":"伤害","en":"hurt","ja":"傷つける","ko":"다치게하다","fr":"blesser","de":"verletzen","es":"herir","ru":"ранить"},"stems":{"linqi":"gorȧ","shangji":"gōrō","lunhui":"gōrā","hundun":"g∝r"},"logos":"GORA({x},{y})","trans":true},{"id":"win","pos":"v","root":"sabi","nat":{"zh":"获胜","en":"win","ja":"勝つ","ko":"이기다","fr":"gagner","de":"gewinnen","es":"ganar","ru":"побеждать"},"stems":{"linqi":"sȧbí","shangji":"sōbī","lunhui":"sābī","hundun":"s∅b"},"logos":"SABI({x})","opp":"lose"},{"id":"lose","pos":"v","root":"gubi","nat":{"zh":"失去","en":"lose","ja":"失う","ko":"잃다","fr":"perdre","de":"verlieren","es":"perder","ru":"терять"},"stems":{"linqi":"gubí","shangji":"gūbī","lunhui":"gūbī","hundun":"g∝b"},"logos":"GUBI({x},{y})","opp":"win","trans":true},{"id":"share","pos":"v","root":"guzov","nat":{"zh":"分享","en":"share","ja":"分ける","ko":"나누다","fr":"partager","de":"teilen","es":"compartir","ru":"делить"},"stems":{"linqi":"guzov","shangji":"gūzōv","lunhui":"gūzōv","hundun":"g∝z∝v"},"logos":"GUZOV({x},{y})","trans":true},{"id":"show","pos":"v","root":"vafi","nat":{"zh":"展示","en":"show","ja":"見せる","ko":"보여주다","fr":"montrer","de":"zeigen","es":"mostrar","ru":"показывать"},"stems":{"linqi":"vȧfí","shangji":"vōfī","lunhui":"vāfī","hundun":"v∅f"},"logos":"VAFI({x},{y})","trans":true},{"id":"hide","pos":"v","root":"huga","nat":{"zh":"隐藏","en":"hide","ja":"隠す","ko":"숨기다","fr":"cacher","de":"verstecken","es":"esconder","ru":"прятать"},"stems":{"linqi":"hugȧ","shangji":"hūgō","lunhui":"hūgā","hundun":"h∝g"},"logos":"HUGA({x},{y})","trans":true},{"id":"count","pos":"v","root":"mibab","nat":{"zh":"计数","en":"count","ja":"数える","ko":"세다","fr":"compter","de":"zählen","es":"contar","ru":"считать"},"stems":{"linqi":"míbȧb","shangji":"mībōb","lunhui":"mībāb","hundun":"m∝b∝b"},"logos":"MIBAB({x},{y})","trans":true},{"id":"solve","pos":"v","root":"bolep","nat":{"zh":"解决","en":"solve","ja":"解く","ko":"풀다","fr":"résoudre","de":"lösen","es":"resolver","ru":"разгадывать"},"stems":{"linqi":"bolep","shangji":"bōlēp","lunhui":"bōlēp","hundun":"b∝l∝p"},"logos":"BOLEP({x},{y})","trans":true},{"id":"check","pos":"v","root":"ninok","nat":{"zh":"检查","en":"check","ja":"確認する","ko":"확인하다","fr":"vérifier","de":"prüfen","es":"revisar","ru":"проверять"},"stems":{"linqi":"nínok","shangji":"nīnōk","lunhui":"nīnōk","hundun":"n∝n∝k"},"logos":"NINOK({x},{y})","trans":true},{"id":"hot","pos":"a","root":"luri","nat":{"zh":"热","en":"hot","ja":"暑い","ko":"뜨거운","fr":"chaud","de":"heiß","es":"caliente","ru":"горячий"},"stems":{"linqi":"lurí","shangji":"lūrī","lunhui":"lūrī","hundun":"l∝r"},"logos":"LURI({x})","opp":"cold"},{"id":"dry","pos":"a","root":"mokif","nat":{"zh":"干","en":"dry","ja":"乾いた","ko":"마른","fr":"sec","de":"trocken","es":"seco","ru":"сухой"},"stems":{"linqi":"mokíf","shangji":"mōkīf","lunhui":"mōkīf","hundun":"m∝k∝f"},"logos":"MOKIF({x})","opp":"wet"},{"id":"wet","pos":"a","root":"nono","nat":{"zh":"湿","en":"wet","ja":"濡れた","ko":"젖은","fr":"mouillé","de":"nass","es":"mojado","ru":"мокрый"},"stems":{"linqi":"nono","shangji":"nōnō","lunhui":"nōnō","hundun":"n∝n"},"logos":"NONO({x})","opp":"dry"},{"id":"hard","pos":"a","root":"geron","nat":{"zh":"硬","en":"hard","ja":"硬い","ko":"단단한","fr":"dur","de":"hart","es":"duro","ru":"твёрдый"},"stems":{"linqi":"geron","shangji":"gērōn","lunhui":"gērōn","hundun":"g∅r∝n"},"logos":"GERON({x})","opp":"soft"},{"id":"soft","pos":"a","root":"sini","nat":{"zh":"软","en":"soft","ja":"柔らかい","ko":"부드러운","fr":"doux","de":"weich","es":"suave","ru":"мягкий"},"stems":{"linqi":"síni","shangji":"sīnī","lunhui":"sīnī","hundun":"s∝n"},"logos":"SINI({x})","opp":"hard"},{"id":"heavy","pos":"a","root":"subep","nat":{"zh":"重","en":"heavy","ja":"重い","ko":"무거운","fr":"lourd","de":"schwer","es":"pesado","ru":"тяжёлый"},"stems":{"linqi":"subep","shangji":"sūbēp","lunhui":"sūbēp","hundun":"s∝b∝p"},"logos":"SUBEP({x})"},{"id":"wide","pos":"a","root":"dezi","nat":{"zh":"宽","en":"wide","ja":"広い","ko":"넓은","fr":"large","de":"breit","es":"ancho","ru":"широкий"},"stems":{"linqi":"dezí","shangji":"dēzī","lunhui":"dēzī","hundun":"d∅z"},"logos":"DEZI({x})","opp":"narrow"},{"id":"narrow","pos":"a","root":"sehe","nat":{"zh":"窄","en":"narrow","ja":"狭い","ko":"좁은","fr":"étroit","de":"eng","es":"estrecho","ru":"узкий"},"stems":{"linqi":"sehe","shangji":"sēhē","lunhui":"sēhē","hundun":"s∅h"},"logos":"SEHE({x})","opp":"wide"},{"id":"high","pos":"a","root":"pohe","nat":{"zh":"高","en":"high","ja":"高い","ko":"높은","fr":"haut","de":"hoch","es":"alto","ru":"высокий"},"stems":{"linqi":"pohe","shangji":"pōhē","lunhui":"pōhē","hundun":"p∝h"},"logos":"POHE({x})","opp":"low"},{"id":"low","pos":"a","root":"pali","nat":{"zh":"低","en":"low","ja":"低い","ko":"낮은","fr":"bas","de":"niedrig","es":"bajo","ru":"низкий"},"stems":{"linqi":"pȧlí","shangji":"pōlī","lunhui":"pālī","hundun":"p∅l"},"logos":"PALI({x})","opp":"high"},{"id":"long","pos":"a","root":"hohim","nat":{"zh":"长","en":"long","ja":"長い","ko":"긴","fr":"long","de":"lang","es":"largo","ru":"длинный"},"stems":{"linqi":"hohím","shangji":"hōhīm","lunhui":"hōhīm","hundun":"h∝h∝m"},"logos":"HOHIM({x})","opp":"short"},{"id":"short","pos":"a","root":"suko","nat":{"zh":"短","en":"short","ja":"短い","ko":"짧은","fr":"court","de":"kurz","es":"corto","ru":"короткий"},"stems":{"linqi":"suko","shangji":"sūkō","lunhui":"sūkō","hundun":"s∝k"},"logos":"SUKO({x})","opp":"long"},{"id":"near","pos":"a","root":"gamo","nat":{"zh":"近","en":"near","ja":"近い","ko":"가까운","fr":"proche","de":"nah","es":"cercano","ru":"близкий"},"stems":{"linqi":"gȧmo","shangji":"gōmō","lunhui":"gāmō","hundun":"g∅m"},"logos":"GAMO({x})","opp":"far"},{"id":"far","pos":"a","root":"dede","nat":{"zh":"远","en":"far","ja":"遠い","ko":"먼","fr":"lointain","de":"weit","es":"lejano","ru":"далёкий"},"stems":{"linqi":"dede","shangji":"dēdē","lunhui":"dēdē","hundun":"d∅d"},"logos":"DEDE({x})","opp":"near"},{"id":"correct","pos":"a","root":"rahu","nat":{"zh":"正确","en":"correct","ja":"正しい","ko":"올바른","fr":"correct","de":"richtig","es":"correcto","ru":"правильный"},"stems":{"linqi":"rȧhu","shangji":"rōhū","lunhui":"rāhū","hundun":"r∅h"},"logos":"RAHU({x})","opp":"wrong"},{"id":"wrong","pos":"a","root":"tuzuv","nat":{"zh":"错误","en":"wrong","ja":"間違った","ko":"틀린","fr":"erroné","de":"irrig","es":"equivocado","ru":"неверный"},"stems":{"linqi":"tuzuv","shangji":"tūzūv","lunhui":"tūzūv","hundun":"t∝z∝v"},"logos":"TUZUV({x})","opp":"correct"},{"id":"easy","pos":"a","root":"muruh","nat":{"zh":"容易","en":"easy","ja":"簡単な","ko":"쉬운","fr":"facile","de":"einfach","es":"fácil","ru":"лёгкий"},"stems":{"linqi":"muruh","shangji":"mūrūh","lunhui":"mūrūh","hundun":"m∝r∝h"},"logos":"MURUH({x})","opp":"difficult"},{"id":"difficult","pos":"a","root":"foge","nat":{"zh":"困难","en":"difficult","ja":"難しい","ko":"어려운","fr":"difficile","de":"schwierig","es":"difícil","ru":"трудный"},"stems":{"linqi":"foge","shangji":"fōgē","lunhui":"fōgē","hundun":"f∝g"},"logos":"FOGE({x})","opp":"easy"},{"id":"important","pos":"a","root":"mufu","nat":{"zh":"重要","en":"important","ja":"重要な","ko":"중요한","fr":"important","de":"wichtig","es":"importante","ru":"важный"},"stems":{"linqi":"mufu","shangji":"mūfū","lunhui":"mūfū","hundun":"m∝f"},"logos":"MUFU({x})"},{"id":"simple","pos":"a","root":"ligov","nat":{"zh":"简单","en":"simple","ja":"単純な","ko":"단순한","fr":"simple","de":"schlicht","es":"sencillo","ru":"простой"},"stems":{"linqi":"lígov","shangji":"līgōv","lunhui":"līgōv","hundun":"l∝g∝v"},"logos":"LIGOV({x})","opp":"complex"},{"id":"complex","pos":"a","root":"rilu","nat":{"zh":"复杂","en":"complex","ja":"複雑な","ko":"복잡한","fr":"complexe","de":"komplex","es":"complejo","ru":"сложный"},"stems":{"linqi":"rílu","shangji":"rīlū","lunhui":"rīlū","hundun":"r∝l"},"logos":"RILU({x})","opp":"simple"},{"id":"safe","pos":"a","root":"mihi","nat":{"zh":"安全","en":"safe","ja":"安全な","ko":"안전한","fr":"sûr","de":"sicher","es":"seguro","ru":"безопасный"},"stems":{"linqi":"míhi","shangji":"mīhī","lunhui":"mīhī","hundun":"m∝h"},"logos":"MIHI({x})","opp":"dangerous"},{"id":"dangerous","pos":"a","root":"hadi","nat":{"zh":"危险","en":"dangerous","ja":"危険な","ko":"위험한","fr":"dangereux","de":"gefährlich","es":"peligroso","ru":"опасный"},"stems":{"linqi":"hȧdí","shangji":"hōdī","lunhui":"hādī","hundun":"h∅d"},"logos":"HADI({x})","opp":"safe"},{"id":"dirty","pos":"a","root":"rehat","nat":{"zh":"脏","en":"dirty","ja":"汚れた","ko":"더러운","fr":"sale","de":"schmutzig","es":"sucio","ru":"грязный"},"stems":{"linqi":"rehȧt","shangji":"rēhōt","lunhui":"rēhāt","hundun":"r∅h∝t"},"logos":"REHAT({x})","opp":"pure"},{"id":"pure","pos":"a","root":"meme","nat":{"zh":"纯净","en":"pure","ja":"純粋な","ko":"순수한","fr":"pur","de":"rein","es":"puro","ru":"чистый"},"stems":{"linqi":"meme","shangji":"mēmē","lunhui":"mēmē","hundun":"m∅m"},"logos":"MEME({x})","opp":"dirty"},{"id":"rich","pos":"a","root":"vigo","nat":{"zh":"富有","en":"rich","ja":"豊かな","ko":"부유한","fr":"riche","de":"reich","es":"rico","ru":"богатый"},"stems":{"linqi":"vígo","shangji":"vīgō","lunhui":"vīgō","hundun":"v∝g"},"logos":"VIGO({x})","opp":"poor"},{"id":"poor","pos":"a","root":"favev","nat":{"zh":"贫穷","en":"poor","ja":"貧しい","ko":"가난한","fr":"pauvre","de":"arm","es":"pobre","ru":"бедный"},"stems":{"linqi":"fȧvev","shangji":"fōvēv","lunhui":"fāvēv","hundun":"f∅v∝v"},"logos":"FAVEV({x})","opp":"rich"},{"id":"brave","pos":"a","root":"giti","nat":{"zh":"勇敢","en":"brave","ja":"勇敢な","ko":"용감한","fr":"courageux","de":"mutig","es":"valiente","ru":"смелый"},"stems":{"linqi":"gíti","shangji":"gītī","lunhui":"gītī","hundun":"g∝t"},"logos":"GITI({x})","opp":"afraid"},{"id":"afraid","pos":"a","root":"sada","nat":{"zh":"害怕","en":"afraid","ja":"怖い","ko":"두려운","fr":"effrayé","de":"ängstlich","es":"asustado","ru":"испуганный"},"stems":{"linqi":"sȧda","shangji":"sōdō","lunhui":"sādā","hundun":"s∅d"},"logos":"SADA({x})","opp":"brave"},{"id":"angry","pos":"a","root":"fabor","nat":{"zh":"生气","en":"angry","ja":"怒った","ko":"화난","fr":"en colère","de":"wütend","es":"enojado","ru":"злой"},"stems":{"linqi":"fȧbor","shangji":"fōbōr","lunhui":"fābōr","hundun":"f∅b∝r"},"logos":"FABOR({x})"},{"id":"calm","pos":"a","root":"bemo","nat":{"zh":"平静","en":"calm","ja":"穏やかな","ko":"차분한","fr":"calme","de":"ruhig","es":"tranquilo","ru":"спокойный"},"stems":{"linqi":"bemo","shangji":"bēmō","lunhui":"bēmō","hundun":"b∅m"},"logos":"BEMO({x})"},{"id":"kind","pos":"a","root":"pisam","nat":{"zh":"善良","en":"kind","ja":"親切な","ko":"친절한","fr":"gentil","de":"freundlich","es":"amable","ru":"добрый"},"stems":{"linqi":"písȧm","shangji":"pīsōm","lunhui":"pīsām","hundun":"p∝s∝m"},"logos":"PISAM({x})"},{"id":"smart","pos":"a","root":"kego","nat":{"zh":"聪明","en":"smart","ja":"賢い","ko":"똑똑한","fr":"intelligent","de":"klug","es":"inteligente","ru":"умный"},"stems":{"linqi":"kego","shangji":"kēgō","lunhui":"kēgō","hundun":"k∅g"},"logos":"KEGO({x})"},{"id":"gentle","pos":"a","root":"dife","nat":{"zh":"温柔","en":"gentle","ja":"優しい","ko":"온화한","fr":"tendre","de":"sanft","es":"tierno","ru":"нежный"},"stems":{"linqi":"dífe","shangji":"dīfē","lunhui":"dīfē","hundun":"d∝f"},"logos":"DIFE({x})"},{"id":"wild","pos":"a","root":"giheh","nat":{"zh":"狂野","en":"wild","ja":"荒れた","ko":"거친","fr":"sauvage","de":"wild","es":"salvaje","ru":"дикий"},"stems":{"linqi":"gíheh","shangji":"gīhēh","lunhui":"gīhēh","hundun":"g∝h∝h"},"logos":"GIHEH({x})"},{"id":"ancient","pos":"a","root":"badus","nat":{"zh":"古老","en":"ancient","ja":"古代の","ko":"고대의","fr":"ancien","de":"antik","es":"antiguo","ru":"древний"},"stems":{"linqi":"bȧdus","shangji":"bōdūs","lunhui":"bādūs","hundun":"b∅d∝s"},"logos":"BADUS({x})"},{"id":"modern","pos":"a","root":"pofa","nat":{"zh":"现代","en":"modern","ja":"現代の","ko":"현대의","fr":"moderne","de":"modern","es":"moderno","ru":"современный"},"stems":{"linqi":"pofȧ","shangji":"pōfō","lunhui":"pōfā","hundun":"p∝f"},"logos":"POFA({x})"},{"id":"silent","pos":"a","root":"vasa","nat":{"zh":"寂静","en":"silent","ja":"静かな","ko":"조용한","fr":"silencieux","de":"still","es":"silencioso","ru":"тихий"},"stems":{"linqi":"vȧsa","shangji":"vōsō","lunhui":"vāsā","hundun":"v∅s"},"logos":"VASA({x})","opp":"loud"},{"id":"loud","pos":"a","root":"garu","nat":{"zh":"响亮","en":"loud","ja":"うるさい","ko":"시끄러운","fr":"bruyant","de":"laut","es":"ruidoso","ru":"громкий"},"stems":{"linqi":"gȧru","shangji":"gōrū","lunhui":"gārū","hundun":"g∅r"},"logos":"GARU({x})","opp":"silent"},{"id":"sharp","pos":"a","root":"vado","nat":{"zh":"锋利","en":"sharp","ja":"鋭い","ko":"날카로운","fr":"affilé","de":"scharf","es":"afilado","ru":"острый"},"stems":{"linqi":"vȧdo","shangji":"vōdō","lunhui":"vādō","hundun":"v∅d"},"logos":"VADO({x})"},{"id":"smooth","pos":"a","root":"desa","nat":{"zh":"光滑","en":"smooth","ja":"滑らかな","ko":"매끄러운","fr":"lisse","de":"glatt","es":"liso","ru":"гладкий"},"stems":{"linqi":"desȧ","shangji":"dēsō","lunhui":"dēsā","hundun":"d∅s"},"logos":"DESA({x})"},{"id":"strange","pos":"a","root":"famoh","nat":{"zh":"奇怪","en":"strange","ja":"奇妙な","ko":"이상한","fr":"étrange","de":"seltsam","es":"extraño","ru":"странный"},"stems":{"linqi":"fȧmoh","shangji":"fōmōh","lunhui":"fāmōh","hundun":"f∅m∝h"},"logos":"FAMOH({x})","opp":"familiar"},{"id":"familiar","pos":"a","root":"dopal","nat":{"zh":"熟悉","en":"familiar","ja":"なじみの深い","ko":"익숙한","fr":"familier","de":"vertraut","es":"familiar","ru":"знакомый"},"stems":{"linqi":"dopȧl","shangji":"dōpōl","lunhui":"dōpāl","hundun":"d∝p∝l"},"logos":"DOPAL({x})","opp":"strange"},{"id":"precious","pos":"a","root":"pubi","nat":{"zh":"珍贵","en":"precious","ja":"貴重な","ko":"소중한","fr":"précieux","de":"wertvoll","es":"valioso","ru":"ценный"},"stems":{"linqi":"pubí","shangji":"pūbī","lunhui":"pūbī","hundun":"p∝b"},"logos":"PUBI({x})"},{"id":"hungry","pos":"a","root":"kire","nat":{"zh":"饿","en":"hungry","ja":"お腹が空いた","ko":"배고픈","fr":"affamé","de":"hungrig","es":"hambriento","ru":"голодный"},"stems":{"linqi":"kíre","shangji":"kīrē","lunhui":"kīrē","hundun":"k∝r"},"logos":"KIRE({x})"},{"id":"thirsty","pos":"a","root":"tabeb","nat":{"zh":"渴","en":"thirsty","ja":"喉が渇いた","ko":"목마른","fr":"assoiffé","de":"durstig","es":"sediento","ru":"жаждущий"},"stems":{"linqi":"tȧbeb","shangji":"tōbēb","lunhui":"tābēb","hundun":"t∅b∝b"},"logos":"TABEB({x})"},{"id":"tired","pos":"a","root":"zamit","nat":{"zh":"累","en":"tired","ja":"疲れた","ko":"피곤한","fr":"fatigué","de":"müde","es":"cansado","ru":"усталый"},"stems":{"linqi":"zȧmít","shangji":"zōmīt","lunhui":"zāmīt","hundun":"z∅m∝t"},"logos":"ZAMIT({x})"},{"id":"soon","pos":"adv","root":"koget","nat":{"zh":"不久","en":"soon","ja":"まもなく","ko":"곧","fr":"bientôt","de":"bald","es":"pronto","ru":"скоро"},"stems":{"linqi":"koget","shangji":"kōgēt","lunhui":"kōgēt","hundun":"k∝g∝t"},"logos":"KOGET({x})"},{"id":"already","pos":"adv","root":"hubus","nat":{"zh":"已经","en":"already","ja":"すでに","ko":"이미","fr":"déjà","de":"schon","es":"ya","ru":"уже"},"stems":{"linqi":"hubus","shangji":"hūbūs","lunhui":"hūbūs","hundun":"h∝b∝s"},"logos":"HUBUS({x})"},{"id":"still","pos":"adv","root":"vukag","nat":{"zh":"仍然","en":"still","ja":"まだ","ko":"아직","fr":"encore","de":"noch","es":"todavía","ru":"ещё"},"stems":{"linqi":"vukȧg","shangji":"vūkōg","lunhui":"vūkāg","hundun":"v∝k∝g"},"logos":"VUKAG({x})"},{"id":"almost","pos":"adv","root":"tuze","nat":{"zh":"几乎","en":"almost","ja":"ほとんど","ko":"거의","fr":"presque","de":"fast","es":"casi","ru":"почти"},"stems":{"linqi":"tuze","shangji":"tūzē","lunhui":"tūzē","hundun":"t∝z"},"logos":"TUZE({x})"},{"id":"suddenly","pos":"adv","root":"sivut","nat":{"zh":"突然","en":"suddenly","ja":"突然","ko":"갑자기","fr":"soudain","de":"plötzlich","es":"de repente","ru":"внезапно"},"stems":{"linqi":"sívut","shangji":"sīvūt","lunhui":"sīvūt","hundun":"s∝v∝t"},"logos":"SIVUT({x})"},{"id":"quickly","pos":"adv","root":"hekab","nat":{"zh":"快速地","en":"quickly","ja":"速く","ko":"빠르게","fr":"vite","de":"schnell","es":"rápidamente","ru":"быстро"},"stems":{"linqi":"hekȧb","shangji":"hēkōb","lunhui":"hēkāb","hundun":"h∅k∝b"},"logos":"HEKAB({x})"},{"id":"slowly","pos":"adv","root":"tiliz","nat":{"zh":"缓慢地","en":"slowly","ja":"ゆっくり","ko":"천천히","fr":"lentement","de":"langsam","es":"despacio","ru":"медленно"},"stems":{"linqi":"tíliz","shangji":"tīlīz","lunhui":"tīlīz","hundun":"t∝l∝z"},"logos":"TILIZ({x})"},{"id":"often","pos":"adv","root":"mamof","nat":{"zh":"经常","en":"often","ja":"よく","ko":"자주","fr":"souvent","de":"oft","es":"a menudo","ru":"часто"},"stems":{"linqi":"mȧmof","shangji":"mōmōf","lunhui":"māmōf","hundun":"m∅m∝f"},"logos":"MAMOF({x})"},{"id":"sometimes","pos":"adv","root":"bagil","nat":{"zh":"有时","en":"sometimes","ja":"時々","ko":"가끔","fr":"parfois","de":"manchmal","es":"a veces","ru":"иногда"},"stems":{"linqi":"bȧgíl","shangji":"bōgīl","lunhui":"bāgīl","hundun":"b∅g∝l"},"logos":"BAGIL({x})"},{"id":"forward","pos":"adv","root":"nati","nat":{"zh":"向前","en":"forward","ja":"前へ","ko":"앞으로","fr":"en avant","de":"vorwärts","es":"adelante","ru":"вперёд"},"stems":{"linqi":"nȧtí","shangji":"nōtī","lunhui":"nātī","hundun":"n∅t"},"logos":"NATI({x})"},{"id":"zero","pos":"num","root":"bokam","nat":{"zh":"零","en":"zero","ja":"ゼロ","ko":"영","fr":"zéro","de":"null","es":"cero","ru":"ноль"},"stems":{"linqi":"bokȧm","shangji":"bōkōm","lunhui":"bōkām","hundun":"b∝k∝m"},"logos":"BOKAM({x})"},{"id":"four","pos":"num","root":"heva","nat":{"zh":"四","en":"four","ja":"四","ko":"넷","fr":"quatre","de":"vier","es":"cuatro","ru":"четыре"},"stems":{"linqi":"hevȧ","shangji":"hēvō","lunhui":"hēvā","hundun":"h∅v"},"logos":"HEVA({x})"},{"id":"five","pos":"num","root":"kumit","nat":{"zh":"五","en":"five","ja":"五","ko":"다섯","fr":"cinq","de":"fünf","es":"cinco","ru":"пять"},"stems":{"linqi":"kumít","shangji":"kūmīt","lunhui":"kūmīt","hundun":"k∝m∝t"},"logos":"KUMIT({x})"},{"id":"six","pos":"num","root":"bevu","nat":{"zh":"六","en":"six","ja":"六","ko":"여섯","fr":"six","de":"sechs","es":"seis","ru":"шесть"},"stems":{"linqi":"bevu","shangji":"bēvū","lunhui":"bēvū","hundun":"b∅v"},"logos":"BEVU({x})"},{"id":"seven","pos":"num","root":"sata","nat":{"zh":"七","en":"seven","ja":"七","ko":"일곱","fr":"sept","de":"sieben","es":"siete","ru":"семь"},"stems":{"linqi":"sȧta","shangji":"sōtō","lunhui":"sātā","hundun":"s∅t"},"logos":"SATA({x})"},{"id":"eight","pos":"num","root":"daba","nat":{"zh":"八","en":"eight","ja":"八","ko":"여덟","fr":"huit","de":"acht","es":"ocho","ru":"восемь"},"stems":{"linqi":"dȧba","shangji":"dōbō","lunhui":"dābā","hundun":"d∅b"},"logos":"DABA({x})"},{"id":"nine","pos":"num","root":"sovo","nat":{"zh":"九","en":"nine","ja":"九","ko":"아홉","fr":"neuf","de":"neun","es":"nueve","ru":"девять"},"stems":{"linqi":"sovo","shangji":"sōvō","lunhui":"sōvō","hundun":"s∝v"},"logos":"SOVO({x})"},{"id":"hundred","pos":"num","root":"naza","nat":{"zh":"百","en":"hundred","ja":"百","ko":"백","fr":"cent","de":"hundert","es":"cien","ru":"сто"},"stems":{"linqi":"nȧza","shangji":"nōzō","lunhui":"nāzā","hundun":"n∅z"},"logos":"NAZA({x})"},{"id":"thousand","pos":"num","root":"kidil","nat":{"zh":"千","en":"thousand","ja":"千","ko":"천","fr":"mille","de":"tausend","es":"mil","ru":"тысяча"},"stems":{"linqi":"kídil","shangji":"kīdīl","lunhui":"kīdīl","hundun":"k∝d∝l"},"logos":"KIDIL({x})"}],"phrases":[{"id":"hello","src":"hello","keys":{"zh":["你好","您好","嗨","哈喽"],"en":["hello","hi","hey"],"ja":["こんにちは","やあ","どうも"],"ko":["안녕하세요","안녕"],"fr":["bonjour","salut"],"de":["hallo","guten tag"],"es":["hola"],"ru":["привет","здравствуйте"]},"nat":{"zh":"你好！","en":"Hello!","ja":"こんにちは！","ko":"안녕하세요!","fr":"Bonjour !","de":"Hallo!","es":"¡Hola!","ru":"Привет!"}},{"id":"thanks","src":"thanks","keys":{"zh":["谢谢","谢谢你","感谢"],"en":["thanks","thank you","thank you very much"],"ja":["ありがとう","ありがとうございます"],"ko":["감사합니다","고마워요","고맙습니다"],"fr":["merci","merci beaucoup"],"de":["danke","danke schön","vielen dank"],"es":["gracias","muchas gracias"],"ru":["спасибо","большое спасибо"]},"nat":{"zh":"谢谢！","en":"Thank you!","ja":"ありがとうございます！","ko":"감사합니다!","fr":"Merci !","de":"Danke!","es":"¡Gracias!","ru":"Спасибо!"}},{"id":"sorry","src":"sorry","keys":{"zh":["对不起","抱歉","不好意思"],"en":["sorry","i am sorry","i'm sorry","excuse me"],"ja":["ごめんなさい","すみません"],"ko":["죄송합니다","미안해요","미안합니다"],"fr":["désolé","pardon","excusez-moi"],"de":["entschuldigung","tut mir leid","sorry"],"es":["lo siento","perdón","disculpe"],"ru":["извините","простите","прошу прощения"]},"nat":{"zh":"对不起。","en":"I'm sorry.","ja":"ごめんなさい。","ko":"죄송합니다.","fr":"Désolé.","de":"Entschuldigung.","es":"Lo siento.","ru":"Извините."}},{"id":"please","src":"please","keys":{"zh":["请","拜托"],"en":["please","please do"],"ja":["お願いします","どうぞ"],"ko":["부탁합니다","제발"],"fr":["s'il vous plaît","s'il te plaît"],"de":["bitte"],"es":["por favor"],"ru":["пожалуйста"]},"nat":{"zh":"请。","en":"Please.","ja":"お願いします。","ko":"부탁합니다.","fr":"S'il vous plaît.","de":"Bitte.","es":"Por favor.","ru":"Пожалуйста."}},{"id":"goodbye","src":"goodbye","keys":{"zh":["再见","拜拜"],"en":["goodbye","bye","see you"],"ja":["さようなら","じゃあね","またね"],"ko":["안녕히 가세요","잘 가요","또 봐요"],"fr":["au revoir","salut","à bientôt"],"de":["auf wiedersehen","tschüss","bis bald"],"es":["adiós","hasta luego"],"ru":["до свидания","пока","до встречи"]},"nat":{"zh":"再见！","en":"Goodbye!","ja":"さようなら！","ko":"안녕히 가세요!","fr":"Au revoir !","de":"Auf Wiedersehen!","es":"¡Adiós!","ru":"До свидания!"}},{"id":"yes","src":"yes","keys":{"zh":["是","是的","对","好的"],"en":["yes","yeah","sure"],"ja":["はい","ええ"],"ko":["네","예"],"fr":["oui"],"de":["ja"],"es":["sí"],"ru":["да"]},"nat":{"zh":"是的。","en":"Yes.","ja":"はい。","ko":"네.","fr":"Oui.","de":"Ja.","es":"Sí.","ru":"Да."}},{"id":"no","src":"no","keys":{"zh":["不","不是","不客气"],"en":["no","nope"],"ja":["いいえ","いや"],"ko":["아니요","아니"],"fr":["non"],"de":["nein"],"es":["no"],"ru":["нет"]},"nat":{"zh":"不。","en":"No.","ja":"いいえ。","ko":"아니요.","fr":"Non.","de":"Nein.","es":"No.","ru":"Нет."}},{"id":"love","src":"I love you","keys":{"zh":["我爱你"],"en":["i love you"],"ja":["愛してる","愛しています","好きです"],"ko":["사랑해","사랑해요","사랑합니다"],"fr":["je t'aime"],"de":["ich liebe dich"],"es":["te quiero","te amo"],"ru":["я тебя люблю","я люблю тебя"]},"nat":{"zh":"我爱你。","en":"I love you.","ja":"愛しています。","ko":"사랑해요.","fr":"Je t'aime.","de":"Ich liebe dich.","es":"Te quiero.","ru":"Я тебя люблю."}},{"id":"not_understand","src":"I don't understand","keys":{"zh":["我不理解","我不明白","我不懂"],"en":["i don't understand","i do not understand"],"ja":["わかりません","理解できません"],"ko":["이해하지 못합니다","이해 못해요","모르겠어요"],"fr":["je ne comprends pas"],"de":["ich verstehe nicht"],"es":["no entiendo"],"ru":["я не понимаю"]},"nat":{"zh":"我不理解。","en":"I don't understand.","ja":"わかりません。","ko":"이해하지 못합니다.","fr":"Je ne comprends pas.","de":"Ich verstehe nicht.","es":"No entiendo.","ru":"Я не понимаю."}},{"id":"fine","src":"I am good","keys":{"zh":["我很好","我没事","我还好"],"en":["i am fine","i'm fine","i am good","i'm good"],"ja":["元気です","大丈夫です"],"ko":["잘 지냅니다","괜찮아요"],"fr":["je vais bien"],"de":["mir geht es gut"],"es":["estoy bien"],"ru":["у меня всё хорошо","я в порядке"]},"nat":{"zh":"我很好。","en":"I'm fine.","ja":"元気です。","ko":"잘 지냅니다.","fr":"Je vais bien.","de":"Mir geht es gut.","es":"Estoy bien.","ru":"У меня всё хорошо."}},{"id":"your_name","src":"What is your name?","keys":{"zh":["你叫什么名字","你的名字是什么"],"en":["what is your name","what's your name"],"ja":["お名前は何ですか","名前は何ですか"],"ko":["이름이 무엇입니까","이름이 뭐예요"],"fr":["comment vous appelez-vous","comment tu t'appelles"],"de":["wie heißen sie","wie heißt du"],"es":["cómo te llamas","cómo se llama"],"ru":["как вас зовут","как тебя зовут"]},"nat":{"zh":"你叫什么名字？","en":"What is your name?","ja":"お名前は何ですか？","ko":"이름이 무엇입니까?","fr":"Comment vous appelez-vous ?","de":"Wie heißen Sie?","es":"¿Cómo te llamas?","ru":"Как вас зовут?"}},{"id":"help_me","src":"Help me","keys":{"zh":["帮帮我","帮助我","救命"],"en":["help me","help"],"ja":["助けて","助けてください"],"ko":["도와주세요","살려주세요"],"fr":["aidez-moi","au secours"],"de":["hilf mir","helfen sie mir"],"es":["ayúdame","socorro"],"ru":["помогите мне","помогите"]},"nat":{"zh":"帮帮我！","en":"Help me!","ja":"助けて！","ko":"도와주세요!","fr":"Aidez-moi !","de":"Hilf mir!","es":"¡Ayúdame!","ru":"Помогите мне!"}},{"id":"i_am_hungry","src":"I am hungry","keys":{"zh":["我饿了","我肚子饿","我好饿"],"en":["i am hungry","i'm hungry"],"ja":["お腹が空きました","お腹すいた"],"ko":["배고파요","배가 고픕니다"],"fr":["j'ai faim"],"de":["ich habe hunger","ich bin hungrig"],"es":["tengo hambre"],"ru":["я голоден","я хочу есть"]},"nat":{"zh":"我饿了。","en":"I am hungry.","ja":"お腹が空きました。","ko":"배고파요.","fr":"J'ai faim.","de":"Ich habe Hunger.","es":"Tengo hambre.","ru":"Я голоден."}},{"id":"i_am_thirsty","src":"I am thirsty","keys":{"zh":["我渴了","我口渴"],"en":["i am thirsty","i'm thirsty"],"ja":["喉が渇きました","喉が乾いた"],"ko":["목말라요","목이 마릅니다"],"fr":["j'ai soif"],"de":["ich habe durst"],"es":["tengo sed"],"ru":["я хочу пить","я испытываю жажду"]},"nat":{"zh":"我渴了。","en":"I am thirsty.","ja":"喉が渇きました。","ko":"목말라요.","fr":"J'ai soif.","de":"Ich habe Durst.","es":"Tengo sed.","ru":"Я хочу пить."}},{"id":"i_am_tired","src":"I am tired","keys":{"zh":["我累了","我好累"],"en":["i am tired","i'm tired"],"ja":["疲れました","疲れた"],"ko":["피곤해요","지쳤어요"],"fr":["je suis fatigué","je suis fatiguée"],"de":["ich bin müde"],"es":["estoy cansado","estoy cansada"],"ru":["я устал","я устала"]},"nat":{"zh":"我累了。","en":"I am tired.","ja":"疲れました。","ko":"피곤해요.","fr":"Je suis fatigué.","de":"Ich bin müde.","es":"Estoy cansado.","ru":"Я устал."}},{"id":"i_am_happy","src":"I am happy","keys":{"zh":["我很开心","我很高兴","我开心"],"en":["i am happy","i'm happy","i am glad"],"ja":["嬉しいです","私は幸せです"],"ko":["행복해요","기뻐요"],"fr":["je suis heureux","je suis content"],"de":["ich bin glücklich","ich freue mich"],"es":["estoy feliz","soy feliz"],"ru":["я счастлив","я рад"]},"nat":{"zh":"我很开心。","en":"I am happy.","ja":"嬉しいです。","ko":"행복해요.","fr":"Je suis heureux.","de":"Ich bin glücklich.","es":"Estoy feliz.","ru":"Я счастлив."}},{"id":"i_am_sad","src":"I am sad","keys":{"zh":["我很难过","我难过","我很伤心"],"en":["i am sad","i'm sad"],"ja":["悲しいです","私は悲しい"],"ko":["슬퍼요","우울해요"],"fr":["je suis triste"],"de":["ich bin traurig"],"es":["estoy triste"],"ru":["мне грустно","я грущу"]},"nat":{"zh":"我很难过。","en":"I am sad.","ja":"悲しいです。","ko":"슬퍼요.","fr":"Je suis triste.","de":"Ich bin traurig.","es":"Estoy triste.","ru":"Мне грустно."}},{"id":"want_water","src":"I want water","keys":{"zh":["我想要水","我要喝水","我想喝水"],"en":["i want water","i want some water"],"ja":["水が欲しいです","水をください"],"ko":["물을 원해요","물 주세요"],"fr":["je veux de l'eau"],"de":["ich will wasser","ich möchte wasser"],"es":["quiero agua"],"ru":["я хочу воды","я хочу воду"]},"nat":{"zh":"我想要水。","en":"I want water.","ja":"水が欲しいです。","ko":"물을 원해요.","fr":"Je veux de l'eau.","de":"Ich will Wasser.","es":"Quiero agua.","ru":"Я хочу воды."}},{"id":"want_food","src":"I want food","keys":{"zh":["我想要食物","我想吃东西","我要吃饭"],"en":["i want food","i want something to eat"],"ja":["食べ物が欲しいです","何か食べたいです"],"ko":["음식을 원해요","밥 먹고 싶어요"],"fr":["je veux manger","je veux de la nourriture"],"de":["ich will essen","ich möchte etwas essen"],"es":["quiero comida","quiero comer"],"ru":["я хочу еды","я хочу поесть"]},"nat":{"zh":"我想要食物。","en":"I want food.","ja":"食べ物が欲しいです。","ko":"음식을 원해요.","fr":"Je veux manger.","de":"Ich will essen.","es":"Quiero comida.","ru":"Я хочу еды."}},{"id":"need_help","src":"I need help","keys":{"zh":["我需要帮助","我需要帮忙"],"en":["i need help","i need your help"],"ja":["助けが必要です","手伝ってください"],"ko":["도움이 필요해요","도와주세요"],"fr":["j'ai besoin d'aide"],"de":["ich brauche hilfe"],"es":["necesito ayuda"],"ru":["мне нужна помощь"]},"nat":{"zh":"我需要帮助。","en":"I need help.","ja":"助けが必要です。","ko":"도움이 필요해요.","fr":"J'ai besoin d'aide.","de":"Ich brauche Hilfe.","es":"Necesito ayuda.","ru":"Мне нужна помощь."}},{"id":"dont_know","src":"I do not know","keys":{"zh":["我不知道","我不清楚"],"en":["i don't know","i do not know","i have no idea"],"ja":["わかりません","知りません"],"ko":["몰라요","모르겠어요"],"fr":["je ne sais pas"],"de":["ich weiß es nicht","ich weiß nicht"],"es":["no lo sé","no sé"],"ru":["я не знаю"]},"nat":{"zh":"我不知道。","en":"I don't know.","ja":"わかりません。","ko":"몰라요.","fr":"Je ne sais pas.","de":"Ich weiß es nicht.","es":"No lo sé.","ru":"Я не знаю."}},{"id":"understand_now","src":"I understand now","keys":{"zh":["我现在明白了","我现在懂了","我明白了"],"en":["i understand now","now i understand"],"ja":["今わかりました","理解しました"],"ko":["이제 이해했어요","이해했습니다"],"fr":["je comprends maintenant"],"de":["jetzt verstehe ich"],"es":["ahora entiendo"],"ru":["теперь я понимаю"]},"nat":{"zh":"我现在明白了。","en":"I understand now.","ja":"今わかりました。","ko":"이제 이해했어요.","fr":"Je comprends maintenant.","de":"Jetzt verstehe ich.","es":"Ahora entiendo.","ru":"Теперь я понимаю."}},{"id":"water_cold","src":"The water is cold","keys":{"zh":["水很冷","水是冷的"],"en":["the water is cold","water is cold"],"ja":["水は冷たいです"],"ko":["물은 차갑다","물이 차가워요"],"fr":["l'eau est froide"],"de":["das wasser ist kalt"],"es":["el agua está fría"],"ru":["вода холодная"]},"nat":{"zh":"水很冷。","en":"The water is cold.","ja":"水は冷たいです。","ko":"물은 차갑다.","fr":"L'eau est froide.","de":"Das Wasser ist kalt.","es":"El agua está fría.","ru":"Вода холодная."}},{"id":"wind_cold","src":"The wind is cold","keys":{"zh":["风很冷","风好冷"],"en":["the wind is cold","wind is cold"],"ja":["風が冷たいです"],"ko":["바람이 차가워요"],"fr":["le vent est froid"],"de":["der wind ist kalt"],"es":["el viento es frío"],"ru":["ветер холодный"]},"nat":{"zh":"风很冷。","en":"The wind is cold.","ja":"風が冷たいです。","ko":"바람이 차가워요.","fr":"Le vent est froid.","de":"Der Wind ist kalt.","es":"El viento es frío.","ru":"Ветер холодный."}},{"id":"sun_bright","src":"The sun is bright","keys":{"zh":["太阳很明亮","太阳很亮"],"en":["the sun is bright"],"ja":["太陽が明るいです"],"ko":["태양이 밝아요"],"fr":["le soleil est brillant"],"de":["die sonne ist hell"],"es":["el sol es brillante"],"ru":["солнце яркое"]},"nat":{"zh":"太阳很明亮。","en":"The sun is bright.","ja":"太陽が明るいです。","ko":"태양이 밝아요.","fr":"Le soleil est brillant.","de":"Die Sonne ist hell.","es":"El sol es brillante.","ru":"Солнце яркое."}},{"id":"life_beautiful","src":"Life is beautiful","keys":{"zh":["生命很美好","生活很美好"],"en":["life is beautiful"],"ja":["人生は美しいです","生命は美しい"],"ko":["삶은 아름다워요"],"fr":["la vie est belle"],"de":["das leben ist schön"],"es":["la vida es hermosa","la vida es bella"],"ru":["жизнь прекрасна"]},"nat":{"zh":"生命很美好。","en":"Life is beautiful.","ja":"人生は美しいです。","ko":"삶은 아름다워요.","fr":"La vie est belle.","de":"Das Leben ist schön.","es":"La vida es hermosa.","ru":"Жизнь прекрасна."}},{"id":"knowledge_power","src":"Knowledge is power","keys":{"zh":["知识就是力量","知识是力量"],"en":["knowledge is power"],"ja":["知識は力です"],"ko":["지식은 힘이다"],"fr":["le savoir est le pouvoir"],"de":["wissen ist macht"],"es":["el conocimiento es poder"],"ru":["знание — сила","знание это сила"]},"nat":{"zh":"知识就是力量。","en":"Knowledge is power.","ja":"知識は力です。","ko":"지식은 힘이다.","fr":"Le savoir est le pouvoir.","de":"Wissen ist Macht.","es":"El conocimiento es poder.","ru":"Знание — сила."}},{"id":"time_precious","src":"Time is precious","keys":{"zh":["时间很珍贵","时间宝贵"],"en":["time is precious","time is valuable"],"ja":["時間は貴重です"],"ko":["시간은 소중해요"],"fr":["le temps est précieux"],"de":["zeit ist kostbar","zeit ist wertvoll"],"es":["el tiempo es valioso","el tiempo es precioso"],"ru":["время драгоценно"]},"nat":{"zh":"时间很珍贵。","en":"Time is precious.","ja":"時間は貴重です。","ko":"시간은 소중해요.","fr":"Le temps est précieux.","de":"Zeit ist kostbar.","es":"El tiempo es valioso.","ru":"Время драгоценно."}},{"id":"love_world","src":"I love this world","keys":{"zh":["我爱这个世界"],"en":["i love this world"],"ja":["私はこの世界を愛しています"],"ko":["나는 이 세계를 사랑해요"],"fr":["j'aime ce monde"],"de":["ich liebe diese welt"],"es":["amo este mundo"],"ru":["я люблю этот мир"]},"nat":{"zh":"我爱这个世界。","en":"I love this world.","ja":"私はこの世界を愛しています。","ko":"나는 이 세계를 사랑해요.","fr":"J'aime ce monde.","de":"Ich liebe diese Welt.","es":"Amo este mundo.","ru":"Я люблю этот мир."}},{"id":"please_wait","src":"Please wait","keys":{"zh":["请稍等","请等一等","等一下","请等待"],"en":["please wait","wait a moment","one moment please"],"ja":["少々お待ちください","ちょっと待ってください"],"ko":["잠시만 기다려 주세요","잠깐만요"],"fr":["veuillez patienter","attendez un instant"],"de":["bitte warten","einen moment bitte"],"es":["espere un momento","un momento por favor"],"ru":["пожалуйста, подождите","подождите немного"]},"nat":{"zh":"请稍等。","en":"Please wait.","ja":"少々お待ちください。","ko":"잠시만 기다려 주세요.","fr":"Veuillez patienter.","de":"Bitte warten.","es":"Espere un momento.","ru":"Пожалуйста, подождите."}},{"id":"we_friends","src":"We are friends","keys":{"zh":["我们是朋友"],"en":["we are friends"],"ja":["私たちは友達です"],"ko":["우리는 친구예요","우리는 친구다"],"fr":["nous sommes amis"],"de":["wir sind freunde"],"es":["somos amigos"],"ru":["мы друзья"]},"nat":{"zh":"我们是朋友。","en":"We are friends.","ja":"私たちは友達です。","ko":"우리는 친구예요.","fr":"Nous sommes amis.","de":"Wir sind Freunde.","es":"Somos amigos.","ru":"Мы друзья."}},{"id":"who_are_you","src":"Who are you?","keys":{"zh":["你是谁"],"en":["who are you"],"ja":["あなたは誰ですか"],"ko":["당신은 누구예요","당신은 누구입니까"],"fr":["qui êtes-vous","qui es-tu"],"de":["wer bist du","wer sind sie"],"es":["quién eres","quién es usted"],"ru":["кто ты","кто вы"]},"nat":{"zh":"你是谁？","en":"Who are you?","ja":"あなたは誰ですか？","ko":"당신은 누구예요?","fr":"Qui êtes-vous ?","de":"Wer bist du?","es":"¿Quién eres?","ru":"Кто ты?"}},{"id":"see_tomorrow","src":"See you tomorrow","keys":{"zh":["明天见"],"en":["see you tomorrow"],"ja":["また明日","明日また会いましょう"],"ko":["내일 봐요","내일 만나요"],"fr":["à demain"],"de":["bis morgen"],"es":["hasta mañana"],"ru":["до завтра"]},"nat":{"zh":"明天见。","en":"See you tomorrow.","ja":"また明日。","ko":"내일 봐요.","fr":"À demain.","de":"Bis morgen.","es":"Hasta mañana.","ru":"До завтра."}},{"id":"good_night","src":"Good night","keys":{"zh":["晚安"],"en":["good night","goodnight"],"ja":["おやすみなさい","おやすみ"],"ko":["안녕히 주무세요","잘 자요"],"fr":["bonne nuit"],"de":["gute nacht"],"es":["buenas noches"],"ru":["спокойной ночи"]},"nat":{"zh":"晚安。","en":"Good night.","ja":"おやすみなさい。","ko":"안녕히 주무세요.","fr":"Bonne nuit.","de":"Gute Nacht.","es":"Buenas noches.","ru":"Спокойной ночи."}},{"id":"good_morning","src":"Good morning","keys":{"zh":["早上好","早安"],"en":["good morning"],"ja":["おはようございます","おはよう"],"ko":["좋은 아침이에요","안녕하세요"],"fr":["bonjour"],"de":["guten morgen"],"es":["buenos días"],"ru":["доброе утро"]},"nat":{"zh":"早上好。","en":"Good morning.","ja":"おはようございます。","ko":"좋은 아침이에요.","fr":"Bonjour.","de":"Guten Morgen.","es":"Buenos días.","ru":"Доброе утро."}}],"langs":["zh","en","ja","ko","fr","de","es","ru"]} 由 build_xingyuan.py 注入：{ lex, phrases, langs }

(function (root, factory) {
  var api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.Xingyuan = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function () {
  var DATA = {"lex":[{"id":"i","pos":"pron","root":"ma","nat":{"zh":"我","en":"I","ja":"私","ko":"나","fr":"je","de":"ich","es":"yo","ru":"я"},"stems":{"linqi":"mȧ","shangji":"mō","lunhui":"mā","hundun":"m∅"},"logos":"MA({x})","al_en":["me","my","mine"],"obj_en":"me"},{"id":"you","pos":"pron","root":"ta","nat":{"zh":"你","en":"you","ja":"あなた","ko":"너","fr":"tu","de":"du","es":"tú","ru":"ты"},"stems":{"linqi":"tȧ","shangji":"tō","lunhui":"tā","hundun":"t∅"},"logos":"TA({x})","al_en":["you","your","yours"],"obj_en":"you"},{"id":"he","pos":"pron","root":"ko","nat":{"zh":"他","en":"he","ja":"彼","ko":"그","fr":"il","de":"er","es":"él","ru":"он"},"stems":{"linqi":"ko","shangji":"kō","lunhui":"kō","hundun":"k"},"logos":"KO({x})","al_en":["him","his"],"obj_en":"him"},{"id":"she","pos":"pron","root":"sa","nat":{"zh":"她","en":"she","ja":"彼女","ko":"그녀","fr":"elle","de":"sie","es":"ella","ru":"она"},"stems":{"linqi":"sȧ","shangji":"sō","lunhui":"sā","hundun":"s∅"},"logos":"SA({x})","al_en":["her","hers"],"obj_en":"her"},{"id":"we","pos":"pron","root":"mi","nat":{"zh":"我们","en":"we","ja":"私たち","ko":"우리","fr":"nous","de":"wir","es":"nosotros","ru":"мы"},"stems":{"linqi":"mí","shangji":"mī","lunhui":"mī","hundun":"m"},"logos":"MI({x})","al_en":["us","our","ours"],"obj_en":"us"},{"id":"they","pos":"pron","root":"lu","nat":{"zh":"他们","en":"they","ja":"彼ら","ko":"그들","fr":"ils","de":"sie","es":"ellos","ru":"они"},"stems":{"linqi":"lu","shangji":"lū","lunhui":"lū","hundun":"l"},"logos":"LU({x})","al_en":["them","their","theirs"],"obj_en":"them"},{"id":"who","pos":"pron","root":"peta","nat":{"zh":"谁","en":"who","ja":"誰","ko":"누구","fr":"qui","de":"wer","es":"quién","ru":"кто"},"stems":{"linqi":"petȧ","shangji":"pētō","lunhui":"pētā","hundun":"p∅t"},"logos":"PETA({x})","al_en":["whom","whose"]},{"id":"what","pos":"pron","root":"mume","nat":{"zh":"什么","en":"what","ja":"何","ko":"무엇","fr":"quoi","de":"was","es":"qué","ru":"что"},"stems":{"linqi":"mume","shangji":"mūmē","lunhui":"mūmē","hundun":"m∝m"},"logos":"MUME({x})"},{"id":"one","pos":"num","root":"kinu","nat":{"zh":"一","en":"one","ja":"一","ko":"하나","fr":"un","de":"eins","es":"uno","ru":"один"},"stems":{"linqi":"kínu","shangji":"kīnū","lunhui":"kīnū","hundun":"k∝n"},"logos":"KINU({x})"},{"id":"two","pos":"num","root":"paka","nat":{"zh":"二","en":"two","ja":"二","ko":"둘","fr":"deux","de":"zwei","es":"dos","ru":"два"},"stems":{"linqi":"pȧka","shangji":"pōkō","lunhui":"pākā","hundun":"p∅k"},"logos":"PAKA({x})"},{"id":"three","pos":"num","root":"fuha","nat":{"zh":"三","en":"three","ja":"三","ko":"셋","fr":"trois","de":"drei","es":"tres","ru":"три"},"stems":{"linqi":"fuhȧ","shangji":"fūhō","lunhui":"fūhā","hundun":"f∝h"},"logos":"FUHA({x})"},{"id":"ten","pos":"num","root":"logo","nat":{"zh":"十","en":"ten","ja":"十","ko":"열","fr":"dix","de":"zehn","es":"diez","ru":"десять"},"stems":{"linqi":"logo","shangji":"lōgō","lunhui":"lōgō","hundun":"l∝g"},"logos":"LOGO({x})"},{"id":"life","pos":"n","root":"pipu","nat":{"zh":"生命","en":"life","ja":"生命","ko":"생명","fr":"vie","de":"Leben","es":"vida","ru":"жизнь"},"stems":{"linqi":"pípu","shangji":"pīpū","lunhui":"pīpū","hundun":"p∝p"},"logos":"PIPU({x})","opp":"death","mass":true},{"id":"death","pos":"n","root":"supa","nat":{"zh":"死亡","en":"death","ja":"死","ko":"죽음","fr":"mort","de":"Tod","es":"muerte","ru":"смерть"},"stems":{"linqi":"supȧ","shangji":"sūpō","lunhui":"sūpā","hundun":"s∝p"},"logos":"SUPA({x})","opp":"life","mass":true},{"id":"tree","pos":"n","root":"tar","nat":{"zh":"树","en":"tree","ja":"木","ko":"나무","fr":"arbre","de":"Baum","es":"árbol","ru":"дерево"},"stems":{"linqi":"tȧr","shangji":"tōr","lunhui":"tār","hundun":"t∅r"},"logos":"TAR({x})","gloss_s":"朽木 / 骸骨"},{"id":"flower","pos":"n","root":"hafa","nat":{"zh":"花","en":"flower","ja":"花","ko":"꽃","fr":"fleur","de":"Blume","es":"flor","ru":"цветок"},"stems":{"linqi":"hȧfa","shangji":"hōfō","lunhui":"hāfā","hundun":"h∅f"},"logos":"HAFA({x})"},{"id":"forest","pos":"n","root":"relu","nat":{"zh":"森林","en":"forest","ja":"森","ko":"숲","fr":"forêt","de":"Wald","es":"bosque","ru":"лес"},"stems":{"linqi":"relu","shangji":"rēlū","lunhui":"rēlū","hundun":"r∅l"},"logos":"RELU({x})"},{"id":"water","pos":"n","root":"al","nat":{"zh":"水","en":"water","ja":"水","ko":"물","fr":"eau","de":"Wasser","es":"agua","ru":"вода"},"stems":{"linqi":"ȧl","shangji":"āl","lunhui":"āl","hundun":"∝l"},"logos":"AL({x})","gloss_s":"死水 / 毒液","mass":true},{"id":"fire","pos":"n","root":"kene","nat":{"zh":"火","en":"fire","ja":"火","ko":"불","fr":"feu","de":"Feuer","es":"fuego","ru":"огонь"},"stems":{"linqi":"kene","shangji":"kēnē","lunhui":"kēnē","hundun":"k∅n"},"logos":"KENE({x})","mass":true},{"id":"earth","pos":"n","root":"bime","nat":{"zh":"大地","en":"earth","ja":"大地","ko":"땅","fr":"terre","de":"Erde","es":"tierra","ru":"земля"},"stems":{"linqi":"bíme","shangji":"bīmē","lunhui":"bīmē","hundun":"b∝m"},"logos":"BIME({x})"},{"id":"sky","pos":"n","root":"sote","nat":{"zh":"天空","en":"sky","ja":"空","ko":"하늘","fr":"ciel","de":"Himmel","es":"cielo","ru":"небо"},"stems":{"linqi":"sote","shangji":"sōtē","lunhui":"sōtē","hundun":"s∝t"},"logos":"SOTE({x})"},{"id":"sun","pos":"n","root":"gahe","nat":{"zh":"太阳","en":"sun","ja":"太陽","ko":"해","fr":"soleil","de":"Sonne","es":"sol","ru":"солнце"},"stems":{"linqi":"gȧhe","shangji":"gōhē","lunhui":"gāhē","hundun":"g∅h"},"logos":"GAHE({x})"},{"id":"moon","pos":"n","root":"rime","nat":{"zh":"月亮","en":"moon","ja":"月","ko":"달","fr":"lune","de":"Mond","es":"luna","ru":"луна"},"stems":{"linqi":"ríme","shangji":"rīmē","lunhui":"rīmē","hundun":"r∝m"},"logos":"RIME({x})"},{"id":"star","pos":"n","root":"gafa","nat":{"zh":"星星","en":"star","ja":"星","ko":"별","fr":"étoile","de":"Stern","es":"estrella","ru":"звезда"},"stems":{"linqi":"gȧfa","shangji":"gōfō","lunhui":"gāfā","hundun":"g∅f"},"logos":"GAFA({x})"},{"id":"starlight","pos":"n","root":"silme","nat":{"zh":"星光","en":"starlight","ja":"星光","ko":"별빛","fr":"lumière stellaire","de":"Sternenlicht","es":"luz estelar","ru":"звёздный свет"},"stems":{"linqi":"silme","shangji":"sīlme","lunhui":"sīlme","hundun":"s∝lm"},"logos":"SIL({x})","gloss_s":"黑暗","mass":true},{"id":"light","pos":"n","root":"funa","nat":{"zh":"光明","en":"light","ja":"光","ko":"빛","fr":"lumière","de":"Licht","es":"luz","ru":"свет"},"stems":{"linqi":"funȧ","shangji":"fūnō","lunhui":"fūnā","hundun":"f∝n"},"logos":"FUNA({x})","opp":"darkness","mass":true},{"id":"darkness","pos":"n","root":"dosi","nat":{"zh":"黑暗","en":"darkness","ja":"闇","ko":"어둠","fr":"obscurité","de":"Dunkelheit","es":"oscuridad","ru":"тьма"},"stems":{"linqi":"dosí","shangji":"dōsī","lunhui":"dōsī","hundun":"d∝s"},"logos":"DOSI({x})","opp":"light","mass":true},{"id":"wind","pos":"n","root":"nubo","nat":{"zh":"风","en":"wind","ja":"風","ko":"바람","fr":"vent","de":"Wind","es":"viento","ru":"ветер"},"stems":{"linqi":"nubo","shangji":"nūbō","lunhui":"nūbō","hundun":"n∝b"},"logos":"NUBO({x})","mass":true},{"id":"rain","pos":"n","root":"riva","nat":{"zh":"雨","en":"rain","ja":"雨","ko":"비","fr":"pluie","de":"Regen","es":"lluvia","ru":"дождь"},"stems":{"linqi":"rívȧ","shangji":"rīvō","lunhui":"rīvā","hundun":"r∝v"},"logos":"RIVA({x})","mass":true},{"id":"mountain","pos":"n","root":"zobo","nat":{"zh":"山","en":"mountain","ja":"山","ko":"산","fr":"montagne","de":"Berg","es":"montaña","ru":"гора"},"stems":{"linqi":"zobo","shangji":"zōbō","lunhui":"zōbō","hundun":"z∝b"},"logos":"ZOBO({x})"},{"id":"river","pos":"n","root":"rifo","nat":{"zh":"河","en":"river","ja":"川","ko":"강","fr":"rivière","de":"Fluss","es":"río","ru":"река"},"stems":{"linqi":"rífo","shangji":"rīfō","lunhui":"rīfō","hundun":"r∝f"},"logos":"RIFO({x})"},{"id":"sea","pos":"n","root":"runo","nat":{"zh":"海","en":"sea","ja":"海","ko":"바다","fr":"mer","de":"Meer","es":"mar","ru":"море"},"stems":{"linqi":"runo","shangji":"rūnō","lunhui":"rūnō","hundun":"r∝n"},"logos":"RUNO({x})"},{"id":"home","pos":"n","root":"zogo","nat":{"zh":"家","en":"home","ja":"家","ko":"집","fr":"maison","de":"Haus","es":"casa","ru":"дом"},"stems":{"linqi":"zogo","shangji":"zōgō","lunhui":"zōgō","hundun":"z∝g"},"logos":"ZOGO({x})"},{"id":"world","pos":"n","root":"dira","nat":{"zh":"世界","en":"world","ja":"世界","ko":"세계","fr":"monde","de":"Welt","es":"mundo","ru":"мир"},"stems":{"linqi":"dírȧ","shangji":"dīrō","lunhui":"dīrā","hundun":"d∝r"},"logos":"DIRA({x})"},{"id":"time","pos":"n","root":"pede","nat":{"zh":"时间","en":"time","ja":"時間","ko":"시간","fr":"temps","de":"Zeit","es":"tiempo","ru":"время"},"stems":{"linqi":"pede","shangji":"pēdē","lunhui":"pēdē","hundun":"p∅d"},"logos":"PEDE({x})","mass":true},{"id":"day","pos":"n","root":"huzi","nat":{"zh":"白天","en":"day","ja":"昼","ko":"낮","fr":"jour","de":"Tag","es":"día","ru":"день"},"stems":{"linqi":"huzí","shangji":"hūzī","lunhui":"hūzī","hundun":"h∝z"},"logos":"HUZI({x})","opp":"night"},{"id":"night","pos":"n","root":"sufa","nat":{"zh":"夜晚","en":"night","ja":"夜","ko":"밤","fr":"nuit","de":"Nacht","es":"noche","ru":"ночь"},"stems":{"linqi":"sufȧ","shangji":"sūfō","lunhui":"sūfā","hundun":"s∝f"},"logos":"SUFA({x})","opp":"day"},{"id":"year","pos":"n","root":"koku","nat":{"zh":"年","en":"year","ja":"年","ko":"해","fr":"année","de":"Jahr","es":"año","ru":"год"},"stems":{"linqi":"koku","shangji":"kōkū","lunhui":"kōkū","hundun":"k∝k"},"logos":"KOKU({x})"},{"id":"weather","pos":"n","root":"zatu","nat":{"zh":"天气","en":"weather","ja":"天気","ko":"날씨","fr":"temps","de":"Wetter","es":"tiempo","ru":"погода"},"stems":{"linqi":"zȧtu","shangji":"zōtū","lunhui":"zātū","hundun":"z∅t"},"logos":"ZATU({x})"},{"id":"abyss","pos":"n","root":"refa","nat":{"zh":"深渊","en":"abyss","ja":"深淵","ko":"심연","fr":"abîme","de":"Abgrund","es":"abismo","ru":"бездна"},"stems":{"linqi":"refȧ","shangji":"rēfō","lunhui":"rēfā","hundun":"r∅f"},"logos":"REFA({x})"},{"id":"universe","pos":"n","root":"vivo","nat":{"zh":"宇宙","en":"universe","ja":"宇宙","ko":"우주","fr":"univers","de":"Universum","es":"universo","ru":"вселенная"},"stems":{"linqi":"vívo","shangji":"vīvō","lunhui":"vīvō","hundun":"v∝v"},"logos":"VIVO({x})"},{"id":"origin","pos":"n","root":"roti","nat":{"zh":"起源","en":"origin","ja":"起源","ko":"기원","fr":"origine","de":"Ursprung","es":"origen","ru":"происхождение"},"stems":{"linqi":"rotí","shangji":"rōtī","lunhui":"rōtī","hundun":"r∝t"},"logos":"ROTI({x})"},{"id":"order","pos":"n","root":"dika","nat":{"zh":"秩序","en":"order","ja":"秩序","ko":"질서","fr":"ordre","de":"Ordnung","es":"orden","ru":"порядок"},"stems":{"linqi":"díkȧ","shangji":"dīkō","lunhui":"dīkā","hundun":"d∝k"},"logos":"DIKA({x})","mass":true},{"id":"chaos","pos":"n","root":"maza","nat":{"zh":"混沌","en":"chaos","ja":"混沌","ko":"혼돈","fr":"chaos","de":"Chaos","es":"caos","ru":"хаос"},"stems":{"linqi":"mȧza","shangji":"mōzō","lunhui":"māzā","hundun":"m∅z"},"logos":"MAZA({x})","mass":true},{"id":"logic","pos":"n","root":"muke","nat":{"zh":"逻辑","en":"logic","ja":"論理","ko":"논리","fr":"logique","de":"Logik","es":"lógica","ru":"логика"},"stems":{"linqi":"muke","shangji":"mūkē","lunhui":"mūkē","hundun":"m∝k"},"logos":"MUKE({x})","mass":true},{"id":"soul","pos":"n","root":"zono","nat":{"zh":"灵魂","en":"soul","ja":"魂","ko":"영혼","fr":"âme","de":"Seele","es":"alma","ru":"душа"},"stems":{"linqi":"zono","shangji":"zōnō","lunhui":"zōnō","hundun":"z∝n"},"logos":"ZONO({x})"},{"id":"heart","pos":"n","root":"tuti","nat":{"zh":"心","en":"heart","ja":"心","ko":"마음","fr":"cœur","de":"Herz","es":"corazón","ru":"сердце"},"stems":{"linqi":"tutí","shangji":"tūtī","lunhui":"tūtī","hundun":"t∝t"},"logos":"TUTI({x})"},{"id":"dream","pos":"n","root":"hunu","nat":{"zh":"梦","en":"dream","ja":"夢","ko":"꿈","fr":"rêve","de":"Traum","es":"sueño","ru":"мечта"},"stems":{"linqi":"hunu","shangji":"hūnū","lunhui":"hūnū","hundun":"h∝n"},"logos":"HUNU({x})"},{"id":"hope","pos":"n","root":"vani","nat":{"zh":"希望","en":"hope","ja":"希望","ko":"희망","fr":"espoir","de":"Hoffnung","es":"esperanza","ru":"надежда"},"stems":{"linqi":"vȧní","shangji":"vōnī","lunhui":"vānī","hundun":"v∅n"},"logos":"VANI({x})","mass":true},{"id":"peace","pos":"n","root":"muli","nat":{"zh":"和平","en":"peace","ja":"平和","ko":"평화","fr":"paix","de":"Frieden","es":"paz","ru":"мир"},"stems":{"linqi":"mulí","shangji":"mūlī","lunhui":"mūlī","hundun":"m∝l"},"logos":"MULI({x})","opp":"war","mass":true},{"id":"war","pos":"n","root":"gone","nat":{"zh":"战争","en":"war","ja":"戦争","ko":"전쟁","fr":"guerre","de":"Krieg","es":"guerra","ru":"война"},"stems":{"linqi":"gone","shangji":"gōnē","lunhui":"gōnē","hundun":"g∝n"},"logos":"GONE({x})","opp":"peace","mass":true},{"id":"freedom","pos":"n","root":"lemu","nat":{"zh":"自由","en":"freedom","ja":"自由","ko":"자유","fr":"liberté","de":"Freiheit","es":"libertad","ru":"свобода"},"stems":{"linqi":"lemu","shangji":"lēmū","lunhui":"lēmū","hundun":"l∅m"},"logos":"LEMU({x})","mass":true},{"id":"truth","pos":"n","root":"dumi","nat":{"zh":"真理","en":"truth","ja":"真理","ko":"진리","fr":"vérité","de":"Wahrheit","es":"verdad","ru":"истина"},"stems":{"linqi":"dumí","shangji":"dūmī","lunhui":"dūmī","hundun":"d∝m"},"logos":"DUMI({x})","mass":true},{"id":"knowledge","pos":"n","root":"pepo","nat":{"zh":"知识","en":"knowledge","ja":"知識","ko":"지식","fr":"savoir","de":"Wissen","es":"conocimiento","ru":"знание"},"stems":{"linqi":"pepo","shangji":"pēpō","lunhui":"pēpō","hundun":"p∅p"},"logos":"PEPO({x})","mass":true},{"id":"wisdom","pos":"n","root":"boti","nat":{"zh":"智慧","en":"wisdom","ja":"知恵","ko":"지혜","fr":"sagesse","de":"Weisheit","es":"sabiduría","ru":"мудрость"},"stems":{"linqi":"botí","shangji":"bōtī","lunhui":"bōtī","hundun":"b∝t"},"logos":"BOTI({x})","mass":true},{"id":"word","pos":"n","root":"ruha","nat":{"zh":"词语","en":"word","ja":"言葉","ko":"단어","fr":"mot","de":"Wort","es":"palabra","ru":"слово"},"stems":{"linqi":"ruhȧ","shangji":"rūhō","lunhui":"rūhā","hundun":"r∝h"},"logos":"RUHA({x})"},{"id":"language","pos":"n","root":"mebe","nat":{"zh":"语言","en":"language","ja":"言語","ko":"언어","fr":"langue","de":"Sprache","es":"lengua","ru":"язык"},"stems":{"linqi":"mebe","shangji":"mēbē","lunhui":"mēbē","hundun":"m∅b"},"logos":"MEBE({x})"},{"id":"name","pos":"n","root":"fahu","nat":{"zh":"名字","en":"name","ja":"名前","ko":"이름","fr":"nom","de":"Name","es":"nombre","ru":"имя"},"stems":{"linqi":"fȧhu","shangji":"fōhū","lunhui":"fāhū","hundun":"f∅h"},"logos":"FAHU({x})"},{"id":"book","pos":"n","root":"naba","nat":{"zh":"书","en":"book","ja":"本","ko":"책","fr":"livre","de":"Buch","es":"libro","ru":"книга"},"stems":{"linqi":"nȧba","shangji":"nōbō","lunhui":"nābā","hundun":"n∅b"},"logos":"NABA({x})"},{"id":"story","pos":"n","root":"kohu","nat":{"zh":"故事","en":"story","ja":"物語","ko":"이야기","fr":"histoire","de":"Geschichte","es":"historia","ru":"история"},"stems":{"linqi":"kohu","shangji":"kōhū","lunhui":"kōhū","hundun":"k∝h"},"logos":"KOHU({x})"},{"id":"friend","pos":"n","root":"deto","nat":{"zh":"朋友","en":"friend","ja":"友達","ko":"친구","fr":"ami","de":"Freund","es":"amigo","ru":"друг"},"stems":{"linqi":"deto","shangji":"dētō","lunhui":"dētō","hundun":"d∅t"},"logos":"DETO({x})"},{"id":"family","pos":"n","root":"bovu","nat":{"zh":"家庭","en":"family","ja":"家族","ko":"가족","fr":"famille","de":"Familie","es":"familia","ru":"семья"},"stems":{"linqi":"bovu","shangji":"bōvū","lunhui":"bōvū","hundun":"b∝v"},"logos":"BOVU({x})"},{"id":"child","pos":"n","root":"vuzi","nat":{"zh":"孩子","en":"child","ja":"子供","ko":"아이","fr":"enfant","de":"Kind","es":"niño","ru":"ребёнок"},"stems":{"linqi":"vuzí","shangji":"vūzī","lunhui":"vūzī","hundun":"v∝z"},"logos":"VUZI({x})"},{"id":"person","pos":"n","root":"kamo","nat":{"zh":"人","en":"person","ja":"人","ko":"사람","fr":"personne","de":"Person","es":"persona","ru":"человек"},"stems":{"linqi":"kȧmo","shangji":"kōmō","lunhui":"kāmō","hundun":"k∅m"},"logos":"KAMO({x})"},{"id":"bird","pos":"n","root":"nevu","nat":{"zh":"鸟","en":"bird","ja":"鳥","ko":"새","fr":"oiseau","de":"Vogel","es":"pájaro","ru":"птица"},"stems":{"linqi":"nevu","shangji":"nēvū","lunhui":"nēvū","hundun":"n∅v"},"logos":"NEVU({x})"},{"id":"cat","pos":"n","root":"lima","nat":{"zh":"猫","en":"cat","ja":"猫","ko":"고양이","fr":"chat","de":"Katze","es":"gato","ru":"кошка"},"stems":{"linqi":"límȧ","shangji":"līmō","lunhui":"līmā","hundun":"l∝m"},"logos":"LIMA({x})"},{"id":"dog","pos":"n","root":"vati","nat":{"zh":"狗","en":"dog","ja":"犬","ko":"개","fr":"chien","de":"Hund","es":"perro","ru":"собака"},"stems":{"linqi":"vȧtí","shangji":"vōtī","lunhui":"vātī","hundun":"v∅t"},"logos":"VATI({x})"},{"id":"fish","pos":"n","root":"badu","nat":{"zh":"鱼","en":"fish","ja":"魚","ko":"물고기","fr":"poisson","de":"Fisch","es":"pez","ru":"рыба"},"stems":{"linqi":"bȧdu","shangji":"bōdū","lunhui":"bādū","hundun":"b∅d"},"logos":"BADU({x})"},{"id":"food","pos":"n","root":"ludo","nat":{"zh":"食物","en":"food","ja":"食べ物","ko":"음식","fr":"nourriture","de":"Essen","es":"comida","ru":"еда"},"stems":{"linqi":"ludo","shangji":"lūdō","lunhui":"lūdō","hundun":"l∝d"},"logos":"LUDO({x})","mass":true},{"id":"eye","pos":"n","root":"pudo","nat":{"zh":"眼睛","en":"eye","ja":"目","ko":"눈","fr":"œil","de":"Auge","es":"ojo","ru":"глаз"},"stems":{"linqi":"pudo","shangji":"pūdō","lunhui":"pūdō","hundun":"p∝d"},"logos":"PUDO({x})"},{"id":"hand","pos":"n","root":"zaru","nat":{"zh":"手","en":"hand","ja":"手","ko":"손","fr":"main","de":"Hand","es":"mano","ru":"рука"},"stems":{"linqi":"zȧru","shangji":"zōrū","lunhui":"zārū","hundun":"z∅r"},"logos":"ZARU({x})"},{"id":"head","pos":"n","root":"ramo","nat":{"zh":"头","en":"head","ja":"頭","ko":"머리","fr":"tête","de":"Kopf","es":"cabeza","ru":"голова"},"stems":{"linqi":"rȧmo","shangji":"rōmō","lunhui":"rāmō","hundun":"r∅m"},"logos":"RAMO({x})"},{"id":"body","pos":"n","root":"suze","nat":{"zh":"身体","en":"body","ja":"体","ko":"몸","fr":"corps","de":"Körper","es":"cuerpo","ru":"тело"},"stems":{"linqi":"suze","shangji":"sūzē","lunhui":"sūzē","hundun":"s∝z"},"logos":"SUZE({x})"},{"id":"mind","pos":"n","root":"hera","nat":{"zh":"心智","en":"mind","ja":"精神","ko":"마음","fr":"esprit","de":"Geist","es":"mente","ru":"ум"},"stems":{"linqi":"herȧ","shangji":"hērō","lunhui":"hērā","hundun":"h∅r"},"logos":"HERA({x})"},{"id":"school","pos":"n","root":"toso","nat":{"zh":"学校","en":"school","ja":"学校","ko":"학교","fr":"école","de":"Schule","es":"escuela","ru":"школа"},"stems":{"linqi":"toso","shangji":"tōsō","lunhui":"tōsō","hundun":"t∝s"},"logos":"TOSO({x})"},{"id":"teacher","pos":"n","root":"keko","nat":{"zh":"老师","en":"teacher","ja":"先生","ko":"선생님","fr":"professeur","de":"Lehrer","es":"profesor","ru":"учитель"},"stems":{"linqi":"keko","shangji":"kēkō","lunhui":"kēkō","hundun":"k∅k"},"logos":"KEKO({x})"},{"id":"student","pos":"n","root":"sepen","nat":{"zh":"学生","en":"student","ja":"学生","ko":"학생","fr":"élève","de":"Student","es":"estudiante","ru":"студент"},"stems":{"linqi":"sepen","shangji":"sēpēn","lunhui":"sēpēn","hundun":"s∅p∝n"},"logos":"SEPEN({x})"},{"id":"power","pos":"n","root":"vuse","nat":{"zh":"力量","en":"power","ja":"力","ko":"힘","fr":"pouvoir","de":"Kraft","es":"poder","ru":"сила"},"stems":{"linqi":"vuse","shangji":"vūsē","lunhui":"vūsē","hundun":"v∝s"},"logos":"VUSE({x})","mass":true},{"id":"void","pos":"n","root":"ladu","nat":{"zh":"虚无","en":"void","ja":"虚無","ko":"공허","fr":"vide","de":"Leere","es":"vacío","ru":"пустота"},"stems":{"linqi":"lȧdu","shangji":"lōdū","lunhui":"lādū","hundun":"l∅d"},"logos":"LADU({x})","mass":true},{"id":"exist","pos":"v","root":"puko","nat":{"zh":"存在","en":"exist","ja":"存在する","ko":"존재하다","fr":"exister","de":"existieren","es":"existir","ru":"существовать"},"stems":{"linqi":"puko","shangji":"pūkō","lunhui":"pūkō","hundun":"p∝k"},"logos":"PUKO({x})","ongoing":true},{"id":"live","pos":"v","root":"fego","nat":{"zh":"活着","en":"live","ja":"生きる","ko":"살다","fr":"vivre","de":"leben","es":"vivir","ru":"жить"},"stems":{"linqi":"fego","shangji":"fēgō","lunhui":"fēgō","hundun":"f∅g"},"logos":"FEGO({x})","opp":"die","ongoing":true},{"id":"die","pos":"v","root":"puto","nat":{"zh":"死亡","en":"die","ja":"死ぬ","ko":"죽다","fr":"mourir","de":"sterben","es":"morir","ru":"умирать"},"stems":{"linqi":"puto","shangji":"pūtō","lunhui":"pūtō","hundun":"p∝t"},"logos":"PUTO({x})","opp":"live"},{"id":"grow","pos":"v","root":"wel","nat":{"zh":"生长","en":"grow","ja":"育つ","ko":"자라다","fr":"grandir","de":"wachsen","es":"crecer","ru":"расти"},"stems":{"linqi":"wel","shangji":"wel","lunhui":"wēl","hundun":"w∝l"},"logos":"ΔΨ({x})>0","opp":"decay","gloss_s":"剥落 / 衰退","ongoing":true},{"id":"decay","pos":"v","root":"line","nat":{"zh":"衰败","en":"decay","ja":"朽ちる","ko":"쇠하다","fr":"se dégrader","de":"verfallen","es":"decaer","ru":"разрушаться"},"stems":{"linqi":"líne","shangji":"līnē","lunhui":"līnē","hundun":"l∝n"},"logos":"ΔΨ({x})<0","opp":"grow","ongoing":true},{"id":"change","pos":"v","root":"ragu","nat":{"zh":"变化","en":"change","ja":"変わる","ko":"변하다","fr":"changer","de":"sich verändern","es":"cambiar","ru":"меняться"},"stems":{"linqi":"rȧgu","shangji":"rōgū","lunhui":"rāgū","hundun":"r∅g"},"logos":"RAGU({x})","ongoing":true},{"id":"return","pos":"v","root":"talra","nat":{"zh":"回归","en":"return","ja":"帰る","ko":"돌아오다","fr":"revenir","de":"zurückkehren","es":"regresar","ru":"возвращаться"},"stems":{"linqi":"talȧr","shangji":"tālōr","lunhui":"tālār","hundun":"t∝lr"},"logos":"VEC({x})","gloss_s":"永远放逐","ongoing":true},{"id":"move","pos":"v","root":"nura","nat":{"zh":"移动","en":"move","ja":"動く","ko":"움직이다","fr":"bouger","de":"sich bewegen","es":"moverse","ru":"двигаться"},"stems":{"linqi":"nurȧ","shangji":"nūrō","lunhui":"nūrā","hundun":"n∝r"},"logos":"NURA({x})","ongoing":true},{"id":"flow","pos":"v","root":"hlora","nat":{"zh":"流动","en":"flow","ja":"流れる","ko":"흐르다","fr":"couler","de":"fließen","es":"fluir","ru":"течь"},"stems":{"linqi":"hlora","shangji":"hlōrō","lunhui":"hlōrā","hundun":"hl∝r"},"logos":"FLOW({x})","ongoing":true},{"id":"shine","pos":"v","root":"roze","nat":{"zh":"闪耀","en":"shine","ja":"輝く","ko":"빛나다","fr":"briller","de":"scheinen","es":"brillar","ru":"сиять"},"stems":{"linqi":"roze","shangji":"rōzē","lunhui":"rōzē","hundun":"r∝z"},"logos":"ROZE({x})","ongoing":true},{"id":"see","pos":"v","root":"bose","nat":{"zh":"看见","en":"see","ja":"見る","ko":"보다","fr":"voir","de":"sehen","es":"ver","ru":"видеть"},"stems":{"linqi":"bose","shangji":"bōsē","lunhui":"bōsē","hundun":"b∝s"},"logos":"BOSE({x},{y})","trans":true},{"id":"speak","pos":"v","root":"fofi","nat":{"zh":"说","en":"speak","ja":"話す","ko":"말하다","fr":"parler","de":"sprechen","es":"hablar","ru":"говорить"},"stems":{"linqi":"fofí","shangji":"fōfī","lunhui":"fōfī","hundun":"f∝f"},"logos":"FOFI({x},{y})","trans":true},{"id":"read","pos":"v","root":"fopa","nat":{"zh":"阅读","en":"read","ja":"読む","ko":"읽다","fr":"lire","de":"lesen","es":"leer","ru":"читать"},"stems":{"linqi":"fopȧ","shangji":"fōpō","lunhui":"fōpā","hundun":"f∝p"},"logos":"FOPA({x},{y})","trans":true},{"id":"write","pos":"v","root":"hesi","nat":{"zh":"写","en":"write","ja":"書く","ko":"쓰다","fr":"écrire","de":"schreiben","es":"escribir","ru":"писать"},"stems":{"linqi":"hesí","shangji":"hēsī","lunhui":"hēsī","hundun":"h∅s"},"logos":"HESI({x},{y})","trans":true},{"id":"learn","pos":"v","root":"goke","nat":{"zh":"学习","en":"learn","ja":"学ぶ","ko":"배우다","fr":"apprendre","de":"lernen","es":"aprender","ru":"учиться"},"stems":{"linqi":"goke","shangji":"gōkē","lunhui":"gōkē","hundun":"g∝k"},"logos":"GOKE({x},{y})","trans":true},{"id":"know","pos":"v","root":"ziti","nat":{"zh":"知道","en":"know","ja":"知る","ko":"알다","fr":"savoir","de":"wissen","es":"saber","ru":"знать"},"stems":{"linqi":"zíti","shangji":"zītī","lunhui":"zītī","hundun":"z∝t"},"logos":"ZITI({x},{y})","trans":true},{"id":"think","pos":"v","root":"movu","nat":{"zh":"思考","en":"think","ja":"考える","ko":"생각하다","fr":"penser","de":"denken","es":"pensar","ru":"думать"},"stems":{"linqi":"movu","shangji":"mōvū","lunhui":"mōvū","hundun":"m∝v"},"logos":"MOVU({x})"},{"id":"understand","pos":"v","root":"nohe","nat":{"zh":"理解","en":"understand","ja":"理解する","ko":"이해하다","fr":"comprendre","de":"verstehen","es":"entender","ru":"понимать"},"stems":{"linqi":"nohe","shangji":"nōhē","lunhui":"nōhē","hundun":"n∝h"},"logos":"NOHE({x},{y})","trans":true},{"id":"love","pos":"v","root":"nola","nat":{"zh":"爱","en":"love","ja":"愛する","ko":"사랑하다","fr":"aimer","de":"lieben","es":"amar","ru":"любить"},"stems":{"linqi":"nolȧ","shangji":"nōlō","lunhui":"nōlā","hundun":"n∝l"},"logos":"NOLA({x},{y})","trans":true},{"id":"want","pos":"v","root":"bala","nat":{"zh":"想要","en":"want","ja":"望む","ko":"원하다","fr":"vouloir","de":"wollen","es":"querer","ru":"хотеть"},"stems":{"linqi":"bȧla","shangji":"bōlō","lunhui":"bālā","hundun":"b∅l"},"logos":"BALA({x},{y})","trans":true},{"id":"need","pos":"v","root":"feta","nat":{"zh":"需要","en":"need","ja":"必要とする","ko":"필요하다","fr":"avoir besoin de","de":"brauchen","es":"necesitar","ru":"нуждаться"},"stems":{"linqi":"fetȧ","shangji":"fētō","lunhui":"fētā","hundun":"f∅t"},"logos":"FETA({x},{y})","trans":true},{"id":"give","pos":"v","root":"kifi","nat":{"zh":"给予","en":"give","ja":"与える","ko":"주다","fr":"donner","de":"geben","es":"dar","ru":"давать"},"stems":{"linqi":"kífi","shangji":"kīfī","lunhui":"kīfī","hundun":"k∝f"},"logos":"KIFI({x},{y})","opp":"take","trans":true},{"id":"take","pos":"v","root":"halo","nat":{"zh":"拿","en":"take","ja":"取る","ko":"가져가다","fr":"prendre","de":"nehmen","es":"tomar","ru":"брать"},"stems":{"linqi":"hȧlo","shangji":"hōlō","lunhui":"hālō","hundun":"h∅l"},"logos":"HALO({x},{y})","opp":"give","trans":true},{"id":"make","pos":"v","root":"niti","nat":{"zh":"制作","en":"make","ja":"作る","ko":"만들다","fr":"faire","de":"machen","es":"hacer","ru":"делать"},"stems":{"linqi":"níti","shangji":"nītī","lunhui":"nītī","hundun":"n∝t"},"logos":"NITI({x},{y})","trans":true},{"id":"create","pos":"v","root":"hato","nat":{"zh":"创造","en":"create","ja":"創造する","ko":"창조하다","fr":"créer","de":"erschaffen","es":"crear","ru":"создавать"},"stems":{"linqi":"hȧto","shangji":"hōtō","lunhui":"hātō","hundun":"h∅t"},"logos":"HATO({x},{y})","opp":"destroy","trans":true},{"id":"destroy","pos":"v","root":"kumi","nat":{"zh":"毁灭","en":"destroy","ja":"破壊する","ko":"파괴하다","fr":"détruire","de":"zerstören","es":"destruir","ru":"разрушать"},"stems":{"linqi":"kumí","shangji":"kūmī","lunhui":"kūmī","hundun":"k∝m"},"logos":"KUMI({x},{y})","opp":"create","trans":true},{"id":"open","pos":"v","root":"gale","nat":{"zh":"打开","en":"open","ja":"開ける","ko":"열다","fr":"ouvrir","de":"öffnen","es":"abrir","ru":"открывать"},"stems":{"linqi":"gȧle","shangji":"gōlē","lunhui":"gālē","hundun":"g∅l"},"logos":"GALE({x},{y})","opp":"close","trans":true},{"id":"close","pos":"v","root":"sapu","nat":{"zh":"关闭","en":"close","ja":"閉じる","ko":"닫다","fr":"fermer","de":"schließen","es":"cerrar","ru":"закрывать"},"stems":{"linqi":"sȧpu","shangji":"sōpū","lunhui":"sāpū","hundun":"s∅p"},"logos":"SAPU({x},{y})","opp":"open","trans":true},{"id":"go","pos":"v","root":"bone","nat":{"zh":"去","en":"go","ja":"行く","ko":"가다","fr":"aller","de":"gehen","es":"ir","ru":"идти"},"stems":{"linqi":"bone","shangji":"bōnē","lunhui":"bōnē","hundun":"b∝n"},"logos":"BONE({x})","opp":"come"},{"id":"come","pos":"v","root":"rano","nat":{"zh":"来","en":"come","ja":"来る","ko":"오다","fr":"venir","de":"kommen","es":"venir","ru":"приходить"},"stems":{"linqi":"rȧno","shangji":"rōnō","lunhui":"rānō","hundun":"r∅n"},"logos":"RANO({x})","opp":"go"},{"id":"walk","pos":"v","root":"numi","nat":{"zh":"走","en":"walk","ja":"歩く","ko":"걷다","fr":"marcher","de":"gehen","es":"caminar","ru":"ходить"},"stems":{"linqi":"numí","shangji":"nūmī","lunhui":"nūmī","hundun":"n∝m"},"logos":"NUMI({x})","ongoing":true},{"id":"run","pos":"v","root":"ruda","nat":{"zh":"跑","en":"run","ja":"走る","ko":"달리다","fr":"courir","de":"laufen","es":"correr","ru":"бегать"},"stems":{"linqi":"rudȧ","shangji":"rūdō","lunhui":"rūdā","hundun":"r∝d"},"logos":"RUDA({x})","ongoing":true},{"id":"fly","pos":"v","root":"raba","nat":{"zh":"飞","en":"fly","ja":"飛ぶ","ko":"날다","fr":"voler","de":"fliegen","es":"volar","ru":"летать"},"stems":{"linqi":"rȧba","shangji":"rōbō","lunhui":"rābā","hundun":"r∅b"},"logos":"RABA({x})","ongoing":true},{"id":"eat","pos":"v","root":"redo","nat":{"zh":"吃","en":"eat","ja":"食べる","ko":"먹다","fr":"manger","de":"essen","es":"comer","ru":"есть"},"stems":{"linqi":"redo","shangji":"rēdō","lunhui":"rēdō","hundun":"r∅d"},"logos":"REDO({x},{y})","trans":true},{"id":"drink","pos":"v","root":"hoso","nat":{"zh":"喝","en":"drink","ja":"飲む","ko":"마시다","fr":"boire","de":"trinken","es":"beber","ru":"пить"},"stems":{"linqi":"hoso","shangji":"hōsō","lunhui":"hōsō","hundun":"h∝s"},"logos":"HOSO({x},{y})","trans":true},{"id":"sleep","pos":"v","root":"kasu","nat":{"zh":"睡觉","en":"sleep","ja":"眠る","ko":"자다","fr":"dormir","de":"schlafen","es":"dormir","ru":"спать"},"stems":{"linqi":"kȧsu","shangji":"kōsū","lunhui":"kāsū","hundun":"k∅s"},"logos":"KASU({x})"},{"id":"work","pos":"v","root":"hehi","nat":{"zh":"工作","en":"work","ja":"働く","ko":"일하다","fr":"travailler","de":"arbeiten","es":"trabajar","ru":"работать"},"stems":{"linqi":"hehí","shangji":"hēhī","lunhui":"hēhī","hundun":"h∅h"},"logos":"HEHI({x})","ongoing":true},{"id":"play","pos":"v","root":"vera","nat":{"zh":"玩","en":"play","ja":"遊ぶ","ko":"놀다","fr":"jouer","de":"spielen","es":"jugar","ru":"играть"},"stems":{"linqi":"verȧ","shangji":"vērō","lunhui":"vērā","hundun":"v∅r"},"logos":"VERA({x})","ongoing":true},{"id":"help","pos":"v","root":"fabe","nat":{"zh":"帮助","en":"help","ja":"助ける","ko":"돕다","fr":"aider","de":"helfen","es":"ayudar","ru":"помогать"},"stems":{"linqi":"fȧbe","shangji":"fōbē","lunhui":"fābē","hundun":"f∅b"},"logos":"FABE({x},{y})","trans":true},{"id":"find","pos":"v","root":"kaza","nat":{"zh":"找到","en":"find","ja":"見つける","ko":"찾다","fr":"trouver","de":"finden","es":"encontrar","ru":"находить"},"stems":{"linqi":"kȧza","shangji":"kōzō","lunhui":"kāzā","hundun":"k∅z"},"logos":"KAZA({x},{y})","trans":true},{"id":"search","pos":"v","root":"solu","nat":{"zh":"寻找","en":"search","ja":"探す","ko":"탐색하다","fr":"chercher","de":"suchen","es":"buscar","ru":"искать"},"stems":{"linqi":"solu","shangji":"sōlū","lunhui":"sōlū","hundun":"s∝l"},"logos":"SOLU({x},{y})","ongoing":true,"trans":true,"enprep":"for"},{"id":"wait","pos":"v","root":"dodig","nat":{"zh":"等待","en":"wait","ja":"待つ","ko":"기다리다","fr":"attendre","de":"warten","es":"esperar","ru":"ждать"},"stems":{"linqi":"dodíg","shangji":"dōdīg","lunhui":"dōdīg","hundun":"d∝d∝g"},"logos":"DODIG({x})","ongoing":true,"enprep":"for"},{"id":"use","pos":"v","root":"hika","nat":{"zh":"使用","en":"use","ja":"使う","ko":"사용하다","fr":"utiliser","de":"benutzen","es":"usar","ru":"использовать"},"stems":{"linqi":"híkȧ","shangji":"hīkō","lunhui":"hīkā","hundun":"h∝k"},"logos":"HIKA({x},{y})","trans":true},{"id":"remember","pos":"v","root":"lika","nat":{"zh":"记得","en":"remember","ja":"覚える","ko":"기억하다","fr":"se souvenir","de":"sich erinnern","es":"recordar","ru":"помнить"},"stems":{"linqi":"líkȧ","shangji":"līkō","lunhui":"līkā","hundun":"l∝k"},"logos":"LIKA({x},{y})","opp":"forget","trans":true},{"id":"forget","pos":"v","root":"nefo","nat":{"zh":"忘记","en":"forget","ja":"忘れる","ko":"잊다","fr":"oublier","de":"vergessen","es":"olvidar","ru":"забывать"},"stems":{"linqi":"nefo","shangji":"nēfō","lunhui":"nēfō","hundun":"n∅f"},"logos":"NEFO({x},{y})","opp":"remember","trans":true},{"id":"cycle","pos":"v","root":"tuhi","nat":{"zh":"循环","en":"cycle","ja":"循環する","ko":"순환하다","fr":"cycler","de":"kreisen","es":"ciclar","ru":"циклироваться"},"stems":{"linqi":"tuhí","shangji":"tūhī","lunhui":"tūhī","hundun":"t∝h"},"logos":"TUHI({x})","ongoing":true},{"id":"have","pos":"v","root":"lero","nat":{"zh":"有","en":"have","ja":"持つ","ko":"가지다","fr":"avoir","de":"haben","es":"tener","ru":"иметь"},"stems":{"linqi":"lero","shangji":"lērō","lunhui":"lērō","hundun":"l∅r"},"logos":"LERO({x},{y})","trans":true},{"id":"big","pos":"a","root":"zesi","nat":{"zh":"大","en":"big","ja":"大きい","ko":"큰","fr":"grand","de":"groß","es":"grande","ru":"большой"},"stems":{"linqi":"zesí","shangji":"zēsī","lunhui":"zēsī","hundun":"z∅s"},"logos":"ZESI({x})","opp":"small"},{"id":"small","pos":"a","root":"vudu","nat":{"zh":"小","en":"small","ja":"小さい","ko":"작은","fr":"petit","de":"klein","es":"pequeño","ru":"маленький"},"stems":{"linqi":"vudu","shangji":"vūdū","lunhui":"vūdū","hundun":"v∝d"},"logos":"VUDU({x})","opp":"big"},{"id":"good","pos":"a","root":"resi","nat":{"zh":"好","en":"good","ja":"良い","ko":"좋은","fr":"bon","de":"gut","es":"bueno","ru":"хороший"},"stems":{"linqi":"resí","shangji":"rēsī","lunhui":"rēsī","hundun":"r∅s"},"logos":"RESI({x})","opp":"bad"},{"id":"bad","pos":"a","root":"lili","nat":{"zh":"坏","en":"bad","ja":"悪い","ko":"나쁜","fr":"mauvais","de":"schlecht","es":"malo","ru":"плохой"},"stems":{"linqi":"líli","shangji":"līlī","lunhui":"līlī","hundun":"l∝l"},"logos":"LILI({x})","opp":"good"},{"id":"new","pos":"a","root":"gosa","nat":{"zh":"新","en":"new","ja":"新しい","ko":"새로운","fr":"nouveau","de":"neu","es":"nuevo","ru":"новый"},"stems":{"linqi":"gosȧ","shangji":"gōsō","lunhui":"gōsā","hundun":"g∝s"},"logos":"GOSA({x})","opp":"old"},{"id":"old","pos":"a","root":"nake","nat":{"zh":"旧","en":"old","ja":"古い","ko":"오래된","fr":"vieux","de":"alt","es":"viejo","ru":"старый"},"stems":{"linqi":"nȧke","shangji":"nōkē","lunhui":"nākē","hundun":"n∅k"},"logos":"NAKE({x})","opp":"new"},{"id":"beautiful","pos":"a","root":"bugu","nat":{"zh":"美","en":"beautiful","ja":"美しい","ko":"아름다운","fr":"beau","de":"schön","es":"hermoso","ru":"красивый"},"stems":{"linqi":"bugu","shangji":"būgū","lunhui":"būgū","hundun":"b∝g"},"logos":"BUGU({x})"},{"id":"bright","pos":"a","root":"tina","nat":{"zh":"明亮","en":"bright","ja":"明るい","ko":"밝은","fr":"lumineux","de":"hell","es":"brillante","ru":"яркий"},"stems":{"linqi":"tínȧ","shangji":"tīnō","lunhui":"tīnā","hundun":"t∝n"},"logos":"TINA({x})","opp":"dark"},{"id":"dark","pos":"a","root":"punu","nat":{"zh":"黑暗的","en":"dark","ja":"暗い","ko":"어두운","fr":"sombre","de":"dunkel","es":"oscuro","ru":"тёмный"},"stems":{"linqi":"punu","shangji":"pūnū","lunhui":"pūnū","hundun":"p∝n"},"logos":"PUNU({x})","opp":"bright"},{"id":"cold","pos":"a","root":"gaga","nat":{"zh":"冷","en":"cold","ja":"寒い","ko":"추운","fr":"froid","de":"kalt","es":"frío","ru":"холодный"},"stems":{"linqi":"gȧga","shangji":"gōgō","lunhui":"gāgā","hundun":"g∅g"},"logos":"GAGA({x})","opp":"warm"},{"id":"warm","pos":"a","root":"huri","nat":{"zh":"温暖","en":"warm","ja":"暖かい","ko":"따뜻한","fr":"chaud","de":"warm","es":"cálido","ru":"тёплый"},"stems":{"linqi":"hurí","shangji":"hūrī","lunhui":"hūrī","hundun":"h∝r"},"logos":"HURI({x})","opp":"cold"},{"id":"deep","pos":"a","root":"kopav","nat":{"zh":"深","en":"deep","ja":"深い","ko":"깊은","fr":"profond","de":"tief","es":"profundo","ru":"глубокий"},"stems":{"linqi":"kopȧv","shangji":"kōpōv","lunhui":"kōpāv","hundun":"k∝p∝v"},"logos":"KOPAV({x})"},{"id":"true","pos":"a","root":"gepe","nat":{"zh":"真实","en":"true","ja":"真実の","ko":"참된","fr":"vrai","de":"wahr","es":"verdadero","ru":"истинный"},"stems":{"linqi":"gepe","shangji":"gēpē","lunhui":"gēpē","hundun":"g∅p"},"logos":"GEPE({x})","opp":"false"},{"id":"false","pos":"a","root":"favo","nat":{"zh":"虚假","en":"false","ja":"偽りの","ko":"거짓의","fr":"faux","de":"falsch","es":"falso","ru":"ложный"},"stems":{"linqi":"fȧvo","shangji":"fōvō","lunhui":"fāvō","hundun":"f∅v"},"logos":"FAVO({x})","opp":"true"},{"id":"strong","pos":"a","root":"tamu","nat":{"zh":"强","en":"strong","ja":"強い","ko":"강한","fr":"fort","de":"stark","es":"fuerte","ru":"сильный"},"stems":{"linqi":"tȧmu","shangji":"tōmū","lunhui":"tāmū","hundun":"t∅m"},"logos":"TAMU({x})"},{"id":"quiet","pos":"a","root":"tete","nat":{"zh":"安静","en":"quiet","ja":"静かな","ko":"조용한","fr":"calme","de":"still","es":"silencioso","ru":"тихий"},"stems":{"linqi":"tete","shangji":"tētē","lunhui":"tētē","hundun":"t∅t"},"logos":"TETE({x})"},{"id":"fast","pos":"a","root":"hapu","nat":{"zh":"快","en":"fast","ja":"速い","ko":"빠른","fr":"rapide","de":"schnell","es":"rápido","ru":"быстрый"},"stems":{"linqi":"hȧpu","shangji":"hōpū","lunhui":"hāpū","hundun":"h∅p"},"logos":"HAPU({x})","opp":"slow"},{"id":"slow","pos":"a","root":"tuko","nat":{"zh":"慢","en":"slow","ja":"遅い","ko":"느린","fr":"lent","de":"langsam","es":"lento","ru":"медленный"},"stems":{"linqi":"tuko","shangji":"tūkō","lunhui":"tūkō","hundun":"t∝k"},"logos":"TUKO({x})","opp":"fast"},{"id":"happy","pos":"a","root":"vula","nat":{"zh":"快乐","en":"happy","ja":"嬉しい","ko":"행복한","fr":"heureux","de":"glücklich","es":"feliz","ru":"счастливый"},"stems":{"linqi":"vulȧ","shangji":"vūlō","lunhui":"vūlā","hundun":"v∝l"},"logos":"VULA({x})","opp":"sad"},{"id":"sad","pos":"a","root":"zumi","nat":{"zh":"悲伤","en":"sad","ja":"悲しい","ko":"슬픈","fr":"triste","de":"traurig","es":"triste","ru":"печальный"},"stems":{"linqi":"zumí","shangji":"zūmī","lunhui":"zūmī","hundun":"z∝m"},"logos":"ZUMI({x})","opp":"happy"},{"id":"peaceful","pos":"a","root":"bule","nat":{"zh":"和平的","en":"peaceful","ja":"平和な","ko":"평화로운","fr":"paisible","de":"friedlich","es":"pacífico","ru":"мирный"},"stems":{"linqi":"bule","shangji":"būlē","lunhui":"būlē","hundun":"b∝l"},"logos":"BULE({x})"},{"id":"free","pos":"a","root":"fafo","nat":{"zh":"自由的","en":"free","ja":"自由な","ko":"자유로운","fr":"libre","de":"frei","es":"libre","ru":"свободный"},"stems":{"linqi":"fȧfo","shangji":"fōfō","lunhui":"fāfō","hundun":"f∅f"},"logos":"FAFO({x})"},{"id":"eternal","pos":"a","root":"zufi","nat":{"zh":"永恒","en":"eternal","ja":"永遠の","ko":"영원한","fr":"éternel","de":"ewig","es":"eterno","ru":"вечный"},"stems":{"linqi":"zufí","shangji":"zūfī","lunhui":"zūfī","hundun":"z∝f"},"logos":"ZUFI({x})"},{"id":"full","pos":"a","root":"maku","nat":{"zh":"满","en":"full","ja":"満ちた","ko":"가득한","fr":"plein","de":"voll","es":"lleno","ru":"полный"},"stems":{"linqi":"mȧku","shangji":"mōkū","lunhui":"mākū","hundun":"m∅k"},"logos":"MAKU({x})","opp":"empty"},{"id":"empty","pos":"a","root":"kodu","nat":{"zh":"空","en":"empty","ja":"空の","ko":"빈","fr":"vide","de":"leer","es":"vacío","ru":"пустой"},"stems":{"linqi":"kodu","shangji":"kōdū","lunhui":"kōdū","hundun":"k∝d"},"logos":"KODU({x})","opp":"full"},{"id":"many","pos":"a","root":"mutu","nat":{"zh":"多","en":"many","ja":"多い","ko":"많은","fr":"nombreux","de":"viele","es":"muchos","ru":"много"},"stems":{"linqi":"mutu","shangji":"mūtū","lunhui":"mūtū","hundun":"m∝t"},"logos":"MUTU({x})"},{"id":"same","pos":"a","root":"seli","nat":{"zh":"相同","en":"same","ja":"同じ","ko":"같은","fr":"même","de":"gleich","es":"mismo","ru":"одинаковый"},"stems":{"linqi":"selí","shangji":"sēlī","lunhui":"sēlī","hundun":"s∅l"},"logos":"SELI({x})"},{"id":"very","pos":"adv","root":"gebu","nat":{"zh":"很","en":"very","ja":"とても","ko":"매우","fr":"très","de":"sehr","es":"muy","ru":"очень"},"stems":{"linqi":"gebu","shangji":"gēbū","lunhui":"gēbū","hundun":"g∅b"},"logos":"GEBU({x})"},{"id":"also","pos":"adv","root":"damo","nat":{"zh":"也","en":"also","ja":"も","ko":"또한","fr":"aussi","de":"auch","es":"también","ru":"тоже"},"stems":{"linqi":"dȧmo","shangji":"dōmō","lunhui":"dāmō","hundun":"d∅m"},"logos":"DAMO({x})"},{"id":"together","pos":"adv","root":"gezi","nat":{"zh":"一起","en":"together","ja":"一緒に","ko":"함께","fr":"ensemble","de":"zusammen","es":"juntos","ru":"вместе"},"stems":{"linqi":"gezí","shangji":"gēzī","lunhui":"gēzī","hundun":"g∅z"},"logos":"GEZI({x})"},{"id":"always","pos":"adv","root":"fese","nat":{"zh":"总是","en":"always","ja":"いつも","ko":"항상","fr":"toujours","de":"immer","es":"siempre","ru":"всегда"},"stems":{"linqi":"fese","shangji":"fēsē","lunhui":"fēsē","hundun":"f∅s"},"logos":"FESE({x})"},{"id":"never","pos":"adv","root":"lelo","nat":{"zh":"从不","en":"never","ja":"決して","ko":"결코","fr":"jamais","de":"nie","es":"nunca","ru":"никогда"},"stems":{"linqi":"lelo","shangji":"lēlō","lunhui":"lēlō","hundun":"l∅l"},"logos":"LELO({x})"},{"id":"again","pos":"adv","root":"laka","nat":{"zh":"再次","en":"again","ja":"再び","ko":"다시","fr":"encore","de":"wieder","es":"otra vez","ru":"снова"},"stems":{"linqi":"lȧka","shangji":"lōkō","lunhui":"lākā","hundun":"l∅k"},"logos":"LAKA({x})"},{"id":"only","pos":"adv","root":"zudi","nat":{"zh":"只","en":"only","ja":"だけ","ko":"만","fr":"seulement","de":"nur","es":"solo","ru":"только"},"stems":{"linqi":"zudí","shangji":"zūdī","lunhui":"zūdī","hundun":"z∝d"},"logos":"ZUDI({x})"},{"id":"today","pos":"adv","root":"melo","nat":{"zh":"今天","en":"today","ja":"今日","ko":"오늘","fr":"aujourd'hui","de":"heute","es":"hoy","ru":"сегодня"},"stems":{"linqi":"melo","shangji":"mēlō","lunhui":"mēlō","hundun":"m∅l"},"logos":"MELO({x})"},{"id":"tomorrow","pos":"adv","root":"simu","nat":{"zh":"明天","en":"tomorrow","ja":"明日","ko":"내일","fr":"demain","de":"morgen","es":"mañana","ru":"завтра"},"stems":{"linqi":"símu","shangji":"sīmū","lunhui":"sīmū","hundun":"s∝m"},"logos":"SIMU({x})"},{"id":"yesterday","pos":"adv","root":"maru","nat":{"zh":"昨天","en":"yesterday","ja":"昨日","ko":"어제","fr":"hier","de":"gestern","es":"ayer","ru":"вчера"},"stems":{"linqi":"mȧru","shangji":"mōrū","lunhui":"mārū","hundun":"m∅r"},"logos":"MARU({x})"},{"id":"now","pos":"adv","root":"kelig","nat":{"zh":"现在","en":"now","ja":"今","ko":"지금","fr":"maintenant","de":"jetzt","es":"ahora","ru":"сейчас"},"stems":{"linqi":"kelíg","shangji":"kēlīg","lunhui":"kēlīg","hundun":"k∅l∝g"},"logos":"KELIG({x})"},{"id":"here","pos":"adv","root":"luto","nat":{"zh":"这里","en":"here","ja":"ここ","ko":"여기","fr":"ici","de":"hier","es":"aquí","ru":"здесь"},"stems":{"linqi":"luto","shangji":"lūtō","lunhui":"lūtō","hundun":"l∝t"},"logos":"LUTO({x})"},{"id":"maybe","pos":"adv","root":"dari","nat":{"zh":"也许","en":"maybe","ja":"たぶん","ko":"아마","fr":"peut-être","de":"vielleicht","es":"quizás","ru":"может быть"},"stems":{"linqi":"dȧrí","shangji":"dōrī","lunhui":"dārī","hundun":"d∅r"},"logos":"DARI({x})"},{"id":"please","pos":"adv","root":"bure","nat":{"zh":"请","en":"please","ja":"お願いします","ko":"부탁합니다","fr":"s'il vous plaît","de":"bitte","es":"por favor","ru":"пожалуйста"},"stems":{"linqi":"bure","shangji":"būrē","lunhui":"būrē","hundun":"b∝r"},"logos":"BURE({x})"},{"id":"thanks","pos":"adv","root":"pizu","nat":{"zh":"谢谢","en":"thanks","ja":"ありがとう","ko":"감사합니다","fr":"merci","de":"danke","es":"gracias","ru":"спасибо"},"stems":{"linqi":"pízu","shangji":"pīzū","lunhui":"pīzū","hundun":"p∝z"},"logos":"PIZU({x})"},{"id":"hello","pos":"adv","root":"duhu","nat":{"zh":"你好","en":"hello","ja":"こんにちは","ko":"안녕하세요","fr":"bonjour","de":"hallo","es":"hola","ru":"привет"},"stems":{"linqi":"duhu","shangji":"dūhū","lunhui":"dūhū","hundun":"d∝h"},"logos":"DUHU({x})"},{"id":"goodbye","pos":"adv","root":"kipin","nat":{"zh":"再见","en":"goodbye","ja":"さようなら","ko":"안녕히 가세요","fr":"au revoir","de":"auf Wiedersehen","es":"adiós","ru":"до свидания"},"stems":{"linqi":"kípin","shangji":"kīpīn","lunhui":"kīpīn","hundun":"k∝p∝n"},"logos":"KIPIN({x})"},{"id":"yes","pos":"adv","root":"nipe","nat":{"zh":"是","en":"yes","ja":"はい","ko":"네","fr":"oui","de":"ja","es":"sí","ru":"да"},"stems":{"linqi":"nípe","shangji":"nīpē","lunhui":"nīpē","hundun":"n∝p"},"logos":"NIPE({x})"},{"id":"no","pos":"adv","root":"zafa","nat":{"zh":"不","en":"no","ja":"いいえ","ko":"아니요","fr":"non","de":"nein","es":"no","ru":"нет"},"stems":{"linqi":"zȧfa","shangji":"zōfō","lunhui":"zāfā","hundun":"z∅f"},"logos":"ZAFA({x})"},{"id":"sorry","pos":"adv","root":"bifi","nat":{"zh":"对不起","en":"sorry","ja":"ごめんなさい","ko":"죄송합니다","fr":"désolé","de":"Entschuldigung","es":"lo siento","ru":"извините"},"stems":{"linqi":"bífi","shangji":"bīfī","lunhui":"bīfī","hundun":"b∝f"},"logos":"BIFI({x})"},{"id":"all","pos":"adv","root":"ruri","nat":{"zh":"一切","en":"all","ja":"すべて","ko":"모든","fr":"tout","de":"alle","es":"todo","ru":"всё"},"stems":{"linqi":"rurí","shangji":"rūrī","lunhui":"rūrī","hundun":"r∝r"},"logos":"RURI({x})"},{"id":"minute","pos":"n","root":"liza","nat":{"zh":"分钟","en":"minute","ja":"分","ko":"분","fr":"minute","de":"Minute","es":"minuto","ru":"минута"},"stems":{"linqi":"lízȧ","shangji":"līzō","lunhui":"līzā","hundun":"l∝z"},"logos":"LIZA({x})"},{"id":"hour","pos":"n","root":"zulu","nat":{"zh":"小时","en":"hour","ja":"時","ko":"시","fr":"heure","de":"Stunde","es":"hora","ru":"час"},"stems":{"linqi":"zulu","shangji":"zūlū","lunhui":"zūlū","hundun":"z∝l"},"logos":"ZULU({x})"},{"id":"week","pos":"n","root":"guva","nat":{"zh":"周","en":"week","ja":"週","ko":"주","fr":"semaine","de":"Woche","es":"semana","ru":"неделя"},"stems":{"linqi":"guvȧ","shangji":"gūvō","lunhui":"gūvā","hundun":"g∝v"},"logos":"GUVA({x})"},{"id":"month","pos":"n","root":"live","nat":{"zh":"月份","en":"month","ja":"月","ko":"달","fr":"mois","de":"Monat","es":"mes","ru":"месяц"},"stems":{"linqi":"líve","shangji":"līvē","lunhui":"līvē","hundun":"l∝v"},"logos":"LIVE({x})"},{"id":"morning","pos":"n","root":"seki","nat":{"zh":"早晨","en":"morning","ja":"朝","ko":"아침","fr":"matin","de":"Morgen","es":"mañana","ru":"утро"},"stems":{"linqi":"sekí","shangji":"sēkī","lunhui":"sēkī","hundun":"s∅k"},"logos":"SEKI({x})"},{"id":"afternoon","pos":"n","root":"dopa","nat":{"zh":"下午","en":"afternoon","ja":"午後","ko":"오후","fr":"après-midi","de":"Nachmittag","es":"tarde","ru":"полдень"},"stems":{"linqi":"dopȧ","shangji":"dōpō","lunhui":"dōpā","hundun":"d∝p"},"logos":"DOPA({x})"},{"id":"evening","pos":"n","root":"zedo","nat":{"zh":"傍晚","en":"evening","ja":"夕方","ko":"저녁","fr":"soir","de":"Abend","es":"atardecer","ru":"вечер"},"stems":{"linqi":"zedo","shangji":"zēdō","lunhui":"zēdō","hundun":"z∅d"},"logos":"ZEDO({x})"},{"id":"season","pos":"n","root":"vube","nat":{"zh":"季节","en":"season","ja":"季節","ko":"계절","fr":"saison","de":"Jahreszeit","es":"estación","ru":"сезон"},"stems":{"linqi":"vube","shangji":"vūbē","lunhui":"vūbē","hundun":"v∝b"},"logos":"VUBE({x})"},{"id":"spring","pos":"n","root":"pevo","nat":{"zh":"春天","en":"spring","ja":"春","ko":"봄","fr":"printemps","de":"Frühling","es":"primavera","ru":"весна"},"stems":{"linqi":"pevo","shangji":"pēvō","lunhui":"pēvō","hundun":"p∅v"},"logos":"PEVO({x})"},{"id":"summer","pos":"n","root":"late","nat":{"zh":"夏天","en":"summer","ja":"夏","ko":"여름","fr":"été","de":"Sommer","es":"verano","ru":"лето"},"stems":{"linqi":"lȧte","shangji":"lōtē","lunhui":"lātē","hundun":"l∅t"},"logos":"LATE({x})"},{"id":"autumn","pos":"n","root":"paho","nat":{"zh":"秋天","en":"autumn","ja":"秋","ko":"가을","fr":"automne","de":"Herbst","es":"otoño","ru":"осень"},"stems":{"linqi":"pȧho","shangji":"pōhō","lunhui":"pāhō","hundun":"p∅h"},"logos":"PAHO({x})"},{"id":"winter","pos":"n","root":"mepi","nat":{"zh":"冬天","en":"winter","ja":"冬","ko":"겨울","fr":"hiver","de":"Winter","es":"invierno","ru":"зима"},"stems":{"linqi":"mepí","shangji":"mēpī","lunhui":"mēpī","hundun":"m∅p"},"logos":"MEPI({x})"},{"id":"cloud","pos":"n","root":"matu","nat":{"zh":"云","en":"cloud","ja":"雲","ko":"구름","fr":"nuage","de":"Wolke","es":"nube","ru":"облако"},"stems":{"linqi":"mȧtu","shangji":"mōtū","lunhui":"mātū","hundun":"m∅t"},"logos":"MATU({x})"},{"id":"snow","pos":"n","root":"pupib","nat":{"zh":"雪","en":"snow","ja":"雪","ko":"눈","fr":"neige","de":"Schnee","es":"nieve","ru":"снег"},"stems":{"linqi":"pupíb","shangji":"pūpīb","lunhui":"pūpīb","hundun":"p∝p∝b"},"logos":"PUPIB({x})","mass":true},{"id":"ice","pos":"n","root":"dolo","nat":{"zh":"冰","en":"ice","ja":"氷","ko":"얼음","fr":"glace","de":"Eis","es":"hielo","ru":"лёд"},"stems":{"linqi":"dolo","shangji":"dōlō","lunhui":"dōlō","hundun":"d∝l"},"logos":"DOLO({x})","mass":true},{"id":"storm","pos":"n","root":"voke","nat":{"zh":"风暴","en":"storm","ja":"嵐","ko":"폭풍","fr":"tempête","de":"Sturm","es":"tormenta","ru":"буря"},"stems":{"linqi":"voke","shangji":"vōkē","lunhui":"vōkē","hundun":"v∝k"},"logos":"VOKE({x})"},{"id":"stone","pos":"n","root":"zaku","nat":{"zh":"石头","en":"stone","ja":"石","ko":"돌","fr":"pierre","de":"Stein","es":"piedra","ru":"камень"},"stems":{"linqi":"zȧku","shangji":"zōkū","lunhui":"zākū","hundun":"z∅k"},"logos":"ZAKU({x})"},{"id":"land","pos":"n","root":"lohi","nat":{"zh":"土地","en":"land","ja":"土地","ko":"땅","fr":"terre","de":"Boden","es":"tierra","ru":"суша"},"stems":{"linqi":"lohí","shangji":"lōhī","lunhui":"lōhī","hundun":"l∝h"},"logos":"LOHI({x})","mass":true},{"id":"island","pos":"n","root":"zabe","nat":{"zh":"岛","en":"island","ja":"島","ko":"섬","fr":"île","de":"Insel","es":"isla","ru":"остров"},"stems":{"linqi":"zȧbe","shangji":"zōbē","lunhui":"zābē","hundun":"z∅b"},"logos":"ZABE({x})"},{"id":"field","pos":"n","root":"bafi","nat":{"zh":"田野","en":"field","ja":"野原","ko":"들판","fr":"champ","de":"Feld","es":"campo","ru":"поле"},"stems":{"linqi":"bȧfí","shangji":"bōfī","lunhui":"bāfī","hundun":"b∅f"},"logos":"BAFI({x})"},{"id":"valley","pos":"n","root":"gimov","nat":{"zh":"山谷","en":"valley","ja":"谷","ko":"계곡","fr":"vallée","de":"Tal","es":"valle","ru":"долина"},"stems":{"linqi":"gímov","shangji":"gīmōv","lunhui":"gīmōv","hundun":"g∝m∝v"},"logos":"GIMOV({x})"},{"id":"cave","pos":"n","root":"dozeb","nat":{"zh":"洞穴","en":"cave","ja":"洞窟","ko":"동굴","fr":"grotte","de":"Höhle","es":"cueva","ru":"пещера"},"stems":{"linqi":"dozeb","shangji":"dōzēb","lunhui":"dōzēb","hundun":"d∝z∝b"},"logos":"DOZEB({x})"},{"id":"desert","pos":"n","root":"tasi","nat":{"zh":"沙漠","en":"desert","ja":"砂漠","ko":"사막","fr":"désert","de":"Wüste","es":"desierto","ru":"пустыня"},"stems":{"linqi":"tȧsí","shangji":"tōsī","lunhui":"tāsī","hundun":"t∅s"},"logos":"TASI({x})"},{"id":"wave","pos":"n","root":"zava","nat":{"zh":"波浪","en":"wave","ja":"波","ko":"파도","fr":"vague","de":"Welle","es":"ola","ru":"волна"},"stems":{"linqi":"zȧva","shangji":"zōvō","lunhui":"zāvā","hundun":"z∅v"},"logos":"ZAVA({x})"},{"id":"shadow","pos":"n","root":"tituk","nat":{"zh":"影子","en":"shadow","ja":"影","ko":"그림자","fr":"ombre","de":"Schatten","es":"sombra","ru":"тень"},"stems":{"linqi":"títuk","shangji":"tītūk","lunhui":"tītūk","hundun":"t∝t∝k"},"logos":"TITUK({x})"},{"id":"sound","pos":"n","root":"kila","nat":{"zh":"声音","en":"sound","ja":"音","ko":"소리","fr":"son","de":"Klang","es":"sonido","ru":"звук"},"stems":{"linqi":"kílȧ","shangji":"kīlō","lunhui":"kīlā","hundun":"k∝l"},"logos":"KILA({x})"},{"id":"color","pos":"n","root":"mipi","nat":{"zh":"颜色","en":"color","ja":"色","ko":"색","fr":"couleur","de":"Farbe","es":"color","ru":"цвет"},"stems":{"linqi":"mípi","shangji":"mīpī","lunhui":"mīpī","hundun":"m∝p"},"logos":"MIPI({x})"},{"id":"ear","pos":"n","root":"dote","nat":{"zh":"耳朵","en":"ear","ja":"耳","ko":"귀","fr":"oreille","de":"Ohr","es":"oreja","ru":"ухо"},"stems":{"linqi":"dote","shangji":"dōtē","lunhui":"dōtē","hundun":"d∝t"},"logos":"DOTE({x})"},{"id":"mouth","pos":"n","root":"gufo","nat":{"zh":"嘴巴","en":"mouth","ja":"口","ko":"입","fr":"bouche","de":"Mund","es":"boca","ru":"рот"},"stems":{"linqi":"gufo","shangji":"gūfō","lunhui":"gūfō","hundun":"g∝f"},"logos":"GUFO({x})"},{"id":"face","pos":"n","root":"muro","nat":{"zh":"脸","en":"face","ja":"顔","ko":"얼굴","fr":"visage","de":"Gesicht","es":"cara","ru":"лицо"},"stems":{"linqi":"muro","shangji":"mūrō","lunhui":"mūrō","hundun":"m∝r"},"logos":"MURO({x})"},{"id":"foot","pos":"n","root":"rero","nat":{"zh":"脚","en":"foot","ja":"足","ko":"발","fr":"pied","de":"Fuß","es":"pie","ru":"нога"},"stems":{"linqi":"rero","shangji":"rērō","lunhui":"rērō","hundun":"r∅r"},"logos":"RERO({x})"},{"id":"blood","pos":"n","root":"tahe","nat":{"zh":"血液","en":"blood","ja":"血","ko":"피","fr":"sang","de":"Blut","es":"sangre","ru":"кровь"},"stems":{"linqi":"tȧhe","shangji":"tōhē","lunhui":"tāhē","hundun":"t∅h"},"logos":"TAHE({x})","mass":true},{"id":"bone","pos":"n","root":"zopu","nat":{"zh":"骨头","en":"bone","ja":"骨","ko":"뼈","fr":"os","de":"Knochen","es":"hueso","ru":"кость"},"stems":{"linqi":"zopu","shangji":"zōpū","lunhui":"zōpū","hundun":"z∝p"},"logos":"ZOPU({x})"},{"id":"breath","pos":"n","root":"kota","nat":{"zh":"呼吸","en":"breath","ja":"息","ko":"숨","fr":"souffle","de":"Atem","es":"aliento","ru":"дыхание"},"stems":{"linqi":"kotȧ","shangji":"kōtō","lunhui":"kōtā","hundun":"k∝t"},"logos":"KOTA({x})","mass":true},{"id":"health","pos":"n","root":"hane","nat":{"zh":"健康","en":"health","ja":"健康","ko":"건강","fr":"santé","de":"Gesundheit","es":"salud","ru":"здоровье"},"stems":{"linqi":"hȧne","shangji":"hōnē","lunhui":"hānē","hundun":"h∅n"},"logos":"HANE({x})","mass":true},{"id":"medicine","pos":"n","root":"fadi","nat":{"zh":"药物","en":"medicine","ja":"薬","ko":"약","fr":"médicament","de":"Medizin","es":"medicina","ru":"лекарство"},"stems":{"linqi":"fȧdí","shangji":"fōdī","lunhui":"fādī","hundun":"f∅d"},"logos":"FADI({x})"},{"id":"pain","pos":"n","root":"fubo","nat":{"zh":"疼痛","en":"pain","ja":"痛み","ko":"고통","fr":"douleur","de":"Schmerz","es":"dolor","ru":"боль"},"stems":{"linqi":"fubo","shangji":"fūbō","lunhui":"fūbō","hundun":"f∝b"},"logos":"FUBO({x})"},{"id":"task","pos":"n","root":"ditag","nat":{"zh":"任务","en":"task","ja":"タスク","ko":"과제","fr":"tâche","de":"Aufgabe","es":"tarea","ru":"задача"},"stems":{"linqi":"dítȧg","shangji":"dītōg","lunhui":"dītāg","hundun":"d∝t∝g"},"logos":"DITAG({x})"},{"id":"plan","pos":"n","root":"funum","nat":{"zh":"计划","en":"plan","ja":"計画","ko":"계획","fr":"plan","de":"Plan","es":"plan","ru":"план"},"stems":{"linqi":"funum","shangji":"fūnūm","lunhui":"fūnūm","hundun":"f∝n∝m"},"logos":"FUNUM({x})"},{"id":"idea","pos":"n","root":"fotu","nat":{"zh":"想法","en":"idea","ja":"アイデア","ko":"아이디어","fr":"idée","de":"Idee","es":"idea","ru":"идея"},"stems":{"linqi":"fotu","shangji":"fōtū","lunhui":"fōtū","hundun":"f∝t"},"logos":"FOTU({x})"},{"id":"question","pos":"n","root":"pavek","nat":{"zh":"问题","en":"question","ja":"質問","ko":"질문","fr":"question","de":"Frage","es":"pregunta","ru":"вопрос"},"stems":{"linqi":"pȧvek","shangji":"pōvēk","lunhui":"pāvēk","hundun":"p∅v∝k"},"logos":"PAVEK({x})"},{"id":"answer","pos":"n","root":"tazu","nat":{"zh":"答案","en":"answer","ja":"答え","ko":"대답","fr":"réponse","de":"Antwort","es":"respuesta","ru":"ответ"},"stems":{"linqi":"tȧzu","shangji":"tōzū","lunhui":"tāzū","hundun":"t∅z"},"logos":"TAZU({x})"},{"id":"message","pos":"n","root":"tage","nat":{"zh":"消息","en":"message","ja":"メッセージ","ko":"메시지","fr":"message","de":"Nachricht","es":"mensaje","ru":"сообщение"},"stems":{"linqi":"tȧge","shangji":"tōgē","lunhui":"tāgē","hundun":"t∅g"},"logos":"TAGE({x})"},{"id":"letter","pos":"n","root":"mavi","nat":{"zh":"信件","en":"letter","ja":"手紙","ko":"편지","fr":"lettre","de":"Brief","es":"carta","ru":"письмо"},"stems":{"linqi":"mȧví","shangji":"mōvī","lunhui":"māvī","hundun":"m∅v"},"logos":"MAVI({x})"},{"id":"news","pos":"n","root":"besol","nat":{"zh":"新闻","en":"news","ja":"ニュース","ko":"뉴스","fr":"nouvelles","de":"Nachrichten","es":"noticias","ru":"новости"},"stems":{"linqi":"besol","shangji":"bēsōl","lunhui":"bēsōl","hundun":"b∅s∝l"},"logos":"BESOL({x})","mass":true},{"id":"money","pos":"n","root":"tuda","nat":{"zh":"钱","en":"money","ja":"お金","ko":"돈","fr":"argent","de":"Geld","es":"dinero","ru":"деньги"},"stems":{"linqi":"tudȧ","shangji":"tūdō","lunhui":"tūdā","hundun":"t∝d"},"logos":"TUDA({x})","mass":true},{"id":"price","pos":"n","root":"lana","nat":{"zh":"价格","en":"price","ja":"価格","ko":"가격","fr":"prix","de":"Preis","es":"precio","ru":"цена"},"stems":{"linqi":"lȧna","shangji":"lōnō","lunhui":"lānā","hundun":"l∅n"},"logos":"LANA({x})"},{"id":"market","pos":"n","root":"hetot","nat":{"zh":"市场","en":"market","ja":"市場","ko":"시장","fr":"marché","de":"Markt","es":"mercado","ru":"рынок"},"stems":{"linqi":"hetot","shangji":"hētōt","lunhui":"hētōt","hundun":"h∅t∝t"},"logos":"HETOT({x})"},{"id":"company","pos":"n","root":"nuse","nat":{"zh":"公司","en":"company","ja":"会社","ko":"회사","fr":"entreprise","de":"Unternehmen","es":"empresa","ru":"компания"},"stems":{"linqi":"nuse","shangji":"nūsē","lunhui":"nūsē","hundun":"n∝s"},"logos":"NUSE({x})"},{"id":"city","pos":"n","root":"veka","nat":{"zh":"城市","en":"city","ja":"都市","ko":"도시","fr":"ville","de":"Stadt","es":"ciudad","ru":"город"},"stems":{"linqi":"vekȧ","shangji":"vēkō","lunhui":"vēkā","hundun":"v∅k"},"logos":"VEKA({x})"},{"id":"country","pos":"n","root":"kuse","nat":{"zh":"国家","en":"country","ja":"国","ko":"나라","fr":"pays","de":"Land","es":"país","ru":"страна"},"stems":{"linqi":"kuse","shangji":"kūsē","lunhui":"kūsē","hundun":"k∝s"},"logos":"KUSE({x})"},{"id":"road","pos":"n","root":"vemo","nat":{"zh":"道路","en":"road","ja":"道","ko":"길","fr":"route","de":"Straße","es":"carretera","ru":"дорога"},"stems":{"linqi":"vemo","shangji":"vēmō","lunhui":"vēmō","hundun":"v∅m"},"logos":"VEMO({x})"},{"id":"car","pos":"n","root":"fame","nat":{"zh":"汽车","en":"car","ja":"車","ko":"자동차","fr":"voiture","de":"Auto","es":"coche","ru":"автомобиль"},"stems":{"linqi":"fȧme","shangji":"fōmē","lunhui":"fāmē","hundun":"f∅m"},"logos":"FAME({x})"},{"id":"train","pos":"n","root":"mahe","nat":{"zh":"火车","en":"train","ja":"列車","ko":"기차","fr":"train","de":"Zug","es":"tren","ru":"поезд"},"stems":{"linqi":"mȧhe","shangji":"mōhē","lunhui":"māhē","hundun":"m∅h"},"logos":"MAHE({x})"},{"id":"plane","pos":"n","root":"vipu","nat":{"zh":"飞机","en":"plane","ja":"飛行機","ko":"비행기","fr":"avion","de":"Flugzeug","es":"avión","ru":"самолёт"},"stems":{"linqi":"vípu","shangji":"vīpū","lunhui":"vīpū","hundun":"v∝p"},"logos":"VIPU({x})"},{"id":"ship","pos":"n","root":"ravu","nat":{"zh":"船","en":"ship","ja":"船","ko":"배","fr":"navire","de":"Schiff","es":"barco","ru":"корабль"},"stems":{"linqi":"rȧvu","shangji":"rōvū","lunhui":"rāvū","hundun":"r∅v"},"logos":"RAVU({x})"},{"id":"phone","pos":"n","root":"hupu","nat":{"zh":"电话","en":"phone","ja":"電話","ko":"전화","fr":"téléphone","de":"Telefon","es":"teléfono","ru":"телефон"},"stems":{"linqi":"hupu","shangji":"hūpū","lunhui":"hūpū","hundun":"h∝p"},"logos":"HUPU({x})"},{"id":"computer","pos":"n","root":"lafu","nat":{"zh":"电脑","en":"computer","ja":"コンピューター","ko":"컴퓨터","fr":"ordinateur","de":"Computer","es":"computadora","ru":"компьютер"},"stems":{"linqi":"lȧfu","shangji":"lōfū","lunhui":"lāfū","hundun":"l∅f"},"logos":"LAFU({x})"},{"id":"network","pos":"n","root":"gefid","nat":{"zh":"网络","en":"network","ja":"ネットワーク","ko":"네트워크","fr":"réseau","de":"Netzwerk","es":"red","ru":"сеть"},"stems":{"linqi":"gefíd","shangji":"gēfīd","lunhui":"gēfīd","hundun":"g∅f∝d"},"logos":"GEFID({x})"},{"id":"data","pos":"n","root":"supab","nat":{"zh":"数据","en":"data","ja":"データ","ko":"데이터","fr":"données","de":"Daten","es":"datos","ru":"данные"},"stems":{"linqi":"supȧb","shangji":"sūpōb","lunhui":"sūpāb","hundun":"s∝p∝b"},"logos":"SUPAB({x})","mass":true},{"id":"machine","pos":"n","root":"dido","nat":{"zh":"机器","en":"machine","ja":"機械","ko":"기계","fr":"machine","de":"Maschine","es":"máquina","ru":"машина"},"stems":{"linqi":"dído","shangji":"dīdō","lunhui":"dīdō","hundun":"d∝d"},"logos":"DIDO({x})"},{"id":"tool","pos":"n","root":"lipi","nat":{"zh":"工具","en":"tool","ja":"道具","ko":"도구","fr":"outil","de":"Werkzeug","es":"herramienta","ru":"инструмент"},"stems":{"linqi":"lípi","shangji":"līpī","lunhui":"līpī","hundun":"l∝p"},"logos":"LIPI({x})"},{"id":"key","pos":"n","root":"tigi","nat":{"zh":"钥匙","en":"key","ja":"鍵","ko":"열쇠","fr":"clé","de":"Schlüssel","es":"llave","ru":"ключ"},"stems":{"linqi":"tígi","shangji":"tīgī","lunhui":"tīgī","hundun":"t∝g"},"logos":"TIGI({x})"},{"id":"door","pos":"n","root":"feru","nat":{"zh":"门","en":"door","ja":"ドア","ko":"문","fr":"porte","de":"Tür","es":"puerta","ru":"дверь"},"stems":{"linqi":"feru","shangji":"fērū","lunhui":"fērū","hundun":"f∅r"},"logos":"FERU({x})"},{"id":"window","pos":"n","root":"zohe","nat":{"zh":"窗户","en":"window","ja":"窓","ko":"창문","fr":"fenêtre","de":"Fenster","es":"ventana","ru":"окно"},"stems":{"linqi":"zohe","shangji":"zōhē","lunhui":"zōhē","hundun":"z∝h"},"logos":"ZOHE({x})"},{"id":"room","pos":"n","root":"dapi","nat":{"zh":"房间","en":"room","ja":"部屋","ko":"방","fr":"chambre","de":"Zimmer","es":"habitación","ru":"комната"},"stems":{"linqi":"dȧpí","shangji":"dōpī","lunhui":"dāpī","hundun":"d∅p"},"logos":"DAPI({x})"},{"id":"garden","pos":"n","root":"nade","nat":{"zh":"花园","en":"garden","ja":"庭","ko":"정원","fr":"jardin","de":"Garten","es":"jardín","ru":"сад"},"stems":{"linqi":"nȧde","shangji":"nōdē","lunhui":"nādē","hundun":"n∅d"},"logos":"NADE({x})"},{"id":"bridge","pos":"n","root":"gihu","nat":{"zh":"桥","en":"bridge","ja":"橋","ko":"다리","fr":"pont","de":"Brücke","es":"puente","ru":"мост"},"stems":{"linqi":"gíhu","shangji":"gīhū","lunhui":"gīhū","hundun":"g∝h"},"logos":"GIHU({x})"},{"id":"wall","pos":"n","root":"bidu","nat":{"zh":"墙","en":"wall","ja":"壁","ko":"벽","fr":"mur","de":"Wand","es":"pared","ru":"стена"},"stems":{"linqi":"bídu","shangji":"bīdū","lunhui":"bīdū","hundun":"b∝d"},"logos":"BIDU({x})"},{"id":"enemy","pos":"n","root":"nages","nat":{"zh":"敌人","en":"enemy","ja":"敵","ko":"적","fr":"ennemi","de":"Feind","es":"enemigo","ru":"враг"},"stems":{"linqi":"nȧges","shangji":"nōgēs","lunhui":"nāgēs","hundun":"n∅g∝s"},"logos":"NAGES({x})"},{"id":"guest","pos":"n","root":"fodud","nat":{"zh":"客人","en":"guest","ja":"客","ko":"손님","fr":"invité","de":"Gast","es":"huésped","ru":"гость"},"stems":{"linqi":"fodud","shangji":"fōdūd","lunhui":"fōdūd","hundun":"f∝d∝d"},"logos":"FODUD({x})"},{"id":"team","pos":"n","root":"tadu","nat":{"zh":"团队","en":"team","ja":"チーム","ko":"팀","fr":"équipe","de":"Team","es":"equipo","ru":"команда"},"stems":{"linqi":"tȧdu","shangji":"tōdū","lunhui":"tādū","hundun":"t∅d"},"logos":"TADU({x})"},{"id":"leader","pos":"n","root":"lepu","nat":{"zh":"领袖","en":"leader","ja":"指導者","ko":"지도자","fr":"chef","de":"Führer","es":"líder","ru":"лидер"},"stems":{"linqi":"lepu","shangji":"lēpū","lunhui":"lēpū","hundun":"l∅p"},"logos":"LEPU({x})"},{"id":"god","pos":"n","root":"rikuk","nat":{"zh":"神","en":"god","ja":"神","ko":"신","fr":"dieu","de":"Gott","es":"dios","ru":"бог"},"stems":{"linqi":"ríkuk","shangji":"rīkūk","lunhui":"rīkūk","hundun":"r∝k∝k"},"logos":"RIKUK({x})"},{"id":"spirit","pos":"n","root":"dumof","nat":{"zh":"灵气","en":"spirit","ja":"精霊","ko":"정령","fr":"esprit","de":"Geist","es":"espíritu","ru":"дух"},"stems":{"linqi":"dumof","shangji":"dūmōf","lunhui":"dūmōf","hundun":"d∝m∝f"},"logos":"DUMOF({x})"},{"id":"start","pos":"v","root":"buze","nat":{"zh":"开始","en":"start","ja":"始める","ko":"시작하다","fr":"commencer","de":"beginnen","es":"empezar","ru":"начинать"},"stems":{"linqi":"buze","shangji":"būzē","lunhui":"būzē","hundun":"b∝z"},"logos":"BUZE({x},{y})","opp":"stop","trans":true},{"id":"stop","pos":"v","root":"rosu","nat":{"zh":"停止","en":"stop","ja":"止まる","ko":"멈추다","fr":"arrêter","de":"stoppen","es":"detenerse","ru":"останавливаться"},"stems":{"linqi":"rosu","shangji":"rōsū","lunhui":"rōsū","hundun":"r∝s"},"logos":"ROSU({x})","opp":"start"},{"id":"finish","pos":"v","root":"tebit","nat":{"zh":"完成","en":"finish","ja":"終える","ko":"끝내다","fr":"finir","de":"beenden","es":"terminar","ru":"заканчивать"},"stems":{"linqi":"tebít","shangji":"tēbīt","lunhui":"tēbīt","hundun":"t∅b∝t"},"logos":"TEBIT({x},{y})","trans":true},{"id":"continue","pos":"v","root":"buko","nat":{"zh":"继续","en":"continue","ja":"続ける","ko":"계속하다","fr":"continuer","de":"fortsetzen","es":"continuar","ru":"продолжать"},"stems":{"linqi":"buko","shangji":"būkō","lunhui":"būkō","hundun":"b∝k"},"logos":"BUKO({x},{y})","trans":true},{"id":"try","pos":"v","root":"libo","nat":{"zh":"尝试","en":"try","ja":"試す","ko":"시도하다","fr":"essayer","de":"versuchen","es":"intentar","ru":"пытаться"},"stems":{"linqi":"líbo","shangji":"lībō","lunhui":"lībō","hundun":"l∝b"},"logos":"LIBO({x},{y})","trans":true},{"id":"choose","pos":"v","root":"guzu","nat":{"zh":"选择","en":"choose","ja":"選ぶ","ko":"고르다","fr":"choisir","de":"wählen","es":"elegir","ru":"выбирать"},"stems":{"linqi":"guzu","shangji":"gūzū","lunhui":"gūzū","hundun":"g∝z"},"logos":"GUZU({x},{y})","trans":true},{"id":"decide","pos":"v","root":"razo","nat":{"zh":"决定","en":"decide","ja":"決める","ko":"결정하다","fr":"décider","de":"entscheiden","es":"decidir","ru":"решать"},"stems":{"linqi":"rȧzo","shangji":"rōzō","lunhui":"rāzō","hundun":"r∅z"},"logos":"RAZO({x},{y})","trans":true},{"id":"ask","pos":"v","root":"gipu","nat":{"zh":"询问","en":"ask","ja":"尋ねる","ko":"묻다","fr":"demander","de":"fragen","es":"preguntar","ru":"спрашивать"},"stems":{"linqi":"gípu","shangji":"gīpū","lunhui":"gīpū","hundun":"g∝p"},"logos":"GIPU({x},{y})","trans":true},{"id":"send","pos":"v","root":"tufu","nat":{"zh":"发送","en":"send","ja":"送る","ko":"보내다","fr":"envoyer","de":"senden","es":"enviar","ru":"отправлять"},"stems":{"linqi":"tufu","shangji":"tūfū","lunhui":"tūfū","hundun":"t∝f"},"logos":"TUFU({x},{y})","trans":true},{"id":"bring","pos":"v","root":"fuso","nat":{"zh":"带来","en":"bring","ja":"持ってくる","ko":"가져오다","fr":"apporter","de":"bringen","es":"traer","ru":"приносить"},"stems":{"linqi":"fuso","shangji":"fūsō","lunhui":"fūsō","hundun":"f∝s"},"logos":"FUSO({x},{y})","trans":true},{"id":"carry","pos":"v","root":"mide","nat":{"zh":"携带","en":"carry","ja":"運ぶ","ko":"나르다","fr":"porter","de":"tragen","es":"llevar","ru":"нести"},"stems":{"linqi":"míde","shangji":"mīdē","lunhui":"mīdē","hundun":"m∝d"},"logos":"MIDE({x},{y})","trans":true},{"id":"build","pos":"v","root":"kokog","nat":{"zh":"建造","en":"build","ja":"建てる","ko":"짓다","fr":"construire","de":"bauen","es":"construir","ru":"строить"},"stems":{"linqi":"kokog","shangji":"kōkōg","lunhui":"kōkōg","hundun":"k∝k∝g"},"logos":"KOKOG({x},{y})","trans":true},{"id":"break","pos":"v","root":"mukis","nat":{"zh":"打破","en":"break","ja":"壊す","ko":"부수다","fr":"casser","de":"brechen","es":"romper","ru":"ломать"},"stems":{"linqi":"mukís","shangji":"mūkīs","lunhui":"mūkīs","hundun":"m∝k∝s"},"logos":"MUKIS({x},{y})","trans":true},{"id":"fix","pos":"v","root":"dize","nat":{"zh":"修理","en":"fix","ja":"直す","ko":"고치다","fr":"réparer","de":"reparieren","es":"arreglar","ru":"чинить"},"stems":{"linqi":"díze","shangji":"dīzē","lunhui":"dīzē","hundun":"d∝z"},"logos":"DIZE({x},{y})","trans":true},{"id":"cut","pos":"v","root":"baba","nat":{"zh":"切","en":"cut","ja":"切る","ko":"자르다","fr":"couper","de":"schneiden","es":"cortar","ru":"резать"},"stems":{"linqi":"bȧba","shangji":"bōbō","lunhui":"bābā","hundun":"b∅b"},"logos":"BABA({x},{y})","trans":true},{"id":"draw","pos":"v","root":"duga","nat":{"zh":"绘画","en":"draw","ja":"描く","ko":"그리다","fr":"dessiner","de":"zeichnen","es":"dibujar","ru":"рисовать"},"stems":{"linqi":"dugȧ","shangji":"dūgō","lunhui":"dūgā","hundun":"d∝g"},"logos":"DUGA({x},{y})","trans":true},{"id":"sing","pos":"v","root":"tagid","nat":{"zh":"唱歌","en":"sing","ja":"歌う","ko":"노래하다","fr":"chanter","de":"singen","es":"cantar","ru":"петь"},"stems":{"linqi":"tȧgíd","shangji":"tōgīd","lunhui":"tāgīd","hundun":"t∅g∝d"},"logos":"TAGID({x},{y})","trans":true},{"id":"dance","pos":"v","root":"hagu","nat":{"zh":"跳舞","en":"dance","ja":"踊る","ko":"춤추다","fr":"danser","de":"tanzen","es":"bailar","ru":"танцевать"},"stems":{"linqi":"hȧgu","shangji":"hōgū","lunhui":"hāgū","hundun":"h∅g"},"logos":"HAGU({x})","ongoing":true},{"id":"jump","pos":"v","root":"gabaf","nat":{"zh":"跳","en":"jump","ja":"跳ぶ","ko":"뛰다","fr":"sauter","de":"springen","es":"saltar","ru":"прыгать"},"stems":{"linqi":"gȧbaf","shangji":"gōbōf","lunhui":"gābāf","hundun":"g∅b∝f"},"logos":"GABAF({x})"},{"id":"laugh","pos":"v","root":"sesa","nat":{"zh":"笑","en":"laugh","ja":"笑う","ko":"웃다","fr":"rire","de":"lachen","es":"reír","ru":"смеяться"},"stems":{"linqi":"sesȧ","shangji":"sēsō","lunhui":"sēsā","hundun":"s∅s"},"logos":"SESA({x})","ongoing":true},{"id":"cry","pos":"v","root":"zapo","nat":{"zh":"哭","en":"cry","ja":"泣く","ko":"울다","fr":"pleurer","de":"weinen","es":"llorar","ru":"плакать"},"stems":{"linqi":"zȧpo","shangji":"zōpō","lunhui":"zāpō","hundun":"z∅p"},"logos":"ZAPO({x})","ongoing":true},{"id":"smile","pos":"v","root":"nuvo","nat":{"zh":"微笑","en":"smile","ja":"微笑む","ko":"미소짓다","fr":"sourire","de":"lächeln","es":"sonreír","ru":"улыбаться"},"stems":{"linqi":"nuvo","shangji":"nūvō","lunhui":"nūvō","hundun":"n∝v"},"logos":"NUVO({x})","ongoing":true},{"id":"listen","pos":"v","root":"nudu","nat":{"zh":"听","en":"listen","ja":"聞く","ko":"듣다","fr":"écouter","de":"zuhören","es":"escuchar","ru":"слушать"},"stems":{"linqi":"nudu","shangji":"nūdū","lunhui":"nūdū","hundun":"n∝d"},"logos":"NUDU({x},{y})","trans":true,"enprep":"to"},{"id":"touch","pos":"v","root":"vavo","nat":{"zh":"触摸","en":"touch","ja":"触れる","ko":"만지다","fr":"toucher","de":"berühren","es":"tocar","ru":"трогать"},"stems":{"linqi":"vȧvo","shangji":"vōvō","lunhui":"vāvō","hundun":"v∅v"},"logos":"VAVO({x},{y})","trans":true},{"id":"hold","pos":"v","root":"hezo","nat":{"zh":"握住","en":"hold","ja":"握る","ko":"잡다","fr":"tenir","de":"halten","es":"sostener","ru":"держать"},"stems":{"linqi":"hezo","shangji":"hēzō","lunhui":"hēzō","hundun":"h∅z"},"logos":"HEZO({x},{y})","trans":true},{"id":"throw","pos":"v","root":"zusi","nat":{"zh":"投掷","en":"throw","ja":"投げる","ko":"던지다","fr":"lancer","de":"werfen","es":"lanzar","ru":"бросать"},"stems":{"linqi":"zusí","shangji":"zūsī","lunhui":"zūsī","hundun":"z∝s"},"logos":"ZUSI({x},{y})","trans":true},{"id":"catch","pos":"v","root":"bako","nat":{"zh":"接住","en":"catch","ja":"受け止める","ko":"받다","fr":"attraper","de":"fangen","es":"atrapar","ru":"ловить"},"stems":{"linqi":"bȧko","shangji":"bōkō","lunhui":"bākō","hundun":"b∅k"},"logos":"BAKO({x},{y})","trans":true},{"id":"push","pos":"v","root":"zazu","nat":{"zh":"推","en":"push","ja":"押す","ko":"밀다","fr":"pousser","de":"schieben","es":"empujar","ru":"толкать"},"stems":{"linqi":"zȧzu","shangji":"zōzū","lunhui":"zāzū","hundun":"z∅z"},"logos":"ZAZU({x},{y})","trans":true},{"id":"pull","pos":"v","root":"vasaf","nat":{"zh":"拉","en":"pull","ja":"引く","ko":"당기다","fr":"tirer","de":"ziehen","es":"tirar","ru":"тянуть"},"stems":{"linqi":"vȧsaf","shangji":"vōsōf","lunhui":"vāsāf","hundun":"v∅s∝f"},"logos":"VASAF({x},{y})","trans":true},{"id":"climb","pos":"v","root":"kozu","nat":{"zh":"攀爬","en":"climb","ja":"登る","ko":"오르다","fr":"grimper","de":"klettern","es":"escalar","ru":"взбираться"},"stems":{"linqi":"kozu","shangji":"kōzū","lunhui":"kōzū","hundun":"k∝z"},"logos":"KOZU({x},{y})","trans":true},{"id":"swim","pos":"v","root":"kobor","nat":{"zh":"游泳","en":"swim","ja":"泳ぐ","ko":"수영하다","fr":"nager","de":"schwimmen","es":"nadar","ru":"плавать"},"stems":{"linqi":"kobor","shangji":"kōbōr","lunhui":"kōbōr","hundun":"k∝b∝r"},"logos":"KOBOR({x})"},{"id":"wash","pos":"v","root":"vaha","nat":{"zh":"洗","en":"wash","ja":"洗う","ko":"씻다","fr":"laver","de":"waschen","es":"lavar","ru":"мыть"},"stems":{"linqi":"vȧha","shangji":"vōhō","lunhui":"vāhā","hundun":"v∅h"},"logos":"VAHA({x},{y})","trans":true},{"id":"cook","pos":"v","root":"turi","nat":{"zh":"烹饪","en":"cook","ja":"料理する","ko":"요리하다","fr":"cuisiner","de":"kochen","es":"cocinar","ru":"готовить"},"stems":{"linqi":"turí","shangji":"tūrī","lunhui":"tūrī","hundun":"t∝r"},"logos":"TURI({x},{y})","trans":true},{"id":"buy","pos":"v","root":"gidi","nat":{"zh":"买","en":"buy","ja":"買う","ko":"사다","fr":"acheter","de":"kaufen","es":"comprar","ru":"покупать"},"stems":{"linqi":"gídi","shangji":"gīdī","lunhui":"gīdī","hundun":"g∝d"},"logos":"GIDI({x},{y})","opp":"sell","trans":true},{"id":"sell","pos":"v","root":"bazo","nat":{"zh":"卖","en":"sell","ja":"売る","ko":"팔다","fr":"vendre","de":"verkaufen","es":"vender","ru":"продавать"},"stems":{"linqi":"bȧzo","shangji":"bōzō","lunhui":"bāzō","hundun":"b∅z"},"logos":"BAZO({x},{y})","opp":"buy","trans":true},{"id":"pay","pos":"v","root":"neha","nat":{"zh":"支付","en":"pay","ja":"払う","ko":"지불하다","fr":"payer","de":"bezahlen","es":"pagar","ru":"платить"},"stems":{"linqi":"nehȧ","shangji":"nēhō","lunhui":"nēhā","hundun":"n∅h"},"logos":"NEHA({x},{y})","trans":true},{"id":"teach","pos":"v","root":"lumak","nat":{"zh":"教","en":"teach","ja":"教える","ko":"가르치다","fr":"enseigner","de":"unterrichten","es":"enseñar","ru":"учить"},"stems":{"linqi":"lumȧk","shangji":"lūmōk","lunhui":"lūmāk","hundun":"l∝m∝k"},"logos":"LUMAK({x},{y})","trans":true},{"id":"meet","pos":"v","root":"kope","nat":{"zh":"遇见","en":"meet","ja":"会う","ko":"만나다","fr":"rencontrer","de":"treffen","es":"encontrar","ru":"встречать"},"stems":{"linqi":"kope","shangji":"kōpē","lunhui":"kōpē","hundun":"k∝p"},"logos":"KOPE({x},{y})","trans":true},{"id":"leave","pos":"v","root":"boduv","nat":{"zh":"离开","en":"leave","ja":"去る","ko":"떠나다","fr":"partir","de":"verlassen","es":"irse","ru":"уходить"},"stems":{"linqi":"boduv","shangji":"bōdūv","lunhui":"bōdūv","hundun":"b∝d∝v"},"logos":"BODUV({x})","opp":"arrive"},{"id":"arrive","pos":"v","root":"keta","nat":{"zh":"到达","en":"arrive","ja":"着く","ko":"도착하다","fr":"arriver","de":"ankommen","es":"llegar","ru":"прибывать"},"stems":{"linqi":"ketȧ","shangji":"kētō","lunhui":"kētā","hundun":"k∅t"},"logos":"KETA({x})","opp":"leave"},{"id":"follow","pos":"v","root":"gobib","nat":{"zh":"跟随","en":"follow","ja":"ついて行く","ko":"따르다","fr":"suivre","de":"folgen","es":"seguir","ru":"следовать"},"stems":{"linqi":"gobíb","shangji":"gōbīb","lunhui":"gōbīb","hundun":"g∝b∝b"},"logos":"GOBIB({x},{y})","trans":true},{"id":"lead","pos":"v","root":"home","nat":{"zh":"带领","en":"lead","ja":"導く","ko":"이끌다","fr":"mener","de":"führen","es":"liderar","ru":"вести"},"stems":{"linqi":"home","shangji":"hōmē","lunhui":"hōmē","hundun":"h∝m"},"logos":"HOME({x},{y})","trans":true},{"id":"protect","pos":"v","root":"fovav","nat":{"zh":"保护","en":"protect","ja":"守る","ko":"보호하다","fr":"protéger","de":"schützen","es":"proteger","ru":"защищать"},"stems":{"linqi":"fovȧv","shangji":"fōvōv","lunhui":"fōvāv","hundun":"f∝v∝v"},"logos":"FOVAV({x},{y})","trans":true},{"id":"heal","pos":"v","root":"nifu","nat":{"zh":"治愈","en":"heal","ja":"癒す","ko":"치유하다","fr":"guérir","de":"heilen","es":"curar","ru":"лечить"},"stems":{"linqi":"nífu","shangji":"nīfū","lunhui":"nīfū","hundun":"n∝f"},"logos":"NIFU({x},{y})","trans":true},{"id":"hurt","pos":"v","root":"gora","nat":{"zh":"伤害","en":"hurt","ja":"傷つける","ko":"다치게하다","fr":"blesser","de":"verletzen","es":"herir","ru":"ранить"},"stems":{"linqi":"gorȧ","shangji":"gōrō","lunhui":"gōrā","hundun":"g∝r"},"logos":"GORA({x},{y})","trans":true},{"id":"win","pos":"v","root":"sabi","nat":{"zh":"获胜","en":"win","ja":"勝つ","ko":"이기다","fr":"gagner","de":"gewinnen","es":"ganar","ru":"побеждать"},"stems":{"linqi":"sȧbí","shangji":"sōbī","lunhui":"sābī","hundun":"s∅b"},"logos":"SABI({x})","opp":"lose"},{"id":"lose","pos":"v","root":"gubi","nat":{"zh":"失去","en":"lose","ja":"失う","ko":"잃다","fr":"perdre","de":"verlieren","es":"perder","ru":"терять"},"stems":{"linqi":"gubí","shangji":"gūbī","lunhui":"gūbī","hundun":"g∝b"},"logos":"GUBI({x},{y})","opp":"win","trans":true},{"id":"share","pos":"v","root":"guzov","nat":{"zh":"分享","en":"share","ja":"分ける","ko":"나누다","fr":"partager","de":"teilen","es":"compartir","ru":"делить"},"stems":{"linqi":"guzov","shangji":"gūzōv","lunhui":"gūzōv","hundun":"g∝z∝v"},"logos":"GUZOV({x},{y})","trans":true},{"id":"show","pos":"v","root":"vafi","nat":{"zh":"展示","en":"show","ja":"見せる","ko":"보여주다","fr":"montrer","de":"zeigen","es":"mostrar","ru":"показывать"},"stems":{"linqi":"vȧfí","shangji":"vōfī","lunhui":"vāfī","hundun":"v∅f"},"logos":"VAFI({x},{y})","trans":true},{"id":"hide","pos":"v","root":"huga","nat":{"zh":"隐藏","en":"hide","ja":"隠す","ko":"숨기다","fr":"cacher","de":"verstecken","es":"esconder","ru":"прятать"},"stems":{"linqi":"hugȧ","shangji":"hūgō","lunhui":"hūgā","hundun":"h∝g"},"logos":"HUGA({x},{y})","trans":true},{"id":"count","pos":"v","root":"mibab","nat":{"zh":"计数","en":"count","ja":"数える","ko":"세다","fr":"compter","de":"zählen","es":"contar","ru":"считать"},"stems":{"linqi":"míbȧb","shangji":"mībōb","lunhui":"mībāb","hundun":"m∝b∝b"},"logos":"MIBAB({x},{y})","trans":true},{"id":"solve","pos":"v","root":"bolep","nat":{"zh":"解决","en":"solve","ja":"解く","ko":"풀다","fr":"résoudre","de":"lösen","es":"resolver","ru":"разгадывать"},"stems":{"linqi":"bolep","shangji":"bōlēp","lunhui":"bōlēp","hundun":"b∝l∝p"},"logos":"BOLEP({x},{y})","trans":true},{"id":"check","pos":"v","root":"ninok","nat":{"zh":"检查","en":"check","ja":"確認する","ko":"확인하다","fr":"vérifier","de":"prüfen","es":"revisar","ru":"проверять"},"stems":{"linqi":"nínok","shangji":"nīnōk","lunhui":"nīnōk","hundun":"n∝n∝k"},"logos":"NINOK({x},{y})","trans":true},{"id":"hot","pos":"a","root":"luri","nat":{"zh":"热","en":"hot","ja":"暑い","ko":"뜨거운","fr":"chaud","de":"heiß","es":"caliente","ru":"горячий"},"stems":{"linqi":"lurí","shangji":"lūrī","lunhui":"lūrī","hundun":"l∝r"},"logos":"LURI({x})","opp":"cold"},{"id":"dry","pos":"a","root":"mokif","nat":{"zh":"干","en":"dry","ja":"乾いた","ko":"마른","fr":"sec","de":"trocken","es":"seco","ru":"сухой"},"stems":{"linqi":"mokíf","shangji":"mōkīf","lunhui":"mōkīf","hundun":"m∝k∝f"},"logos":"MOKIF({x})","opp":"wet"},{"id":"wet","pos":"a","root":"nono","nat":{"zh":"湿","en":"wet","ja":"濡れた","ko":"젖은","fr":"mouillé","de":"nass","es":"mojado","ru":"мокрый"},"stems":{"linqi":"nono","shangji":"nōnō","lunhui":"nōnō","hundun":"n∝n"},"logos":"NONO({x})","opp":"dry"},{"id":"hard","pos":"a","root":"geron","nat":{"zh":"硬","en":"hard","ja":"硬い","ko":"단단한","fr":"dur","de":"hart","es":"duro","ru":"твёрдый"},"stems":{"linqi":"geron","shangji":"gērōn","lunhui":"gērōn","hundun":"g∅r∝n"},"logos":"GERON({x})","opp":"soft"},{"id":"soft","pos":"a","root":"sini","nat":{"zh":"软","en":"soft","ja":"柔らかい","ko":"부드러운","fr":"doux","de":"weich","es":"suave","ru":"мягкий"},"stems":{"linqi":"síni","shangji":"sīnī","lunhui":"sīnī","hundun":"s∝n"},"logos":"SINI({x})","opp":"hard"},{"id":"heavy","pos":"a","root":"subep","nat":{"zh":"重","en":"heavy","ja":"重い","ko":"무거운","fr":"lourd","de":"schwer","es":"pesado","ru":"тяжёлый"},"stems":{"linqi":"subep","shangji":"sūbēp","lunhui":"sūbēp","hundun":"s∝b∝p"},"logos":"SUBEP({x})"},{"id":"wide","pos":"a","root":"dezi","nat":{"zh":"宽","en":"wide","ja":"広い","ko":"넓은","fr":"large","de":"breit","es":"ancho","ru":"широкий"},"stems":{"linqi":"dezí","shangji":"dēzī","lunhui":"dēzī","hundun":"d∅z"},"logos":"DEZI({x})","opp":"narrow"},{"id":"narrow","pos":"a","root":"sehe","nat":{"zh":"窄","en":"narrow","ja":"狭い","ko":"좁은","fr":"étroit","de":"eng","es":"estrecho","ru":"узкий"},"stems":{"linqi":"sehe","shangji":"sēhē","lunhui":"sēhē","hundun":"s∅h"},"logos":"SEHE({x})","opp":"wide"},{"id":"high","pos":"a","root":"pohe","nat":{"zh":"高","en":"high","ja":"高い","ko":"높은","fr":"haut","de":"hoch","es":"alto","ru":"высокий"},"stems":{"linqi":"pohe","shangji":"pōhē","lunhui":"pōhē","hundun":"p∝h"},"logos":"POHE({x})","opp":"low"},{"id":"low","pos":"a","root":"pali","nat":{"zh":"低","en":"low","ja":"低い","ko":"낮은","fr":"bas","de":"niedrig","es":"bajo","ru":"низкий"},"stems":{"linqi":"pȧlí","shangji":"pōlī","lunhui":"pālī","hundun":"p∅l"},"logos":"PALI({x})","opp":"high"},{"id":"long","pos":"a","root":"hohim","nat":{"zh":"长","en":"long","ja":"長い","ko":"긴","fr":"long","de":"lang","es":"largo","ru":"длинный"},"stems":{"linqi":"hohím","shangji":"hōhīm","lunhui":"hōhīm","hundun":"h∝h∝m"},"logos":"HOHIM({x})","opp":"short"},{"id":"short","pos":"a","root":"suko","nat":{"zh":"短","en":"short","ja":"短い","ko":"짧은","fr":"court","de":"kurz","es":"corto","ru":"короткий"},"stems":{"linqi":"suko","shangji":"sūkō","lunhui":"sūkō","hundun":"s∝k"},"logos":"SUKO({x})","opp":"long"},{"id":"near","pos":"a","root":"gamo","nat":{"zh":"近","en":"near","ja":"近い","ko":"가까운","fr":"proche","de":"nah","es":"cercano","ru":"близкий"},"stems":{"linqi":"gȧmo","shangji":"gōmō","lunhui":"gāmō","hundun":"g∅m"},"logos":"GAMO({x})","opp":"far"},{"id":"far","pos":"a","root":"dede","nat":{"zh":"远","en":"far","ja":"遠い","ko":"먼","fr":"lointain","de":"weit","es":"lejano","ru":"далёкий"},"stems":{"linqi":"dede","shangji":"dēdē","lunhui":"dēdē","hundun":"d∅d"},"logos":"DEDE({x})","opp":"near"},{"id":"correct","pos":"a","root":"rahu","nat":{"zh":"正确","en":"correct","ja":"正しい","ko":"올바른","fr":"correct","de":"richtig","es":"correcto","ru":"правильный"},"stems":{"linqi":"rȧhu","shangji":"rōhū","lunhui":"rāhū","hundun":"r∅h"},"logos":"RAHU({x})","opp":"wrong"},{"id":"wrong","pos":"a","root":"tuzuv","nat":{"zh":"错误","en":"wrong","ja":"間違った","ko":"틀린","fr":"erroné","de":"irrig","es":"equivocado","ru":"неверный"},"stems":{"linqi":"tuzuv","shangji":"tūzūv","lunhui":"tūzūv","hundun":"t∝z∝v"},"logos":"TUZUV({x})","opp":"correct"},{"id":"easy","pos":"a","root":"muruh","nat":{"zh":"容易","en":"easy","ja":"簡単な","ko":"쉬운","fr":"facile","de":"einfach","es":"fácil","ru":"лёгкий"},"stems":{"linqi":"muruh","shangji":"mūrūh","lunhui":"mūrūh","hundun":"m∝r∝h"},"logos":"MURUH({x})","opp":"difficult"},{"id":"difficult","pos":"a","root":"foge","nat":{"zh":"困难","en":"difficult","ja":"難しい","ko":"어려운","fr":"difficile","de":"schwierig","es":"difícil","ru":"трудный"},"stems":{"linqi":"foge","shangji":"fōgē","lunhui":"fōgē","hundun":"f∝g"},"logos":"FOGE({x})","opp":"easy"},{"id":"important","pos":"a","root":"mufu","nat":{"zh":"重要","en":"important","ja":"重要な","ko":"중요한","fr":"important","de":"wichtig","es":"importante","ru":"важный"},"stems":{"linqi":"mufu","shangji":"mūfū","lunhui":"mūfū","hundun":"m∝f"},"logos":"MUFU({x})"},{"id":"simple","pos":"a","root":"ligov","nat":{"zh":"简单","en":"simple","ja":"単純な","ko":"단순한","fr":"simple","de":"schlicht","es":"sencillo","ru":"простой"},"stems":{"linqi":"lígov","shangji":"līgōv","lunhui":"līgōv","hundun":"l∝g∝v"},"logos":"LIGOV({x})","opp":"complex"},{"id":"complex","pos":"a","root":"rilu","nat":{"zh":"复杂","en":"complex","ja":"複雑な","ko":"복잡한","fr":"complexe","de":"komplex","es":"complejo","ru":"сложный"},"stems":{"linqi":"rílu","shangji":"rīlū","lunhui":"rīlū","hundun":"r∝l"},"logos":"RILU({x})","opp":"simple"},{"id":"safe","pos":"a","root":"mihi","nat":{"zh":"安全","en":"safe","ja":"安全な","ko":"안전한","fr":"sûr","de":"sicher","es":"seguro","ru":"безопасный"},"stems":{"linqi":"míhi","shangji":"mīhī","lunhui":"mīhī","hundun":"m∝h"},"logos":"MIHI({x})","opp":"dangerous"},{"id":"dangerous","pos":"a","root":"hadi","nat":{"zh":"危险","en":"dangerous","ja":"危険な","ko":"위험한","fr":"dangereux","de":"gefährlich","es":"peligroso","ru":"опасный"},"stems":{"linqi":"hȧdí","shangji":"hōdī","lunhui":"hādī","hundun":"h∅d"},"logos":"HADI({x})","opp":"safe"},{"id":"dirty","pos":"a","root":"rehat","nat":{"zh":"脏","en":"dirty","ja":"汚れた","ko":"더러운","fr":"sale","de":"schmutzig","es":"sucio","ru":"грязный"},"stems":{"linqi":"rehȧt","shangji":"rēhōt","lunhui":"rēhāt","hundun":"r∅h∝t"},"logos":"REHAT({x})","opp":"pure"},{"id":"pure","pos":"a","root":"meme","nat":{"zh":"纯净","en":"pure","ja":"純粋な","ko":"순수한","fr":"pur","de":"rein","es":"puro","ru":"чистый"},"stems":{"linqi":"meme","shangji":"mēmē","lunhui":"mēmē","hundun":"m∅m"},"logos":"MEME({x})","opp":"dirty"},{"id":"rich","pos":"a","root":"vigo","nat":{"zh":"富有","en":"rich","ja":"豊かな","ko":"부유한","fr":"riche","de":"reich","es":"rico","ru":"богатый"},"stems":{"linqi":"vígo","shangji":"vīgō","lunhui":"vīgō","hundun":"v∝g"},"logos":"VIGO({x})","opp":"poor"},{"id":"poor","pos":"a","root":"favev","nat":{"zh":"贫穷","en":"poor","ja":"貧しい","ko":"가난한","fr":"pauvre","de":"arm","es":"pobre","ru":"бедный"},"stems":{"linqi":"fȧvev","shangji":"fōvēv","lunhui":"fāvēv","hundun":"f∅v∝v"},"logos":"FAVEV({x})","opp":"rich"},{"id":"brave","pos":"a","root":"giti","nat":{"zh":"勇敢","en":"brave","ja":"勇敢な","ko":"용감한","fr":"courageux","de":"mutig","es":"valiente","ru":"смелый"},"stems":{"linqi":"gíti","shangji":"gītī","lunhui":"gītī","hundun":"g∝t"},"logos":"GITI({x})","opp":"afraid"},{"id":"afraid","pos":"a","root":"sada","nat":{"zh":"害怕","en":"afraid","ja":"怖い","ko":"두려운","fr":"effrayé","de":"ängstlich","es":"asustado","ru":"испуганный"},"stems":{"linqi":"sȧda","shangji":"sōdō","lunhui":"sādā","hundun":"s∅d"},"logos":"SADA({x})","opp":"brave"},{"id":"angry","pos":"a","root":"fabor","nat":{"zh":"生气","en":"angry","ja":"怒った","ko":"화난","fr":"en colère","de":"wütend","es":"enojado","ru":"злой"},"stems":{"linqi":"fȧbor","shangji":"fōbōr","lunhui":"fābōr","hundun":"f∅b∝r"},"logos":"FABOR({x})"},{"id":"calm","pos":"a","root":"bemo","nat":{"zh":"平静","en":"calm","ja":"穏やかな","ko":"차분한","fr":"calme","de":"ruhig","es":"tranquilo","ru":"спокойный"},"stems":{"linqi":"bemo","shangji":"bēmō","lunhui":"bēmō","hundun":"b∅m"},"logos":"BEMO({x})"},{"id":"kind","pos":"a","root":"pisam","nat":{"zh":"善良","en":"kind","ja":"親切な","ko":"친절한","fr":"gentil","de":"freundlich","es":"amable","ru":"добрый"},"stems":{"linqi":"písȧm","shangji":"pīsōm","lunhui":"pīsām","hundun":"p∝s∝m"},"logos":"PISAM({x})"},{"id":"smart","pos":"a","root":"kego","nat":{"zh":"聪明","en":"smart","ja":"賢い","ko":"똑똑한","fr":"intelligent","de":"klug","es":"inteligente","ru":"умный"},"stems":{"linqi":"kego","shangji":"kēgō","lunhui":"kēgō","hundun":"k∅g"},"logos":"KEGO({x})"},{"id":"gentle","pos":"a","root":"dife","nat":{"zh":"温柔","en":"gentle","ja":"優しい","ko":"온화한","fr":"tendre","de":"sanft","es":"tierno","ru":"нежный"},"stems":{"linqi":"dífe","shangji":"dīfē","lunhui":"dīfē","hundun":"d∝f"},"logos":"DIFE({x})"},{"id":"wild","pos":"a","root":"giheh","nat":{"zh":"狂野","en":"wild","ja":"荒れた","ko":"거친","fr":"sauvage","de":"wild","es":"salvaje","ru":"дикий"},"stems":{"linqi":"gíheh","shangji":"gīhēh","lunhui":"gīhēh","hundun":"g∝h∝h"},"logos":"GIHEH({x})"},{"id":"ancient","pos":"a","root":"badus","nat":{"zh":"古老","en":"ancient","ja":"古代の","ko":"고대의","fr":"ancien","de":"antik","es":"antiguo","ru":"древний"},"stems":{"linqi":"bȧdus","shangji":"bōdūs","lunhui":"bādūs","hundun":"b∅d∝s"},"logos":"BADUS({x})"},{"id":"modern","pos":"a","root":"pofa","nat":{"zh":"现代","en":"modern","ja":"現代の","ko":"현대의","fr":"moderne","de":"modern","es":"moderno","ru":"современный"},"stems":{"linqi":"pofȧ","shangji":"pōfō","lunhui":"pōfā","hundun":"p∝f"},"logos":"POFA({x})"},{"id":"silent","pos":"a","root":"vasa","nat":{"zh":"寂静","en":"silent","ja":"静かな","ko":"조용한","fr":"silencieux","de":"still","es":"silencioso","ru":"тихий"},"stems":{"linqi":"vȧsa","shangji":"vōsō","lunhui":"vāsā","hundun":"v∅s"},"logos":"VASA({x})","opp":"loud"},{"id":"loud","pos":"a","root":"garu","nat":{"zh":"响亮","en":"loud","ja":"うるさい","ko":"시끄러운","fr":"bruyant","de":"laut","es":"ruidoso","ru":"громкий"},"stems":{"linqi":"gȧru","shangji":"gōrū","lunhui":"gārū","hundun":"g∅r"},"logos":"GARU({x})","opp":"silent"},{"id":"sharp","pos":"a","root":"vado","nat":{"zh":"锋利","en":"sharp","ja":"鋭い","ko":"날카로운","fr":"affilé","de":"scharf","es":"afilado","ru":"острый"},"stems":{"linqi":"vȧdo","shangji":"vōdō","lunhui":"vādō","hundun":"v∅d"},"logos":"VADO({x})"},{"id":"smooth","pos":"a","root":"desa","nat":{"zh":"光滑","en":"smooth","ja":"滑らかな","ko":"매끄러운","fr":"lisse","de":"glatt","es":"liso","ru":"гладкий"},"stems":{"linqi":"desȧ","shangji":"dēsō","lunhui":"dēsā","hundun":"d∅s"},"logos":"DESA({x})"},{"id":"strange","pos":"a","root":"famoh","nat":{"zh":"奇怪","en":"strange","ja":"奇妙な","ko":"이상한","fr":"étrange","de":"seltsam","es":"extraño","ru":"странный"},"stems":{"linqi":"fȧmoh","shangji":"fōmōh","lunhui":"fāmōh","hundun":"f∅m∝h"},"logos":"FAMOH({x})","opp":"familiar"},{"id":"familiar","pos":"a","root":"dopal","nat":{"zh":"熟悉","en":"familiar","ja":"なじみの深い","ko":"익숙한","fr":"familier","de":"vertraut","es":"familiar","ru":"знакомый"},"stems":{"linqi":"dopȧl","shangji":"dōpōl","lunhui":"dōpāl","hundun":"d∝p∝l"},"logos":"DOPAL({x})","opp":"strange"},{"id":"precious","pos":"a","root":"pubi","nat":{"zh":"珍贵","en":"precious","ja":"貴重な","ko":"소중한","fr":"précieux","de":"wertvoll","es":"valioso","ru":"ценный"},"stems":{"linqi":"pubí","shangji":"pūbī","lunhui":"pūbī","hundun":"p∝b"},"logos":"PUBI({x})"},{"id":"hungry","pos":"a","root":"kire","nat":{"zh":"饿","en":"hungry","ja":"お腹が空いた","ko":"배고픈","fr":"affamé","de":"hungrig","es":"hambriento","ru":"голодный"},"stems":{"linqi":"kíre","shangji":"kīrē","lunhui":"kīrē","hundun":"k∝r"},"logos":"KIRE({x})"},{"id":"thirsty","pos":"a","root":"tabeb","nat":{"zh":"渴","en":"thirsty","ja":"喉が渇いた","ko":"목마른","fr":"assoiffé","de":"durstig","es":"sediento","ru":"жаждущий"},"stems":{"linqi":"tȧbeb","shangji":"tōbēb","lunhui":"tābēb","hundun":"t∅b∝b"},"logos":"TABEB({x})"},{"id":"tired","pos":"a","root":"zamit","nat":{"zh":"累","en":"tired","ja":"疲れた","ko":"피곤한","fr":"fatigué","de":"müde","es":"cansado","ru":"усталый"},"stems":{"linqi":"zȧmít","shangji":"zōmīt","lunhui":"zāmīt","hundun":"z∅m∝t"},"logos":"ZAMIT({x})"},{"id":"soon","pos":"adv","root":"koget","nat":{"zh":"不久","en":"soon","ja":"まもなく","ko":"곧","fr":"bientôt","de":"bald","es":"pronto","ru":"скоро"},"stems":{"linqi":"koget","shangji":"kōgēt","lunhui":"kōgēt","hundun":"k∝g∝t"},"logos":"KOGET({x})"},{"id":"already","pos":"adv","root":"hubus","nat":{"zh":"已经","en":"already","ja":"すでに","ko":"이미","fr":"déjà","de":"schon","es":"ya","ru":"уже"},"stems":{"linqi":"hubus","shangji":"hūbūs","lunhui":"hūbūs","hundun":"h∝b∝s"},"logos":"HUBUS({x})"},{"id":"still","pos":"adv","root":"vukag","nat":{"zh":"仍然","en":"still","ja":"まだ","ko":"아직","fr":"encore","de":"noch","es":"todavía","ru":"ещё"},"stems":{"linqi":"vukȧg","shangji":"vūkōg","lunhui":"vūkāg","hundun":"v∝k∝g"},"logos":"VUKAG({x})"},{"id":"almost","pos":"adv","root":"tuze","nat":{"zh":"几乎","en":"almost","ja":"ほとんど","ko":"거의","fr":"presque","de":"fast","es":"casi","ru":"почти"},"stems":{"linqi":"tuze","shangji":"tūzē","lunhui":"tūzē","hundun":"t∝z"},"logos":"TUZE({x})"},{"id":"suddenly","pos":"adv","root":"sivut","nat":{"zh":"突然","en":"suddenly","ja":"突然","ko":"갑자기","fr":"soudain","de":"plötzlich","es":"de repente","ru":"внезапно"},"stems":{"linqi":"sívut","shangji":"sīvūt","lunhui":"sīvūt","hundun":"s∝v∝t"},"logos":"SIVUT({x})"},{"id":"quickly","pos":"adv","root":"hekab","nat":{"zh":"快速地","en":"quickly","ja":"速く","ko":"빠르게","fr":"vite","de":"schnell","es":"rápidamente","ru":"быстро"},"stems":{"linqi":"hekȧb","shangji":"hēkōb","lunhui":"hēkāb","hundun":"h∅k∝b"},"logos":"HEKAB({x})"},{"id":"slowly","pos":"adv","root":"tiliz","nat":{"zh":"缓慢地","en":"slowly","ja":"ゆっくり","ko":"천천히","fr":"lentement","de":"langsam","es":"despacio","ru":"медленно"},"stems":{"linqi":"tíliz","shangji":"tīlīz","lunhui":"tīlīz","hundun":"t∝l∝z"},"logos":"TILIZ({x})"},{"id":"often","pos":"adv","root":"mamof","nat":{"zh":"经常","en":"often","ja":"よく","ko":"자주","fr":"souvent","de":"oft","es":"a menudo","ru":"часто"},"stems":{"linqi":"mȧmof","shangji":"mōmōf","lunhui":"māmōf","hundun":"m∅m∝f"},"logos":"MAMOF({x})"},{"id":"sometimes","pos":"adv","root":"bagil","nat":{"zh":"有时","en":"sometimes","ja":"時々","ko":"가끔","fr":"parfois","de":"manchmal","es":"a veces","ru":"иногда"},"stems":{"linqi":"bȧgíl","shangji":"bōgīl","lunhui":"bāgīl","hundun":"b∅g∝l"},"logos":"BAGIL({x})"},{"id":"forward","pos":"adv","root":"nati","nat":{"zh":"向前","en":"forward","ja":"前へ","ko":"앞으로","fr":"en avant","de":"vorwärts","es":"adelante","ru":"вперёд"},"stems":{"linqi":"nȧtí","shangji":"nōtī","lunhui":"nātī","hundun":"n∅t"},"logos":"NATI({x})"},{"id":"zero","pos":"num","root":"bokam","nat":{"zh":"零","en":"zero","ja":"ゼロ","ko":"영","fr":"zéro","de":"null","es":"cero","ru":"ноль"},"stems":{"linqi":"bokȧm","shangji":"bōkōm","lunhui":"bōkām","hundun":"b∝k∝m"},"logos":"BOKAM({x})"},{"id":"four","pos":"num","root":"heva","nat":{"zh":"四","en":"four","ja":"四","ko":"넷","fr":"quatre","de":"vier","es":"cuatro","ru":"четыре"},"stems":{"linqi":"hevȧ","shangji":"hēvō","lunhui":"hēvā","hundun":"h∅v"},"logos":"HEVA({x})"},{"id":"five","pos":"num","root":"kumit","nat":{"zh":"五","en":"five","ja":"五","ko":"다섯","fr":"cinq","de":"fünf","es":"cinco","ru":"пять"},"stems":{"linqi":"kumít","shangji":"kūmīt","lunhui":"kūmīt","hundun":"k∝m∝t"},"logos":"KUMIT({x})"},{"id":"six","pos":"num","root":"bevu","nat":{"zh":"六","en":"six","ja":"六","ko":"여섯","fr":"six","de":"sechs","es":"seis","ru":"шесть"},"stems":{"linqi":"bevu","shangji":"bēvū","lunhui":"bēvū","hundun":"b∅v"},"logos":"BEVU({x})"},{"id":"seven","pos":"num","root":"sata","nat":{"zh":"七","en":"seven","ja":"七","ko":"일곱","fr":"sept","de":"sieben","es":"siete","ru":"семь"},"stems":{"linqi":"sȧta","shangji":"sōtō","lunhui":"sātā","hundun":"s∅t"},"logos":"SATA({x})"},{"id":"eight","pos":"num","root":"daba","nat":{"zh":"八","en":"eight","ja":"八","ko":"여덟","fr":"huit","de":"acht","es":"ocho","ru":"восемь"},"stems":{"linqi":"dȧba","shangji":"dōbō","lunhui":"dābā","hundun":"d∅b"},"logos":"DABA({x})"},{"id":"nine","pos":"num","root":"sovo","nat":{"zh":"九","en":"nine","ja":"九","ko":"아홉","fr":"neuf","de":"neun","es":"nueve","ru":"девять"},"stems":{"linqi":"sovo","shangji":"sōvō","lunhui":"sōvō","hundun":"s∝v"},"logos":"SOVO({x})"},{"id":"hundred","pos":"num","root":"naza","nat":{"zh":"百","en":"hundred","ja":"百","ko":"백","fr":"cent","de":"hundert","es":"cien","ru":"сто"},"stems":{"linqi":"nȧza","shangji":"nōzō","lunhui":"nāzā","hundun":"n∅z"},"logos":"NAZA({x})"},{"id":"thousand","pos":"num","root":"kidil","nat":{"zh":"千","en":"thousand","ja":"千","ko":"천","fr":"mille","de":"tausend","es":"mil","ru":"тысяча"},"stems":{"linqi":"kídil","shangji":"kīdīl","lunhui":"kīdīl","hundun":"k∝d∝l"},"logos":"KIDIL({x})"},{"id":"mist","pos":"n","root":"labu","nat":{"zh":"雾","en":"mist","ja":"霧","ko":"안개","fr":"brume","de":"Nebel","es":"niebla","ru":"туман"},"stems":{"linqi":"lȧbu","shangji":"lōbū","lunhui":"lābū","hundun":"l∅b"},"logos":"LABU({x})"},{"id":"rainbow","pos":"n","root":"noko","nat":{"zh":"彩虹","en":"rainbow","ja":"虹","ko":"무지개","fr":"arc-en-ciel","de":"Regenbogen","es":"arcoíris","ru":"радуга"},"stems":{"linqi":"noko","shangji":"nōkō","lunhui":"nōkō","hundun":"n∝k"},"logos":"NOKO({x})"},{"id":"lightning","pos":"n","root":"bibu","nat":{"zh":"闪电","en":"lightning","ja":"稲妻","ko":"번개","fr":"éclair","de":"Blitz","es":"relámpago","ru":"молния"},"stems":{"linqi":"bíbu","shangji":"bībū","lunhui":"bībū","hundun":"b∝b"},"logos":"BIBU({x})"},{"id":"thunder","pos":"n","root":"bihi","nat":{"zh":"雷","en":"thunder","ja":"雷鳴","ko":"천둥","fr":"tonnerre","de":"Donner","es":"trueno","ru":"гром"},"stems":{"linqi":"bíhi","shangji":"bīhī","lunhui":"bīhī","hundun":"b∝h"},"logos":"BIHI({x})"},{"id":"comet","pos":"n","root":"baho","nat":{"zh":"彗星","en":"comet","ja":"彗星","ko":"혜성","fr":"comète","de":"Komet","es":"cometa","ru":"комета"},"stems":{"linqi":"bȧho","shangji":"bōhō","lunhui":"bāhō","hundun":"b∅h"},"logos":"BAHO({x})"},{"id":"planet","pos":"n","root":"gitih","nat":{"zh":"行星","en":"planet","ja":"惑星","ko":"행성","fr":"planète","de":"Planet","es":"planeta","ru":"планета"},"stems":{"linqi":"gítih","shangji":"gītīh","lunhui":"gītīh","hundun":"g∝t∝h"},"logos":"GITIH({x})"},{"id":"sunrise","pos":"n","root":"kafo","nat":{"zh":"日出","en":"sunrise","ja":"日の出","ko":"일출","fr":"lever du soleil","de":"Sonnenaufgang","es":"amanecer","ru":"восход"},"stems":{"linqi":"kȧfo","shangji":"kōfō","lunhui":"kāfō","hundun":"k∅f"},"logos":"KAFO({x})"},{"id":"sunset","pos":"n","root":"gezeb","nat":{"zh":"日落","en":"sunset","ja":"夕日","ko":"일몰","fr":"coucher du soleil","de":"Sonnenuntergang","es":"atardecer","ru":"закат"},"stems":{"linqi":"gezeb","shangji":"gēzēb","lunhui":"gēzēb","hundun":"g∅z∝b"},"logos":"GEZEB({x})"},{"id":"dawn","pos":"n","root":"gima","nat":{"zh":"黎明","en":"dawn","ja":"夜明け","ko":"새벽","fr":"aube","de":"Morgengrauen","es":"aurora","ru":"рассвет"},"stems":{"linqi":"gímȧ","shangji":"gīmō","lunhui":"gīmā","hundun":"g∝m"},"logos":"GIMA({x})"},{"id":"melody","pos":"n","root":"pemo","nat":{"zh":"旋律","en":"melody","ja":"旋律","ko":"선율","fr":"mélodie","de":"Melodie","es":"melodía","ru":"мелодия"},"stems":{"linqi":"pemo","shangji":"pēmō","lunhui":"pēmō","hundun":"p∅m"},"logos":"PEMO({x})"},{"id":"poem","pos":"n","root":"dimip","nat":{"zh":"诗","en":"poem","ja":"詩","ko":"시","fr":"poème","de":"Gedicht","es":"poema","ru":"стихотворение"},"stems":{"linqi":"dímip","shangji":"dīmīp","lunhui":"dīmīp","hundun":"d∝m∝p"},"logos":"DIMIP({x})"},{"id":"mirror","pos":"n","root":"fuki","nat":{"zh":"镜子","en":"mirror","ja":"鏡","ko":"거울","fr":"miroir","de":"Spiegel","es":"espejo","ru":"зеркало"},"stems":{"linqi":"fukí","shangji":"fūkī","lunhui":"fūkī","hundun":"f∝k"},"logos":"FUKI({x})"},{"id":"lamp","pos":"n","root":"mufok","nat":{"zh":"灯","en":"lamp","ja":"ランプ","ko":"등불","fr":"lampe","de":"Lampe","es":"lámpara","ru":"лампа"},"stems":{"linqi":"mufok","shangji":"mūfōk","lunhui":"mūfōk","hundun":"m∝f∝k"},"logos":"MUFOK({x})"},{"id":"library","pos":"n","root":"gulan","nat":{"zh":"图书馆","en":"library","ja":"図書館","ko":"도서관","fr":"bibliothèque","de":"Bibliothek","es":"biblioteca","ru":"библиотека"},"stems":{"linqi":"gulȧn","shangji":"gūlōn","lunhui":"gūlān","hundun":"g∝l∝n"},"logos":"GULAN({x})"},{"id":"hospital","pos":"n","root":"hikog","nat":{"zh":"医院","en":"hospital","ja":"病院","ko":"병원","fr":"hôpital","de":"Krankenhaus","es":"hospital","ru":"больница"},"stems":{"linqi":"híkog","shangji":"hīkōg","lunhui":"hīkōg","hundun":"h∝k∝g"},"logos":"HIKOG({x})"},{"id":"gift","pos":"n","root":"duva","nat":{"zh":"礼物","en":"gift","ja":"贈り物","ko":"선물","fr":"cadeau","de":"Geschenk","es":"regalo","ru":"подарок"},"stems":{"linqi":"duvȧ","shangji":"dūvō","lunhui":"dūvā","hundun":"d∝v"},"logos":"DUVA({x})"},{"id":"courage","pos":"n","root":"vimo","nat":{"zh":"勇气","en":"courage","ja":"勇気","ko":"용기","fr":"courage","de":"Mut","es":"valor","ru":"мужество"},"stems":{"linqi":"vímo","shangji":"vīmō","lunhui":"vīmō","hundun":"v∝m"},"logos":"VIMO({x})"},{"id":"memory","pos":"n","root":"poref","nat":{"zh":"记忆","en":"memory","ja":"記憶","ko":"기억","fr":"mémoire","de":"Erinnerung","es":"memoria","ru":"память"},"stems":{"linqi":"poref","shangji":"pōrēf","lunhui":"pōrēf","hundun":"p∝r∝f"},"logos":"POREF({x})"},{"id":"festival","pos":"n","root":"sikus","nat":{"zh":"节日","en":"festival","ja":"祭り","ko":"축제","fr":"fête","de":"Fest","es":"festival","ru":"праздник"},"stems":{"linqi":"síkus","shangji":"sīkūs","lunhui":"sīkūs","hundun":"s∝k∝s"},"logos":"SIKUS({x})"},{"id":"neighbor","pos":"n","root":"tarud","nat":{"zh":"邻居","en":"neighbor","ja":"隣人","ko":"이웃","fr":"voisin","de":"Nachbar","es":"vecino","ru":"сосед"},"stems":{"linqi":"tȧrud","shangji":"tōrūd","lunhui":"tārūd","hundun":"t∅r∝d"},"logos":"TARUD({x})"},{"id":"believe","pos":"v","root":"kade","nat":{"zh":"相信","en":"believe","ja":"信じる","ko":"믿다","fr":"croire","de":"glauben","es":"creer","ru":"верить"},"stems":{"linqi":"kȧde","shangji":"kōdē","lunhui":"kādē","hundun":"k∅d"},"logos":"KADE({x},{y})","trans":true},{"id":"forgive","pos":"v","root":"mano","nat":{"zh":"原谅","en":"forgive","ja":"許す","ko":"용서하다","fr":"pardonner","de":"verzeihen","es":"perdonar","ru":"прощать"},"stems":{"linqi":"mȧno","shangji":"mōnō","lunhui":"mānō","hundun":"m∅n"},"logos":"MANO({x},{y})","trans":true},{"id":"invite","pos":"v","root":"faze","nat":{"zh":"邀请","en":"invite","ja":"招く","ko":"초대하다","fr":"inviter","de":"einladen","es":"invitar","ru":"приглашать"},"stems":{"linqi":"fȧze","shangji":"fōzē","lunhui":"fāzē","hundun":"f∅z"},"logos":"FAZE({x},{y})","trans":true},{"id":"explain","pos":"v","root":"fusuf","nat":{"zh":"解释","en":"explain","ja":"説明する","ko":"설명하다","fr":"expliquer","de":"erklären","es":"explicar","ru":"объяснять"},"stems":{"linqi":"fusuf","shangji":"fūsūf","lunhui":"fūsūf","hundun":"f∝s∝f"},"logos":"FUSUF({x},{y})","trans":true},{"id":"imagine","pos":"v","root":"badem","nat":{"zh":"想象","en":"imagine","ja":"想像する","ko":"상상하다","fr":"imaginer","de":"vorstellen","es":"imaginar","ru":"воображать"},"stems":{"linqi":"bȧdem","shangji":"bōdēm","lunhui":"bādēm","hundun":"b∅d∝m"},"logos":"BADEM({x},{y})","trans":true},{"id":"explore","pos":"v","root":"dela","nat":{"zh":"探索","en":"explore","ja":"探検する","ko":"탐험하다","fr":"explorer","de":"erkunden","es":"explorar","ru":"исследовать"},"stems":{"linqi":"delȧ","shangji":"dēlō","lunhui":"dēlā","hundun":"d∅l"},"logos":"DELA({x},{y})","trans":true,"ongoing":true},{"id":"practice","pos":"v","root":"zariz","nat":{"zh":"练习","en":"practice","ja":"練習する","ko":"연습하다","fr":"pratiquer","de":"üben","es":"practicar","ru":"тренировать"},"stems":{"linqi":"zȧríz","shangji":"zōrīz","lunhui":"zārīz","hundun":"z∅r∝z"},"logos":"ZARIZ({x},{y})","trans":true,"ongoing":true},{"id":"support","pos":"v","root":"saro","nat":{"zh":"支持","en":"support","ja":"支える","ko":"지지하다","fr":"soutenir","de":"unterstützen","es":"apoyar","ru":"поддерживать"},"stems":{"linqi":"sȧro","shangji":"sōrō","lunhui":"sārō","hundun":"s∅r"},"logos":"SARO({x},{y})","trans":true},{"id":"fresh","pos":"a","root":"toma","nat":{"zh":"新鲜","en":"fresh","ja":"新鮮","ko":"신선한","fr":"frais","de":"frisch","es":"fresco","ru":"свежий"},"stems":{"linqi":"tomȧ","shangji":"tōmō","lunhui":"tōmā","hundun":"t∝m"},"logos":"TOMA({x})"},{"id":"honest","pos":"a","root":"tile","nat":{"zh":"诚实","en":"honest","ja":"正直","ko":"정직한","fr":"honnête","de":"ehrlich","es":"honesto","ru":"честный"},"stems":{"linqi":"tíle","shangji":"tīlē","lunhui":"tīlē","hundun":"t∝l"},"logos":"TILE({x})","opp":"false"},{"id":"generous","pos":"a","root":"fele","nat":{"zh":"慷慨","en":"generous","ja":"寛大","ko":"관대한","fr":"généreux","de":"großzügig","es":"generoso","ru":"щедрый"},"stems":{"linqi":"fele","shangji":"fēlē","lunhui":"fēlē","hundun":"f∅l"},"logos":"FELE({x})"},{"id":"humble","pos":"a","root":"huha","nat":{"zh":"谦逊","en":"humble","ja":"謙虚","ko":"겸손한","fr":"humble","de":"bescheiden","es":"humilde","ru":"скромный"},"stems":{"linqi":"huhȧ","shangji":"hūhō","lunhui":"hūhā","hundun":"h∝h"},"logos":"HUHA({x})"},{"id":"curious","pos":"a","root":"bero","nat":{"zh":"好奇","en":"curious","ja":"好奇心旺盛","ko":"호기심 많은","fr":"curieux","de":"neugierig","es":"curioso","ru":"любопытный"},"stems":{"linqi":"bero","shangji":"bērō","lunhui":"bērō","hundun":"b∅r"},"logos":"BERO({x})"},{"id":"lonely","pos":"a","root":"sorig","nat":{"zh":"孤独","en":"lonely","ja":"孤独","ko":"외로운","fr":"solitaire","de":"einsam","es":"solitario","ru":"одинокий"},"stems":{"linqi":"soríg","shangji":"sōrīg","lunhui":"sōrīg","hundun":"s∝r∝g"},"logos":"SORIG({x})"},{"id":"romantic","pos":"a","root":"redeh","nat":{"zh":"浪漫","en":"romantic","ja":"ロマンチック","ko":"낭만적인","fr":"romantique","de":"romantisch","es":"romántico","ru":"романтичный"},"stems":{"linqi":"redeh","shangji":"rēdēh","lunhui":"rēdēh","hundun":"r∅d∝h"},"logos":"REDEH({x})"},{"id":"mysterious","pos":"a","root":"pesin","nat":{"zh":"神秘","en":"mysterious","ja":"神秘的","ko":"신비로운","fr":"mystérieux","de":"geheimnisvoll","es":"misterioso","ru":"таинственный"},"stems":{"linqi":"pesín","shangji":"pēsīn","lunhui":"pēsīn","hundun":"p∅s∝n"},"logos":"PESIN({x})"},{"id":"forever","pos":"adv","root":"holu","nat":{"zh":"永远","en":"forever","ja":"永遠に","ko":"영원히","fr":"pour toujours","de":"für immer","es":"para siempre","ru":"навсегда"},"stems":{"linqi":"holu","shangji":"hōlū","lunhui":"hōlū","hundun":"h∝l"},"logos":"HOLU({x})"},{"id":"gradually","pos":"adv","root":"guge","nat":{"zh":"逐渐","en":"gradually","ja":"徐々に","ko":"점차","fr":"peu à peu","de":"allmählich","es":"gradualmente","ru":"постепенно"},"stems":{"linqi":"guge","shangji":"gūgē","lunhui":"gūgē","hundun":"g∝g"},"logos":"GUGE({x})"},{"id":"immediately","pos":"adv","root":"duduz","nat":{"zh":"立刻","en":"immediately","ja":"すぐに","ko":"즉시","fr":"immédiatement","de":"sofort","es":"inmediatamente","ru":"немедленно"},"stems":{"linqi":"duduz","shangji":"dūdūz","lunhui":"dūdūz","hundun":"d∝d∝z"},"logos":"DUDUZ({x})"},{"id":"luckily","pos":"adv","root":"rupu","nat":{"zh":"幸运地","en":"luckily","ja":"幸運にも","ko":"다행히","fr":"heureusement","de":"glücklicherweise","es":"por suerte","ru":"к счастью"},"stems":{"linqi":"rupu","shangji":"rūpū","lunhui":"rūpū","hundun":"r∝p"},"logos":"RUPU({x})"}],"phrases":[{"id":"hello","src":"hello","keys":{"zh":["你好","您好","嗨","哈喽"],"en":["hello","hi","hey"],"ja":["こんにちは","やあ","どうも"],"ko":["안녕하세요","안녕"],"fr":["bonjour","salut"],"de":["hallo","guten tag"],"es":["hola"],"ru":["привет","здравствуйте"]},"nat":{"zh":"你好！","en":"Hello!","ja":"こんにちは！","ko":"안녕하세요!","fr":"Bonjour !","de":"Hallo!","es":"¡Hola!","ru":"Привет!"}},{"id":"thanks","src":"thanks","keys":{"zh":["谢谢","谢谢你","感谢"],"en":["thanks","thank you","thank you very much"],"ja":["ありがとう","ありがとうございます"],"ko":["감사합니다","고마워요","고맙습니다"],"fr":["merci","merci beaucoup"],"de":["danke","danke schön","vielen dank"],"es":["gracias","muchas gracias"],"ru":["спасибо","большое спасибо"]},"nat":{"zh":"谢谢！","en":"Thank you!","ja":"ありがとうございます！","ko":"감사합니다!","fr":"Merci !","de":"Danke!","es":"¡Gracias!","ru":"Спасибо!"}},{"id":"sorry","src":"sorry","keys":{"zh":["对不起","抱歉","不好意思"],"en":["sorry","i am sorry","i'm sorry","excuse me"],"ja":["ごめんなさい","すみません"],"ko":["죄송합니다","미안해요","미안합니다"],"fr":["désolé","pardon","excusez-moi"],"de":["entschuldigung","tut mir leid","sorry"],"es":["lo siento","perdón","disculpe"],"ru":["извините","простите","прошу прощения"]},"nat":{"zh":"对不起。","en":"I'm sorry.","ja":"ごめんなさい。","ko":"죄송합니다.","fr":"Désolé.","de":"Entschuldigung.","es":"Lo siento.","ru":"Извините."}},{"id":"please","src":"please","keys":{"zh":["请","拜托"],"en":["please","please do"],"ja":["お願いします","どうぞ"],"ko":["부탁합니다","제발"],"fr":["s'il vous plaît","s'il te plaît"],"de":["bitte"],"es":["por favor"],"ru":["пожалуйста"]},"nat":{"zh":"请。","en":"Please.","ja":"お願いします。","ko":"부탁합니다.","fr":"S'il vous plaît.","de":"Bitte.","es":"Por favor.","ru":"Пожалуйста."}},{"id":"goodbye","src":"goodbye","keys":{"zh":["再见","拜拜"],"en":["goodbye","bye","see you"],"ja":["さようなら","じゃあね","またね"],"ko":["안녕히 가세요","잘 가요","또 봐요"],"fr":["au revoir","salut","à bientôt"],"de":["auf wiedersehen","tschüss","bis bald"],"es":["adiós","hasta luego"],"ru":["до свидания","пока","до встречи"]},"nat":{"zh":"再见！","en":"Goodbye!","ja":"さようなら！","ko":"안녕히 가세요!","fr":"Au revoir !","de":"Auf Wiedersehen!","es":"¡Adiós!","ru":"До свидания!"}},{"id":"yes","src":"yes","keys":{"zh":["是","是的","对","好的"],"en":["yes","yeah","sure"],"ja":["はい","ええ"],"ko":["네","예"],"fr":["oui"],"de":["ja"],"es":["sí"],"ru":["да"]},"nat":{"zh":"是的。","en":"Yes.","ja":"はい。","ko":"네.","fr":"Oui.","de":"Ja.","es":"Sí.","ru":"Да."}},{"id":"no","src":"no","keys":{"zh":["不","不是","不客气"],"en":["no","nope"],"ja":["いいえ","いや"],"ko":["아니요","아니"],"fr":["non"],"de":["nein"],"es":["no"],"ru":["нет"]},"nat":{"zh":"不。","en":"No.","ja":"いいえ。","ko":"아니요.","fr":"Non.","de":"Nein.","es":"No.","ru":"Нет."}},{"id":"love","src":"I love you","keys":{"zh":["我爱你"],"en":["i love you"],"ja":["愛してる","愛しています","好きです"],"ko":["사랑해","사랑해요","사랑합니다"],"fr":["je t'aime"],"de":["ich liebe dich"],"es":["te quiero","te amo"],"ru":["я тебя люблю","я люблю тебя"]},"nat":{"zh":"我爱你。","en":"I love you.","ja":"愛しています。","ko":"사랑해요.","fr":"Je t'aime.","de":"Ich liebe dich.","es":"Te quiero.","ru":"Я тебя люблю."}},{"id":"not_understand","src":"I don't understand","keys":{"zh":["我不理解","我不明白","我不懂"],"en":["i don't understand","i do not understand"],"ja":["わかりません","理解できません"],"ko":["이해하지 못합니다","이해 못해요","모르겠어요"],"fr":["je ne comprends pas"],"de":["ich verstehe nicht"],"es":["no entiendo"],"ru":["я не понимаю"]},"nat":{"zh":"我不理解。","en":"I don't understand.","ja":"わかりません。","ko":"이해하지 못합니다.","fr":"Je ne comprends pas.","de":"Ich verstehe nicht.","es":"No entiendo.","ru":"Я не понимаю."}},{"id":"fine","src":"I am good","keys":{"zh":["我很好","我没事","我还好"],"en":["i am fine","i'm fine","i am good","i'm good"],"ja":["元気です","大丈夫です"],"ko":["잘 지냅니다","괜찮아요"],"fr":["je vais bien"],"de":["mir geht es gut"],"es":["estoy bien"],"ru":["у меня всё хорошо","я в порядке"]},"nat":{"zh":"我很好。","en":"I'm fine.","ja":"元気です。","ko":"잘 지냅니다.","fr":"Je vais bien.","de":"Mir geht es gut.","es":"Estoy bien.","ru":"У меня всё хорошо."}},{"id":"your_name","src":"What is your name?","keys":{"zh":["你叫什么名字","你的名字是什么"],"en":["what is your name","what's your name"],"ja":["お名前は何ですか","名前は何ですか"],"ko":["이름이 무엇입니까","이름이 뭐예요"],"fr":["comment vous appelez-vous","comment tu t'appelles"],"de":["wie heißen sie","wie heißt du"],"es":["cómo te llamas","cómo se llama"],"ru":["как вас зовут","как тебя зовут"]},"nat":{"zh":"你叫什么名字？","en":"What is your name?","ja":"お名前は何ですか？","ko":"이름이 무엇입니까?","fr":"Comment vous appelez-vous ?","de":"Wie heißen Sie?","es":"¿Cómo te llamas?","ru":"Как вас зовут?"}},{"id":"help_me","src":"Help me","keys":{"zh":["帮帮我","帮助我","救命"],"en":["help me","help"],"ja":["助けて","助けてください"],"ko":["도와주세요","살려주세요"],"fr":["aidez-moi","au secours"],"de":["hilf mir","helfen sie mir"],"es":["ayúdame","socorro"],"ru":["помогите мне","помогите"]},"nat":{"zh":"帮帮我！","en":"Help me!","ja":"助けて！","ko":"도와주세요!","fr":"Aidez-moi !","de":"Hilf mir!","es":"¡Ayúdame!","ru":"Помогите мне!"}},{"id":"i_am_hungry","src":"I am hungry","keys":{"zh":["我饿了","我肚子饿","我好饿"],"en":["i am hungry","i'm hungry"],"ja":["お腹が空きました","お腹すいた"],"ko":["배고파요","배가 고픕니다"],"fr":["j'ai faim"],"de":["ich habe hunger","ich bin hungrig"],"es":["tengo hambre"],"ru":["я голоден","я хочу есть"]},"nat":{"zh":"我饿了。","en":"I am hungry.","ja":"お腹が空きました。","ko":"배고파요.","fr":"J'ai faim.","de":"Ich habe Hunger.","es":"Tengo hambre.","ru":"Я голоден."}},{"id":"i_am_thirsty","src":"I am thirsty","keys":{"zh":["我渴了","我口渴"],"en":["i am thirsty","i'm thirsty"],"ja":["喉が渇きました","喉が乾いた"],"ko":["목말라요","목이 마릅니다"],"fr":["j'ai soif"],"de":["ich habe durst"],"es":["tengo sed"],"ru":["я хочу пить","я испытываю жажду"]},"nat":{"zh":"我渴了。","en":"I am thirsty.","ja":"喉が渇きました。","ko":"목말라요.","fr":"J'ai soif.","de":"Ich habe Durst.","es":"Tengo sed.","ru":"Я хочу пить."}},{"id":"i_am_tired","src":"I am tired","keys":{"zh":["我累了","我好累"],"en":["i am tired","i'm tired"],"ja":["疲れました","疲れた"],"ko":["피곤해요","지쳤어요"],"fr":["je suis fatigué","je suis fatiguée"],"de":["ich bin müde"],"es":["estoy cansado","estoy cansada"],"ru":["я устал","я устала"]},"nat":{"zh":"我累了。","en":"I am tired.","ja":"疲れました。","ko":"피곤해요.","fr":"Je suis fatigué.","de":"Ich bin müde.","es":"Estoy cansado.","ru":"Я устал."}},{"id":"i_am_happy","src":"I am happy","keys":{"zh":["我很开心","我很高兴","我开心"],"en":["i am happy","i'm happy","i am glad"],"ja":["嬉しいです","私は幸せです"],"ko":["행복해요","기뻐요"],"fr":["je suis heureux","je suis content"],"de":["ich bin glücklich","ich freue mich"],"es":["estoy feliz","soy feliz"],"ru":["я счастлив","я рад"]},"nat":{"zh":"我很开心。","en":"I am happy.","ja":"嬉しいです。","ko":"행복해요.","fr":"Je suis heureux.","de":"Ich bin glücklich.","es":"Estoy feliz.","ru":"Я счастлив."}},{"id":"i_am_sad","src":"I am sad","keys":{"zh":["我很难过","我难过","我很伤心"],"en":["i am sad","i'm sad"],"ja":["悲しいです","私は悲しい"],"ko":["슬퍼요","우울해요"],"fr":["je suis triste"],"de":["ich bin traurig"],"es":["estoy triste"],"ru":["мне грустно","я грущу"]},"nat":{"zh":"我很难过。","en":"I am sad.","ja":"悲しいです。","ko":"슬퍼요.","fr":"Je suis triste.","de":"Ich bin traurig.","es":"Estoy triste.","ru":"Мне грустно."}},{"id":"want_water","src":"I want water","keys":{"zh":["我想要水","我要喝水","我想喝水"],"en":["i want water","i want some water"],"ja":["水が欲しいです","水をください"],"ko":["물을 원해요","물 주세요"],"fr":["je veux de l'eau"],"de":["ich will wasser","ich möchte wasser"],"es":["quiero agua"],"ru":["я хочу воды","я хочу воду"]},"nat":{"zh":"我想要水。","en":"I want water.","ja":"水が欲しいです。","ko":"물을 원해요.","fr":"Je veux de l'eau.","de":"Ich will Wasser.","es":"Quiero agua.","ru":"Я хочу воды."}},{"id":"want_food","src":"I want food","keys":{"zh":["我想要食物","我想吃东西","我要吃饭"],"en":["i want food","i want something to eat"],"ja":["食べ物が欲しいです","何か食べたいです"],"ko":["음식을 원해요","밥 먹고 싶어요"],"fr":["je veux manger","je veux de la nourriture"],"de":["ich will essen","ich möchte etwas essen"],"es":["quiero comida","quiero comer"],"ru":["я хочу еды","я хочу поесть"]},"nat":{"zh":"我想要食物。","en":"I want food.","ja":"食べ物が欲しいです。","ko":"음식을 원해요.","fr":"Je veux manger.","de":"Ich will essen.","es":"Quiero comida.","ru":"Я хочу еды."}},{"id":"need_help","src":"I need help","keys":{"zh":["我需要帮助","我需要帮忙"],"en":["i need help","i need your help"],"ja":["助けが必要です","手伝ってください"],"ko":["도움이 필요해요","도와주세요"],"fr":["j'ai besoin d'aide"],"de":["ich brauche hilfe"],"es":["necesito ayuda"],"ru":["мне нужна помощь"]},"nat":{"zh":"我需要帮助。","en":"I need help.","ja":"助けが必要です。","ko":"도움이 필요해요.","fr":"J'ai besoin d'aide.","de":"Ich brauche Hilfe.","es":"Necesito ayuda.","ru":"Мне нужна помощь."}},{"id":"dont_know","src":"I do not know","keys":{"zh":["我不知道","我不清楚"],"en":["i don't know","i do not know","i have no idea"],"ja":["わかりません","知りません"],"ko":["몰라요","모르겠어요"],"fr":["je ne sais pas"],"de":["ich weiß es nicht","ich weiß nicht"],"es":["no lo sé","no sé"],"ru":["я не знаю"]},"nat":{"zh":"我不知道。","en":"I don't know.","ja":"わかりません。","ko":"몰라요.","fr":"Je ne sais pas.","de":"Ich weiß es nicht.","es":"No lo sé.","ru":"Я не знаю."}},{"id":"understand_now","src":"I understand now","keys":{"zh":["我现在明白了","我现在懂了","我明白了"],"en":["i understand now","now i understand"],"ja":["今わかりました","理解しました"],"ko":["이제 이해했어요","이해했습니다"],"fr":["je comprends maintenant"],"de":["jetzt verstehe ich"],"es":["ahora entiendo"],"ru":["теперь я понимаю"]},"nat":{"zh":"我现在明白了。","en":"I understand now.","ja":"今わかりました。","ko":"이제 이해했어요.","fr":"Je comprends maintenant.","de":"Jetzt verstehe ich.","es":"Ahora entiendo.","ru":"Теперь я понимаю."}},{"id":"water_cold","src":"The water is cold","keys":{"zh":["水很冷","水是冷的"],"en":["the water is cold","water is cold"],"ja":["水は冷たいです"],"ko":["물은 차갑다","물이 차가워요"],"fr":["l'eau est froide"],"de":["das wasser ist kalt"],"es":["el agua está fría"],"ru":["вода холодная"]},"nat":{"zh":"水很冷。","en":"The water is cold.","ja":"水は冷たいです。","ko":"물은 차갑다.","fr":"L'eau est froide.","de":"Das Wasser ist kalt.","es":"El agua está fría.","ru":"Вода холодная."}},{"id":"wind_cold","src":"The wind is cold","keys":{"zh":["风很冷","风好冷"],"en":["the wind is cold","wind is cold"],"ja":["風が冷たいです"],"ko":["바람이 차가워요"],"fr":["le vent est froid"],"de":["der wind ist kalt"],"es":["el viento es frío"],"ru":["ветер холодный"]},"nat":{"zh":"风很冷。","en":"The wind is cold.","ja":"風が冷たいです。","ko":"바람이 차가워요.","fr":"Le vent est froid.","de":"Der Wind ist kalt.","es":"El viento es frío.","ru":"Ветер холодный."}},{"id":"sun_bright","src":"The sun is bright","keys":{"zh":["太阳很明亮","太阳很亮"],"en":["the sun is bright"],"ja":["太陽が明るいです"],"ko":["태양이 밝아요"],"fr":["le soleil est brillant"],"de":["die sonne ist hell"],"es":["el sol es brillante"],"ru":["солнце яркое"]},"nat":{"zh":"太阳很明亮。","en":"The sun is bright.","ja":"太陽が明るいです。","ko":"태양이 밝아요.","fr":"Le soleil est brillant.","de":"Die Sonne ist hell.","es":"El sol es brillante.","ru":"Солнце яркое."}},{"id":"life_beautiful","src":"Life is beautiful","keys":{"zh":["生命很美好","生活很美好"],"en":["life is beautiful"],"ja":["人生は美しいです","生命は美しい"],"ko":["삶은 아름다워요"],"fr":["la vie est belle"],"de":["das leben ist schön"],"es":["la vida es hermosa","la vida es bella"],"ru":["жизнь прекрасна"]},"nat":{"zh":"生命很美好。","en":"Life is beautiful.","ja":"人生は美しいです。","ko":"삶은 아름다워요.","fr":"La vie est belle.","de":"Das Leben ist schön.","es":"La vida es hermosa.","ru":"Жизнь прекрасна."}},{"id":"knowledge_power","src":"Knowledge is power","keys":{"zh":["知识就是力量","知识是力量"],"en":["knowledge is power"],"ja":["知識は力です"],"ko":["지식은 힘이다"],"fr":["le savoir est le pouvoir"],"de":["wissen ist macht"],"es":["el conocimiento es poder"],"ru":["знание — сила","знание это сила"]},"nat":{"zh":"知识就是力量。","en":"Knowledge is power.","ja":"知識は力です。","ko":"지식은 힘이다.","fr":"Le savoir est le pouvoir.","de":"Wissen ist Macht.","es":"El conocimiento es poder.","ru":"Знание — сила."}},{"id":"time_precious","src":"Time is precious","keys":{"zh":["时间很珍贵","时间宝贵"],"en":["time is precious","time is valuable"],"ja":["時間は貴重です"],"ko":["시간은 소중해요"],"fr":["le temps est précieux"],"de":["zeit ist kostbar","zeit ist wertvoll"],"es":["el tiempo es valioso","el tiempo es precioso"],"ru":["время драгоценно"]},"nat":{"zh":"时间很珍贵。","en":"Time is precious.","ja":"時間は貴重です。","ko":"시간은 소중해요.","fr":"Le temps est précieux.","de":"Zeit ist kostbar.","es":"El tiempo es valioso.","ru":"Время драгоценно."}},{"id":"love_world","src":"I love this world","keys":{"zh":["我爱这个世界"],"en":["i love this world"],"ja":["私はこの世界を愛しています"],"ko":["나는 이 세계를 사랑해요"],"fr":["j'aime ce monde"],"de":["ich liebe diese welt"],"es":["amo este mundo"],"ru":["я люблю этот мир"]},"nat":{"zh":"我爱这个世界。","en":"I love this world.","ja":"私はこの世界を愛しています。","ko":"나는 이 세계를 사랑해요.","fr":"J'aime ce monde.","de":"Ich liebe diese Welt.","es":"Amo este mundo.","ru":"Я люблю этот мир."}},{"id":"please_wait","src":"Please wait","keys":{"zh":["请稍等","请等一等","等一下","请等待"],"en":["please wait","wait a moment","one moment please"],"ja":["少々お待ちください","ちょっと待ってください"],"ko":["잠시만 기다려 주세요","잠깐만요"],"fr":["veuillez patienter","attendez un instant"],"de":["bitte warten","einen moment bitte"],"es":["espere un momento","un momento por favor"],"ru":["пожалуйста, подождите","подождите немного"]},"nat":{"zh":"请稍等。","en":"Please wait.","ja":"少々お待ちください。","ko":"잠시만 기다려 주세요.","fr":"Veuillez patienter.","de":"Bitte warten.","es":"Espere un momento.","ru":"Пожалуйста, подождите."}},{"id":"we_friends","src":"We are friends","keys":{"zh":["我们是朋友"],"en":["we are friends"],"ja":["私たちは友達です"],"ko":["우리는 친구예요","우리는 친구다"],"fr":["nous sommes amis"],"de":["wir sind freunde"],"es":["somos amigos"],"ru":["мы друзья"]},"nat":{"zh":"我们是朋友。","en":"We are friends.","ja":"私たちは友達です。","ko":"우리는 친구예요.","fr":"Nous sommes amis.","de":"Wir sind Freunde.","es":"Somos amigos.","ru":"Мы друзья."}},{"id":"who_are_you","src":"Who are you?","keys":{"zh":["你是谁"],"en":["who are you"],"ja":["あなたは誰ですか"],"ko":["당신은 누구예요","당신은 누구입니까"],"fr":["qui êtes-vous","qui es-tu"],"de":["wer bist du","wer sind sie"],"es":["quién eres","quién es usted"],"ru":["кто ты","кто вы"]},"nat":{"zh":"你是谁？","en":"Who are you?","ja":"あなたは誰ですか？","ko":"당신은 누구예요?","fr":"Qui êtes-vous ?","de":"Wer bist du?","es":"¿Quién eres?","ru":"Кто ты?"}},{"id":"see_tomorrow","src":"See you tomorrow","keys":{"zh":["明天见"],"en":["see you tomorrow"],"ja":["また明日","明日また会いましょう"],"ko":["내일 봐요","내일 만나요"],"fr":["à demain"],"de":["bis morgen"],"es":["hasta mañana"],"ru":["до завтра"]},"nat":{"zh":"明天见。","en":"See you tomorrow.","ja":"また明日。","ko":"내일 봐요.","fr":"À demain.","de":"Bis morgen.","es":"Hasta mañana.","ru":"До завтра."}},{"id":"good_night","src":"Good night","keys":{"zh":["晚安"],"en":["good night","goodnight"],"ja":["おやすみなさい","おやすみ"],"ko":["안녕히 주무세요","잘 자요"],"fr":["bonne nuit"],"de":["gute nacht"],"es":["buenas noches"],"ru":["спокойной ночи"]},"nat":{"zh":"晚安。","en":"Good night.","ja":"おやすみなさい。","ko":"안녕히 주무세요.","fr":"Bonne nuit.","de":"Gute Nacht.","es":"Buenas noches.","ru":"Спокойной ночи."}},{"id":"good_morning","src":"Good morning","keys":{"zh":["早上好","早安"],"en":["good morning"],"ja":["おはようございます","おはよう"],"ko":["좋은 아침이에요","안녕하세요"],"fr":["bonjour"],"de":["guten morgen"],"es":["buenos días"],"ru":["доброе утро"]},"nat":{"zh":"早上好。","en":"Good morning.","ja":"おはようございます。","ko":"좋은 아침이에요.","fr":"Bonjour.","de":"Guten Morgen.","es":"Buenos días.","ru":"Доброе утро."}},{"id":"how_are_you","src":"How are you?","keys":{"zh":["你还好吗","你好吗","最近怎么样"],"en":["how are you","how are you doing"],"ja":["お元気ですか","元気ですか"],"ko":["잘 지내세요","어떻게 지내세요"],"fr":["comment allez-vous","comment ça va"],"de":["wie geht es dir","wie geht es ihnen"],"es":["cómo estás","como estas"],"ru":["как дела","как ты"]},"nat":{"zh":"你还好吗？","en":"How are you?","ja":"お元気ですか？","ko":"잘 지내세요?","fr":"Comment allez-vous ?","de":"Wie geht es dir?","es":"¿Cómo estás?","ru":"Как дела?"}},{"id":"im_fine_thanks","src":"I'm fine, thanks.","keys":{"zh":["我很好谢谢","我很好，谢谢","挺好谢谢"],"en":["i am fine thanks","i'm fine thanks","i am fine thank you"],"ja":["元気ですありがとう","元気です、ありがとう"],"ko":["잘 지내요 감사합니다","잘 지내요 고마워요"],"fr":["je vais bien merci"],"de":["mir geht es gut danke"],"es":["estoy bien gracias"],"ru":["у меня все хорошо спасибо","все хорошо спасибо"]},"nat":{"zh":"我很好，谢谢。","en":"I'm fine, thanks.","ja":"元気です、ありがとう。","ko":"잘 지내요, 감사합니다.","fr":"Je vais bien, merci.","de":"Mir geht es gut, danke.","es":"Estoy bien, gracias.","ru":"У меня всё хорошо, спасибо."}},{"id":"nice_to_meet","src":"Nice to meet you.","keys":{"zh":["很高兴认识你","很高兴见到你"],"en":["nice to meet you","pleased to meet you"],"ja":["はじめまして","お会いできて嬉しいです"],"ko":["만나서 반갑습니다","만나서 반가워요"],"fr":["enchanté","ravi de vous rencontrer"],"de":["freut mich","schön dich kennenzulernen"],"es":["mucho gusto","encantado de conocerte"],"ru":["приятно познакомиться","очень приятно"]},"nat":{"zh":"很高兴认识你。","en":"Nice to meet you.","ja":"はじめまして。","ko":"만나서 반갑습니다.","fr":"Enchanté.","de":"Freut mich.","es":"Mucho gusto.","ru":"Приятно познакомиться."}},{"id":"where_from","src":"Where are you from?","keys":{"zh":["你从哪里来","你是哪里人"],"en":["where are you from"],"ja":["どこから来ましたか","出身はどこですか"],"ko":["어디에서 왔어요","어디 출신이에요"],"fr":["d'où venez-vous","tu viens d'où"],"de":["woher kommst du","woher kommen sie"],"es":["de dónde eres","de donde vienes"],"ru":["откуда ты","откуда вы"]},"nat":{"zh":"你从哪里来？","en":"Where are you from?","ja":"どこから来ましたか？","ko":"어디에서 왔어요?","fr":"D'où venez-vous ?","de":"Woher kommst du?","es":"¿De dónde eres?","ru":"Откуда ты?"}},{"id":"from_china","src":"I come from China.","keys":{"zh":["我来自中国","我是中国人"],"en":["i come from china","i am from china"],"ja":["中国から来ました"],"ko":["중국에서 왔어요"],"fr":["je viens de chine"],"de":["ich komme aus china"],"es":["vengo de china"],"ru":["я из китая"]},"nat":{"zh":"我来自中国。","en":"I come from China.","ja":"中国から来ました。","ko":"중국에서 왔어요.","fr":"Je viens de Chine.","de":"Ich komme aus China.","es":"Vengo de China.","ru":"Я из Китая."}},{"id":"speak_english","src":"Do you speak English?","keys":{"zh":["你会说英语吗","你说英语吗"],"en":["do you speak english","can you speak english"],"ja":["英語を話せますか"],"ko":["영어 할 줄 알아요","영어를 할 수 있어요"],"fr":["parlez-vous anglais"],"de":["sprichst du englisch","sprechen sie englisch"],"es":["hablas inglés","habla inglés"],"ru":["вы говорите по-английски","ты говоришь по-английски"]},"nat":{"zh":"你会说英语吗？","en":"Do you speak English?","ja":"英語を話せますか？","ko":"영어 할 줄 알아요?","fr":"Parlez-vous anglais ?","de":"Sprechen Sie Englisch?","es":"¿Hablas inglés?","ru":"Вы говорите по-английски?"}},{"id":"what_is_this","src":"What is this?","keys":{"zh":["这是什么","这个是什么"],"en":["what is this","what's this"],"ja":["これは何ですか"],"ko":["이게 뭐예요","이것은 무엇입니까"],"fr":["qu'est-ce que c'est","c'est quoi"],"de":["was ist das"],"es":["qué es esto","que es esto"],"ru":["что это","что это такое"]},"nat":{"zh":"这是什么？","en":"What is this?","ja":"これは何ですか？","ko":"이게 뭐예요?","fr":"Qu'est-ce que c'est ?","de":"Was ist das?","es":"¿Qué es esto?","ru":"Что это?"}},{"id":"how_much","src":"How much is it?","keys":{"zh":["多少钱","这个多少钱"],"en":["how much is it","how much is this"],"ja":["いくらですか"],"ko":["얼마예요","얼마입니까"],"fr":["combien ça coûte","c'est combien"],"de":["wie viel kostet das","was kostet das"],"es":["cuánto cuesta","cuanto cuesta"],"ru":["сколько стоит","сколько это стоит"]},"nat":{"zh":"多少钱？","en":"How much is it?","ja":"いくらですか？","ko":"얼마예요?","fr":"Combien ça coûte ?","de":"Wie viel kostet das?","es":"¿Cuánto cuesta?","ru":"Сколько стоит?"}},{"id":"too_expensive","src":"Too expensive.","keys":{"zh":["太贵了","太贵啦"],"en":["too expensive","that's too expensive"],"ja":["高すぎます","高すぎる"],"ko":["너무 비싸요"],"fr":["trop cher"],"de":["zu teuer"],"es":["demasiado caro","muy caro"],"ru":["слишком дорого"]},"nat":{"zh":"太贵了。","en":"Too expensive.","ja":"高すぎます。","ko":"너무 비싸요.","fr":"Trop cher.","de":"Zu teuer.","es":"Demasiado caro.","ru":"Слишком дорого."}},{"id":"cheaper_please","src":"Can it be cheaper?","keys":{"zh":["可以便宜一点吗","能便宜点吗"],"en":["can it be cheaper","can you make it cheaper"],"ja":["安くできますか","もう少し安くなりませんか"],"ko":["좀 깎아 주세요","더 싸게 할 수 있어요"],"fr":["pouvez-vous baisser le prix"],"de":["kann es billiger sein","geht es etwas billiger"],"es":["puede ser más barato","me lo puede dejar más barato"],"ru":["можно подешевле","можно дешевле"]},"nat":{"zh":"可以便宜一点吗？","en":"Can it be cheaper?","ja":"もう少し安くなりませんか？","ko":"좀 깎아 주세요?","fr":"Pouvez-vous baisser le prix ?","de":"Geht es etwas billiger?","es":"¿Puede ser más barato?","ru":"Можно подешевле?"}},{"id":"i_am_lost","src":"I am lost.","keys":{"zh":["我迷路了","我找不到路"],"en":["i am lost","i'm lost"],"ja":["道に迷いました"],"ko":["길을 잃었어요"],"fr":["je suis perdu"],"de":["ich habe mich verlaufen"],"es":["estoy perdido","me perdí"],"ru":["я заблудился","я потерялся"]},"nat":{"zh":"我迷路了。","en":"I am lost.","ja":"道に迷いました。","ko":"길을 잃었어요.","fr":"Je suis perdu.","de":"Ich habe mich verlaufen.","es":"Estoy perdido.","ru":"Я заблудился."}},{"id":"where_restroom","src":"Where is the restroom?","keys":{"zh":["洗手间在哪里","厕所在哪里","卫生间在哪"],"en":["where is the restroom","where is the toilet","where is the bathroom"],"ja":["トイレはどこですか","お手洗いはどこですか"],"ko":["화장실이 어디에 있어요","화장실 어디예요"],"fr":["où sont les toilettes"],"de":["wo ist die toilette","wo ist das bad"],"es":["dónde está el baño","donde esta el baño"],"ru":["где туалет","где уборная"]},"nat":{"zh":"洗手间在哪里？","en":"Where is the restroom?","ja":"トイレはどこですか？","ko":"화장실이 어디에 있어요?","fr":"Où sont les toilettes ?","de":"Wo ist die Toilette?","es":"¿Dónde está el baño?","ru":"Где туалет?"}},{"id":"speak_slower","src":"Please speak slowly.","keys":{"zh":["请慢一点说","说慢一点","请说慢一点"],"en":["please speak slowly","speak slowly please","please speak more slowly"],"ja":["ゆっくり話してください"],"ko":["천천히 말해 주세요"],"fr":["parlez lentement s'il vous plaît"],"de":["bitte langsam sprechen"],"es":["hable más despacio","habla más despacio"],"ru":["говорите медленнее пожалуйста","пожалуйста говорите медленнее"]},"nat":{"zh":"请慢一点说。","en":"Please speak slowly.","ja":"ゆっくり話してください。","ko":"천천히 말해 주세요.","fr":"Parlez lentement, s'il vous plaît.","de":"Bitte langsam sprechen.","es":"Hable más despacio.","ru":"Говорите медленнее, пожалуйста."}},{"id":"cheers","src":"Cheers!","keys":{"zh":["干杯"],"en":["cheers","bottoms up"],"ja":["乾杯"],"ko":["건배"],"fr":["santé","cul sec"],"de":["prost"],"es":["salud"],"ru":["за здоровье","будем здоровы"]},"nat":{"zh":"干杯！","en":"Cheers!","ja":"乾杯！","ko":"건배!","fr":"Santé !","de":"Prost!","es":"¡Salud!","ru":"За здоровье!"}},{"id":"good_luck","src":"Good luck!","keys":{"zh":["祝你好运","好运"],"en":["good luck","best of luck"],"ja":["幸運を祈ります","頑張って"],"ko":["행운을 빌어요","화이팅"],"fr":["bonne chance"],"de":["viel glück"],"es":["buena suerte"],"ru":["удачи","счастливо"]},"nat":{"zh":"祝你好运！","en":"Good luck!","ja":"幸運を祈ります！","ko":"행운을 빌어요!","fr":"Bonne chance !","de":"Viel Glück!","es":"¡Buena suerte!","ru":"Удачи!"}}],"langs":["zh","en","ja","ko","fr","de","es","ru"]};
  var NAT = DATA.langs || ['zh', 'en', 'ja', 'ko', 'fr', 'de', 'es', 'ru'];
  var CON = ['linqi', 'shangji', 'lunhui', 'logos', 'hundun'];
  var ALL = NAT.concat(CON);

  var META = {
    zh: { name: '中文', native: '中文', kind: 'nat', level: 'full', color: '#ff8f7a', badge: '中' },
    en: { name: 'English', native: 'English', kind: 'nat', level: 'full', color: '#7fb6ff', badge: 'EN' },
    ja: { name: '日本語', native: '日本語', kind: 'nat', level: 'basic', color: '#ffb0c8', badge: '日' },
    ko: { name: '한국어', native: '한국어', kind: 'nat', level: 'basic', color: '#b7a6ff', badge: '한' },
    fr: { name: 'Français', native: 'Français', kind: 'nat', level: 'basic', color: '#8fd0ff', badge: 'FR' },
    de: { name: 'Deutsch', native: 'Deutsch', kind: 'nat', level: 'basic', color: '#ffd27f', badge: 'DE' },
    es: { name: 'Español', native: 'Español', kind: 'nat', level: 'basic', color: '#ffcf8f', badge: 'ES' },
    ru: { name: 'Русский', native: 'Русский', kind: 'nat', level: 'lexicon', color: '#9fd6e8', badge: 'RU' },
    linqi: { name: '林栖语', native: 'Línqī', kind: 'con', color: '#57e3a1', badge: '林', world: '生长 · 联结 · 生态网络', desc: '每个词根如树木根系般相互连接，表达生命网络的有机整体；表达持续过程与生长状态的动词默认带进行态。' },
    shangji: { name: '熵寂语', native: 'Shāngjì', kind: 'con', color: '#ff6f8e', badge: '熵', world: '衰败 · 解构 · 终末必然', desc: '林栖语的镜像对立面：词根元音后化拉长，语义滑向衰败、剥落与终末；同一词根在熵寂语中常读作它的反向残影。' },
    lunhui: { name: '轮回语', native: 'Lúnhuí', kind: 'con', color: '#ffc65c', badge: '轮', world: '创生 · 盛期 · 暮期 · 归虚', desc: '以四相位观察万物循环：动词必须落在某个相位上（-ra 当前 / -na 创生 / -tha 暮期 / -ˀa 归虚），名词以长元音词干承载流转。' },
    logos: { name: '逻各斯语', native: 'Lógos', kind: 'con', color: '#69e0ff', badge: '逻', world: '公理 · 公式 · 形式化证明', desc: '把句子压缩为存在量化与谓词合取：∃x,y [ 主体(x) ∧ 客体(y) ∧ 谓词 ∧ 介词关系 ]，不保留时态与语气。' },
    hundun: { name: '混沌语', native: 'Hùndùn', kind: 'con', color: '#d59bff', badge: '混', world: '模糊 · 叠加 · 多义共生', desc: '元音坍缩为 ∝ / ∅，每个词形都处于意义叠加态；词尾 ∝ 标记未坍缩的多义边界，语法格与时态以简化后缀表示。' }
  };

  // 五语语法配置
  var CASE_KEYS = ['in', 'under', 'on', 'near', 'with', 'to', 'from', 'about', 'for', 'by', 'behind', 'front', 'over', 'out'];
  var CASE_CON_CHARS = { in: 't', under: 'n', on: 'r', near: 'w', with: 'k', to: 'v', from: 'd', about: 'l', for: 'p', by: 'b', behind: 'h', front: 'f', over: 'g', out: 'z' };
  function caseTable(vowel) {
    var o = {};
    CASE_KEYS.forEach(function (k) { o[k] = CASE_CON_CHARS[k] + vowel; });
    return o;
  }
  var CON_CFG = {
    linqi: {
      order: 'SOV', caseSuffix: caseTable('ȧ'), gen: 'mȧ', cop: 'sȧr', copNeg: 'nÿsȧr',
      aspectSuffix: { prog: 'ȧsÿ', fut: 'rÿ', past: 'thȧ', perf: 'lȧn', imp: 'vȧ' },
      negPre: 'nÿ', q: 'kȧ', plural: 'ol',
      conj: { and: 'ȧn', or: 'ȧu', but: 'vȧr', so: 'sȧl', if: 'kȧl', when: 'tȧl' }
    },
    shangji: {
      order: 'SOV', caseSuffix: caseTable('ā'), gen: 'mā', cop: 'sār', copNeg: 'nȳsār',
      aspectSuffix: { prog: 'ēsȳ', fut: 'rȳ', past: 'thā', perf: 'lān', imp: 'vā' },
      negPre: 'nȳ', q: 'kā', plural: 'ōl',
      conj: { and: 'ān', or: 'āu', but: 'vār', so: 'sāl', if: 'kāl', when: 'tāl' }
    },
    lunhui: {
      order: 'SOV', caseSuffix: caseTable('ā'), gen: 'mā', cop: 'sāra', copNeg: 'nīsāra',
      aspectSuffix: { prog: 'ra', fut: 'na', past: 'tha', perf: 'tha', imp: 'na' },
      negPre: 'nī', q: 'kā', plural: 'ol',
      conj: { and: 'ān', or: 'āu', but: 'vār', so: 'sāl', if: 'sān', when: 'tān' }
    },
    hundun: {
      order: 'SOV', caseSuffix: caseTable('∝'), gen: 'm∝', cop: 's∅r∝', copNeg: '∅s∅r∝',
      aspectSuffix: { prog: 's∝', fut: 'r∝', past: 'th∝', perf: 'l∝', imp: 'v∝' },
      negPre: '∅', q: 'k∝', plural: '',
      conj: { and: '∝n∝', or: '∝v∝', but: 'v∝r∝', so: 's∝l∝', if: 'k∝l∝', when: 't∝l∝' },
      close: '∝', closeReplace: true
    }
  };
  var LOGOS_PREPS = {
    in: 'IN({x},{y})', under: 'UNDER({x},{y})', on: 'ON({x},{y})', near: 'NEAR({x},{y})', with: 'WITH({x},{y})',
    to: 'TO({x},{y})', from: 'FROM({x},{y})', about: 'ABOUT({x},{y})', for: 'FOR({x},{y})', by: 'BY({x},{y})',
    behind: 'BEHIND({x},{y})', front: 'FRONT({x},{y})', over: 'OVER({x},{y})', out: 'OUT({x},{y})'
  };
  var LOGOS_GEN = 'GEN({x},{y})';

  // 自然语言功能词表
  var FUNC = {
    zh: {
      cop: ['是', '就是', '为', '乃是'],
      neg: ['不', '没', '没有', '别', '未', '无', '不要'],
      prog: ['正在', '正', '在', '着'],
      fut: ['会', '将', '将要', '要'],
      past: ['了'], perf: ['过'],
      q: ['吗', '呢', '吧', '么'],
      please: ['请', '拜托'],
      adv: { '很': 'very', '非常': 'very', '十分': 'very', '太': 'very', '真': 'very', '也': 'also', '都': 'also', '一起': 'together', '一同': 'together', '总是': 'always', '一直': 'always', '从不': 'never', '再': 'again', '又': 'again', '只': 'only', '只是': 'only', '也许': 'maybe', '或许': 'maybe', '这里': 'here', '这儿': 'here', '那里': 'there', '那儿': 'there' },
      prep: { '从': 'from', '向': 'to', '往': 'to', '到': 'to', '给': 'to', '对': 'to', '关于': 'about', '为': 'for', '为了': 'for', '用': 'with', '被': 'by', '由': 'by', '离': 'from' },
      locpre: '在',
      locsuf: { '里': 'in', '中': 'in', '内': 'in', '里面': 'in', '中间': 'in', '下': 'under', '下面': 'under', '下方': 'under', '上': 'on', '上面': 'on', '上方': 'on', '前': 'front', '前面': 'front', '后': 'behind', '后面': 'behind', '旁': 'near', '旁边': 'near', '外': 'out', '外面': 'out' },
      conj: { '和': 'and', '与': 'and', '并': 'and', '而且': 'and', '并且': 'and', '或': 'or', '或者': 'or', '但': 'but', '但是': 'but', '不过': 'but', '可是': 'but', '所以': 'so', '因此': 'so', '如果': 'if', '要是': 'if', '假如': 'if', '当': 'when' },
      gen: ['的', '之'],
      modal: {}
    },
    en: {
      cop: ['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being'],
      neg: ['not', 'no'], progAux: ['am', 'is', 'are', 'was', 'were'],
      fut: ['will', 'shall'], perf: ['have', 'has', 'had'],
      q: [], please: ['please'],
      adv: { 'very': 'very', 'so': 'very', 'too': 'also', 'also': 'also', 'together': 'together', 'always': 'always', 'never': 'never', 'again': 'again', 'only': 'only', 'here': 'here', 'there': 'there', 'maybe': 'maybe', 'perhaps': 'maybe' },
      prep: { 'in': 'in', 'inside': 'in', 'within': 'in', 'under': 'under', 'underneath': 'under', 'beneath': 'under', 'on': 'on', 'upon': 'on', 'above': 'on', 'over': 'over', 'with': 'with', 'to': 'to', 'toward': 'to', 'towards': 'to', 'into': 'to', 'from': 'from', 'out': 'out', 'about': 'about', 'for': 'for', 'by': 'by', 'near': 'near', 'beside': 'near', 'behind': 'behind', 'front': 'front', 'of': 'of' },
      conj: { 'and': 'and', 'or': 'or', 'but': 'but', 'so': 'so', 'therefore': 'so', 'if': 'if', 'when': 'when' },
      gen: ["'s"],
      modal: { 'can': 'can', 'could': 'can', 'must': 'must', 'should': 'should', 'may': 'may', 'might': 'may' },
      articles: ['the', 'a', 'an', 'this', 'that', 'these', 'those', 'some', 'any', 'every', 'each']
    },
    ja: {
      particles: { 'は': 'subj', 'が': 'subj', 'を': 'obj', 'に': 'to', 'へ': 'to', 'で': 'loc', 'から': 'from', 'まで': 'to', 'の': 'gen', 'と': 'with', 'も': 'also', 'や': 'and', 'か': 'q', 'について': 'about', 'ために': 'for', 'より': 'from' },
      cop: ['です', 'だ', 'である', 'であります'], copNeg: ['ではありません', 'じゃない', 'ではない'],
      neg: ['ない', 'ません', 'ぬ'], prog: ['ている', 'ています', 'てる'], past: ['ました', 'た', 'だ'], fut: ['でしょう', 'だろう'],
      adv: { 'とても': 'very', '一緒に': 'together', 'いつも': 'always', '決して': 'never', '再び': 'again', 'また': 'again', 'だけ': 'only', 'ここ': 'here', 'そこ': 'there', 'たぶん': 'maybe' },
      conj: { 'そして': 'and', 'と': 'and', 'または': 'or', 'しかし': 'but', 'でも': 'but', 'だから': 'so', 'もし': 'if', '時': 'when' },
      locsuf: { '下': 'under', '中': 'in', '上': 'on', '前': 'front', '後ろ': 'behind', '隣': 'near', '外': 'out', '上に': 'on' }
    },
    ko: {
      particles: { '은': 'subj', '는': 'subj', '이': 'subj', '가': 'subj', '을': 'obj', '를': 'obj', '의': 'gen', '에': 'in', '에서': 'from', '에게': 'to', '한테': 'to', '으로': 'to', '로': 'to', '와': 'with', '과': 'with', '도': 'also', '부터': 'from', '까지': 'to', '만': 'only' },
      cop: ['이다', '입니다', '이에요', '예요', '이었다'], copNeg: ['아니다', '아닙니다', '아니에요'],
      neg: ['안', '못'], prog: ['고 있다', '고 있어요', '고 있습니다'], past: ['었다', '았다', '했습니다', '였다'],
      adv: { '매우': 'very', '아주': 'very', '함께': 'together', '같이': 'together', '항상': 'always', '결코': 'never', '다시': 'again', '여기': 'here', '거기': 'there', '아마': 'maybe' },
      conj: { '그리고': 'and', '및': 'and', '또는': 'or', '그러나': 'but', '하지만': 'but', '그래서': 'so', '만약': 'if' },
      locsuf: { '아래': 'under', '위': 'on', '안': 'in', '앞': 'front', '뒤': 'behind', '옆': 'near', '밖': 'out' }
    },
    fr: {
      articles: ['le', 'la', 'les', 'un', 'une', 'des', 'du', 'au', 'aux', 'ce', 'cette', 'ces', 'mon', 'ma', 'mes', 'ton', 'ta', 'tes', 'son', 'sa', 'ses', 'notre', 'nos', 'votre', 'vos', 'leur', 'leurs'],
      cop: ['est', 'sont', 'suis', 'es', 'êtes', 'était', 'étaient', 'être', 'soit'],
      neg: ['ne', 'pas', 'non', 'point'], fut: ['va', 'vais', 'vas', 'allons', 'allez', 'vont'],
      adv: { 'très': 'very', 'aussi': 'also', 'ensemble': 'together', 'toujours': 'always', 'jamais': 'never', 'encore': 'again', 'seulement': 'only', 'ici': 'here', 'là': 'there', 'peut-être': 'maybe' },
      prep: { 'dans': 'in', 'en': 'in', 'sous': 'under', 'sur': 'on', 'avec': 'with', 'à': 'to', 'au': 'to', 'aux': 'to', 'de': 'from', 'du': 'from', 'des': 'from', 'pour': 'for', 'par': 'by', 'près': 'near', 'derrière': 'behind', 'devant': 'front', 'au-dessus': 'over', 'concernant': 'about' },
      conj: { 'et': 'and', 'ou': 'or', 'mais': 'but', 'donc': 'so', 'si': 'if', 'quand': 'when' },
      genWords: ['de', 'du', 'des']
    },
    de: {
      articles: ['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines', 'kein', 'keine', 'keinen', 'dieser', 'diese', 'dieses', 'mein', 'meine', 'dein', 'deine', 'sein', 'seine', 'ihre', 'unser', 'unsere'],
      cop: ['ist', 'sind', 'bin', 'bist', 'seid', 'war', 'waren', 'sein', 'wäre'],
      neg: ['nicht', 'kein', 'keine', 'keinen', 'nie'], fut: ['werden', 'wird', 'wirst', 'werde'],
      adv: { 'sehr': 'very', 'auch': 'also', 'zusammen': 'together', 'immer': 'always', 'wieder': 'again', 'nur': 'only', 'hier': 'here', 'dort': 'there', 'vielleicht': 'maybe' },
      prep: { 'in': 'in', 'im': 'in', 'unter': 'under', 'auf': 'on', 'mit': 'with', 'zu': 'to', 'zum': 'to', 'zur': 'to', 'nach': 'to', 'von': 'from', 'vom': 'from', 'aus': 'from', 'für': 'for', 'bei': 'by', 'neben': 'near', 'hinter': 'behind', 'vor': 'front', 'über': 'over', 'an': 'on' },
      conj: { 'und': 'and', 'oder': 'or', 'aber': 'but', 'also': 'so', 'wenn': 'if', 'als': 'when' }
    },
    es: {
      articles: ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'este', 'esta', 'estos', 'estas', 'mi', 'mis', 'tu', 'tus', 'su', 'sus', 'nuestro', 'nuestra'],
      cop: ['es', 'son', 'soy', 'eres', 'somos', 'sois', 'ser', 'está', 'están', 'estoy', 'estar', 'fue', 'eran'],
      neg: ['no', 'nunca'], fut: ['irá', 'iré', 'vas', 'va', 'vamos', 'van'],
      adv: { 'muy': 'very', 'también': 'also', 'juntos': 'together', 'siempre': 'always', 'otra': 'again', 'solo': 'only', 'solamente': 'only', 'aquí': 'here', 'allí': 'there', 'quizás': 'maybe', 'quizá': 'maybe' },
      prep: { 'en': 'in', 'dentro': 'in', 'bajo': 'under', 'sobre': 'on', 'encima': 'on', 'con': 'with', 'a': 'to', 'al': 'to', 'hacia': 'to', 'de': 'from', 'desde': 'from', 'del': 'from', 'para': 'for', 'por': 'by', 'cerca': 'near', 'detrás': 'behind', 'delante': 'front', 'acerca': 'about' },
      conj: { 'y': 'and', 'e': 'and', 'o': 'or', 'u': 'or', 'pero': 'but', 'sino': 'but', 'así': 'so', 'si': 'if', 'cuando': 'when' },
      genWords: ['de', 'del']
    },
    ru: {
      articles: [],
      cop: ['есть', 'был', 'была', 'было', 'были', 'быть', 'является', 'являются'],
      neg: ['не', 'нет', 'ни'],
      adv: { 'очень': 'very', 'тоже': 'also', 'также': 'also', 'вместе': 'together', 'всегда': 'always', 'никогда': 'never', 'снова': 'again', 'опять': 'again', 'только': 'only', 'здесь': 'here', 'тут': 'here', 'там': 'there' },
      prep: { 'в': 'in', 'во': 'in', 'под': 'under', 'на': 'on', 'с': 'with', 'со': 'with', 'к': 'to', 'до': 'to', 'из': 'from', 'от': 'from', 'о': 'about', 'об': 'about', 'для': 'for', 'у': 'by', 'около': 'near', 'за': 'behind', 'перед': 'front', 'над': 'over', 'по': 'by' },
      conj: { 'и': 'and', 'или': 'or', 'но': 'but', 'поэтому': 'so', 'если': 'if', 'когда': 'when' }
    }
  };

  // ================================================================ 索引与数据
  var CUSTOM = [];
  var IDX = null;

  function lower(s) { return String(s == null ? '' : s).toLowerCase(); }
  function trimPunct(s) {
    return String(s || '').replace(/^[\s"'“”‘’()（）\[\]【】]+|[\s"'“”‘’()（）\[\]【】,.!?;:。！？，、；：]+$/g, '');
  }
  function capFirst(s) {
    s = String(s || '');
    if (!s) return s;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function hashStr(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function stripDiacritics(s) {
    return String(s || '').replace(/[ȧ]/g, 'a').replace(/[íī]/g, 'i').replace(/[ÿȳ]/g, 'y')
      .replace(/[ā]/g, 'a').replace(/[ōöó]/g, 'o').replace(/[ēé]/g, 'e').replace(/[ūü]/g, 'u').replace(/[∅∝]/g, '');
  }

  function deriveStems(proto) {
    var root = String(proto || '').toLowerCase().replace(/[^a-z]/g, '');
    if (root.length < 2) root = 'kata';
    var lin = root;
    [['a', 'ȧ'], ['i', 'í'], ['y', 'ÿ']].forEach(function (p) {
      var k = lin.indexOf(p[0]);
      if (k >= 0) lin = lin.slice(0, k) + p[1] + lin.slice(k + 1);
    });
    var sh = root.replace(/a/g, 'ō').replace(/e/g, 'ē').replace(/i/g, 'ī').replace(/o/g, 'ō').replace(/u/g, 'ū').replace(/y/g, 'ȳ');
    var lh = root.replace(/a/g, 'ā').replace(/e/g, 'ē').replace(/i/g, 'ī').replace(/o/g, 'ō').replace(/u/g, 'ū').replace(/y/g, 'ȳ');
    var hd = '';
    var first = true;
    for (var i = 0; i < lin.length; i++) {
      var ch = lin.charAt(i);
      if ('aȧAȦeéiíoöuüyÿāōēīū'.indexOf(ch) >= 0) {
        hd += (first && 'aȧ'.indexOf(ch) >= 0) ? '∅' : '∝';
        first = false;
      } else hd += ch;
    }
    hd = hd.replace(/∝+$/, '');
    return { linqi: lin, shangji: sh, lunhui: lh, hundun: hd };
  }

  function makeCustomEntry(entry) {
    // 允许来自 localStorage 的自造词：补全 nat / stems / logos
    if (!entry || !entry.id) return null;
    var e = Object.assign({}, entry);
    e.pos = e.pos || 'n';
    e.nat = Object.assign({ zh: '', en: '', ja: '', ko: '', fr: '', de: '', es: '', ru: '' }, e.nat || {});
    if (!e.nat.zh && e.nat.en) e.nat.zh = e.nat.en;
    if (!e.nat.en && e.nat.zh) e.nat.en = e.nat.zh;
    NAT.forEach(function (l) { if (!e.nat[l]) e.nat[l] = e.nat.en || e.nat.zh; });
    if (!e.stems) {
      e.root = e.root || (String(e.id).toLowerCase().replace(/[^a-z]/g, '') || 'kata');
      e.stems = deriveStems(e.root);
    }
    if (!e.logos) {
      var sym = (stripDiacritics(e.root).toUpperCase().replace(/[^A-Z0-9]/g, '') || 'NEW');
      e.logos = sym + '({x})';
    }
    e.custom = true;
    return e;
  }

  function buildIndex() {
    var byId = {}, lex = [];
    DATA.lex.forEach(function (e) { byId[e.id] = e; lex.push(e); });
    CUSTOM.forEach(function (c) {
      var e = makeCustomEntry(c);
      if (!e || byId[e.id]) return;
      byId[e.id] = e;
      lex.push(e);
    });
    var idx = {
      lex: lex, byId: byId,
      nat: {}, natPhrase: {}, funIndex: {}, conStem: { linqi: {}, shangji: {}, lunhui: {}, hundun: {} },
      enForms: {}, pronObjEn: {}, pronPossEn: {}, adv: {},
      atomMap: {}, constMap: {}, logoSummary: {}
    };
    NAT.forEach(function (l) { idx.nat[l] = {}; idx.natPhrase[l] = []; });
    CON.forEach(function (l) { if (l !== 'logos') idx.conStem[l] = {}; });

    lex.forEach(function (e) {
      NAT.forEach(function (l) {
        var f = e.nat[l];
        if (!f) return;
        f = String(f);
        idx.nat[l][lower(f)] = { id: e.id, plural: false };
        if (l !== 'zh' && l !== 'ja' && l !== 'ko' && f.indexOf(' ') > 0) idx.natPhrase[l].push(lower(f));
      });
      if (e.al_en) e.al_en.forEach(function (a) { idx.nat.en[lower(a)] = { id: e.id }; });
      if (e.obj_en) idx.pronObjEn[e.id] = lower(e.obj_en);
      // 英文复数 / 动词变形
      var en = String(e.nat.en || '');
      if (e.pos === 'n' || e.pos === 'pron') {
        if (e.pos === 'n') {
          var pl = enPlural(en, e.id);
          idx.nat.en[lower(pl)] = { id: e.id, plural: true };
        }
      }
      if (e.pos === 'v') {
        enVerbForms(en, e.id).forEach(function (f) { idx.nat.en[lower(f)] = { id: e.id }; });
      }
      if (e.pos === 'pron') {
        var al = (e.al_en || []).slice();
        al.forEach(function (a) { if (/^my$|^your$|^his$|^her$|^its$|^our$|^their$/.test(lower(a))) idx.pronPossEn[lower(a)] = e.id; });
      }
      if (e.stems) {
        CON.forEach(function (l) {
          if (l === 'logos') return;
          var st = String((e.stems && e.stems[l]) || '');
          if (st) idx.conStem[l][lower(st)] = e.id;
        });
      }
      // Logos 原子模板
      if (e.logos) {
        var key = String(e.logos).replace(/\{x\}/g, '§').replace(/\{y\}/g, '§').replace(/\s+/g, '');
        idx.atomMap[key] = { type: 'c', id: e.id };
        var m = /^([A-ZΔΨ][A-Za-z0-9_]*)\s*\(/.exec(String(e.logos));
        if (m) idx.constMap[m[1]] = e.id;
      }
    });
    // 介词 Logos 原子
    Object.keys(LOGOS_PREPS).forEach(function (p) {
      var key = LOGOS_PREPS[p].replace(/\{x\}/g, '§').replace(/\{y\}/g, '§').replace(/\s+/g, '');
      idx.atomMap[key] = { type: 'prep', p: p };
    });
    idx.atomMap[LOGOS_GEN.replace(/\{x\}/g, '§').replace(/\{y\}/g, '§').replace(/\s+/g, '')] = { type: 'gen' };
    // 英文不规则动词映射
    Object.keys(EN_IRREG).forEach(function (pair) {
      var arr = EN_IRREG[pair];
      var id = idx.byId[baseEnVerbId(pair)];
      if (!id) {
        // pair 可能是 id
        if (idx.byId[pair]) pair = idx.byId[pair].nat.en;
      }
    });
    // 英文辅助：用 id 的动词原形生成不规则表（enForms 已由 enVerbForms 使用 EN_IRREG_BY_ID）
    NAT.forEach(function (l) {
      if (l === 'en') return;
      idx.natPhrase[l].sort(function (a, b) { return b.length - a.length; });
    });
    // 英文多词短语 entries
    lex.forEach(function (e) { if (String(e.nat.en || '').indexOf(' ') > 0) idx.natPhrase.en.push(lower(e.nat.en)); });
    idx.natPhrase.en.sort(function (a, b) { return b.length - a.length; });
    // 常用别名（中文儿化 / 简称）
    var XALIAS = { zh: { '源': 'origin', '河流': 'river', '花儿': 'flower', '鸟儿': 'bird', '猫儿': 'cat', '狗儿': 'dog', '飞翔': 'fly', '翱翔': 'fly', '行走': 'walk', '奔跑': 'run' } };
    Object.keys(XALIAS).forEach(function (l) {
      Object.keys(XALIAS[l]).forEach(function (k) {
        var id = XALIAS[l][k]; if (idx.byId[id]) idx.nat[l][k] = { id: id, plural: false };
      });
    });
    // 常见屈折/不规则表面（辅助解析）
    var XNAT = {
      de: { 'wächst': 'grow', 'fliegt': 'fly', 'läuft': 'run', 'schläft': 'sleep', 'spricht': 'speak', 'liest': 'read', 'gibt': 'give', 'nimmt': 'take', 'isst': 'eat', 'sieht': 'see', 'weiß': 'know', 'trägt': 'take', 'steht': 'exist', 'lebt': 'live', 'liebt': 'love', 'will': 'want', 'kann': 'can', 'muss': 'must' },
      ru: { 'растёт': 'grow', 'растут': 'grow', 'идёт': 'go', 'идут': 'go', 'живёт': 'live', 'живут': 'live', 'любит': 'love', 'люблю': 'love', 'видит': 'see', 'вижу': 'see', 'говорит': 'speak', 'говорю': 'speak', 'думает': 'think', 'знает': 'know', 'хочет': 'want', 'даёт': 'give', 'ест': 'eat', 'пьёт': 'drink', 'спит': 'sleep', 'летит': 'fly', 'светит': 'shine', 'цветёт': 'flower', 'течёт': 'flow' },
      ja: { '育ちます': 'grow', '生きています': 'live', '愛しています': 'love', '見ています': 'see', '行きます': 'go', '来ます': 'come', 'あります': 'exist', 'います': 'live' },
      ko: { '사랑해요': 'love', '사랑합니다': 'love', '자라요': 'grow', '자랍니다': 'grow', '살아요': 'live', '가요': 'go', '와요': 'come', '봐요': 'see', '말해요': 'speak', '생각해요': 'think', '알아요': 'know', '좋아해요': 'love' }
    };
    Object.keys(XNAT).forEach(function (l) { Object.keys(XNAT[l]).forEach(function (k) { if (idx.byId[XNAT[l][k]]) idx.nat[l][k] = { id: XNAT[l][k], plural: false }; }); });
    // 功能词索引（优先级高于词典）
    Object.keys(FUNC).forEach(function (l) {
      var F = FUNC[l], m = {};
      function put(w, tok) { if (w) m[lower(w)] = tok; }
      if (l === 'zh') {
        (F.cop || []).forEach(function (w) { put(w, { kind: 'f', f: 'cop' }); });
        (F.gneg || []).forEach(function () {});
        (F.neg || []).forEach(function (w) { put(w, { kind: 'f', f: 'neg' }); });
        (F.prog || []).forEach(function (w) { if (w === '在') put(w, { kind: 'f', f: 'zai' }); else put(w, { kind: 'f', f: 'prog' }); });
        (F.fut || []).forEach(function (w) { put(w, { kind: 'f', f: 'fut' }); });
        (F.past || []).forEach(function (w) { put(w, { kind: 'f', f: 'past' }); });
        (F.perf || []).forEach(function (w) { put(w, { kind: 'f', f: 'perf' }); });
        (F.q || []).forEach(function (w) { put(w, { kind: 'f', f: 'q' }); });
        (F.please || []).forEach(function (w) { put(w, { kind: 'f', f: 'please' }); });
        Object.keys(F.adv || {}).forEach(function (w) { put(w, { kind: 'f', f: 'adv', c: F.adv[w] }); });
        Object.keys(F.prep || {}).forEach(function (w) { put(w, { kind: 'f', f: 'prep', p: F.prep[w] }); });
        Object.keys(F.locsuf || {}).forEach(function (w) { put(w, { kind: 'f', f: 'locsuf', p: F.locsuf[w] }); });
        Object.keys(F.conj || {}).forEach(function (w) { put(w, { kind: 'f', f: 'conj', c: F.conj[w] }); });
        (F.gen || []).forEach(function (w) { put(w, { kind: 'f', f: 'gen' }); });
      } else if (l === 'en') {
        (F.cop || []).forEach(function (w) { put(w, { kind: 'f', f: 'enbe', w: w }); });
        (F.neg || []).forEach(function (w) { put(w, { kind: 'f', f: 'neg' }); });
        (F.fut || []).forEach(function (w) { put(w, { kind: 'f', f: 'fut' }); });
        (F.perf || []).forEach(function (w) { put(w, { kind: 'f', f: 'perf' }); });
        (F.please || []).forEach(function (w) { put(w, { kind: 'f', f: 'please' }); });
        Object.keys(F.adv || {}).forEach(function (w) { put(w, { kind: 'f', f: 'adv', c: F.adv[w] }); });
        Object.keys(F.prep || {}).forEach(function (w) { put(w, { kind: 'f', f: 'prep', p: F.prep[w] }); });
        Object.keys(F.conj || {}).forEach(function (w) { put(w, { kind: 'f', f: 'conj', c: F.conj[w] }); });
        (F.articles || []).forEach(function (w) { put(w, { kind: 'f', f: 'art' }); });
        Object.keys(F.modal || {}).forEach(function (w) { put(w, { kind: 'f', f: 'modal', c: F.modal[w] }); });
        (F.q || []).forEach(function (w) { put(w, { kind: 'f', f: 'q' }); });
      } else if (l === 'ja') {
        Object.keys(F.particles || {}).forEach(function (w) {
          var role = F.particles[w];
          if (role === 'subj') put(w, { kind: 'f', f: 'p_subj' });
          else if (role === 'obj') put(w, { kind: 'f', f: 'p_obj' });
          else if (role === 'gen') put(w, { kind: 'f', f: 'p_gen' });
          else if (role === 'q') put(w, { kind: 'f', f: 'p_q' });
          else if (role === 'also') put(w, { kind: 'f', f: 'adv', c: 'also' });
          else if (role === 'with') put(w, { kind: 'f', f: 'p_with' });
          else if (role === 'and') put(w, { kind: 'f', f: 'npconj', c: 'and' });
          else if (role === 'loc') put(w, { kind: 'f', f: 'p_loc' });
          else put(w, { kind: 'f', f: 'p_prep', p: role });
        });
        (F.cop || []).forEach(function (w) { put(w, { kind: 'f', f: 'cop' }); });
        (F.copNeg || []).forEach(function (w) { put(w, { kind: 'f', f: 'copneg' }); });
        (F.neg || []).forEach(function (w) { put(w, { kind: 'f', f: 'neg' }); });
        (F.prog || []).forEach(function (w) { put(w, { kind: 'f', f: 'prog' }); });
        (F.past || []).forEach(function (w) { put(w, { kind: 'f', f: 'past' }); });
        (F.fut || []).forEach(function (w) { put(w, { kind: 'f', f: 'fut' }); });
        Object.keys(F.adv || {}).forEach(function (w) { put(w, { kind: 'f', f: 'adv', c: F.adv[w] }); });
        Object.keys(F.conj || {}).forEach(function (w) { put(w, { kind: 'f', f: 'conj', c: F.conj[w] }); });
        Object.keys(F.locsuf || {}).forEach(function (w) { put(w, { kind: 'f', f: 'locsuf', p: F.locsuf[w] }); });
      } else if (l === 'ko') {
        Object.keys(F.particles || {}).forEach(function (w) {
          var role = F.particles[w];
          if (role === 'subj') put(w, { kind: 'f', f: 'p_subj' });
          else if (role === 'obj') put(w, { kind: 'f', f: 'p_obj' });
          else if (role === 'gen') put(w, { kind: 'f', f: 'p_gen' });
          else if (role === 'with') put(w, { kind: 'f', f: 'p_with' });
          else if (role === 'also') put(w, { kind: 'f', f: 'adv', c: 'also' });
          else if (role === 'only') put(w, { kind: 'f', f: 'adv', c: 'only' });
          else if (role === 'to' || role === 'from' || role === 'about' || role === 'for') put(w, { kind: 'f', f: 'p_prep', p: role });
          else put(w, { kind: 'f', f: 'p_prep', p: role });
        });
        (F.cop || []).forEach(function (w) { put(w, { kind: 'f', f: 'cop' }); });
        (F.copNeg || []).forEach(function (w) { put(w, { kind: 'f', f: 'copneg' }); });
        (F.neg || []).forEach(function (w) { put(w, { kind: 'f', f: 'neg' }); });
        (F.prog || []).forEach(function (w) { put(w, { kind: 'f', f: 'prog' }); });
        (F.past || []).forEach(function (w) { put(w, { kind: 'f', f: 'past' }); });
        Object.keys(F.adv || {}).forEach(function (w) { put(w, { kind: 'f', f: 'adv', c: F.adv[w] }); });
        Object.keys(F.conj || {}).forEach(function (w) { put(w, { kind: 'f', f: 'conj', c: F.conj[w] }); });
        Object.keys(F.locsuf || {}).forEach(function (w) { put(w, { kind: 'f', f: 'locsuf', p: F.locsuf[w] }); });
      } else {
        var Fx = F;
        (Fx.articles || []).forEach(function (w) { put(w, { kind: 'f', f: 'art' }); });
        (Fx.cop || []).forEach(function (w) { put(w, { kind: 'f', f: 'cop' }); });
        (Fx.neg || []).forEach(function (w) { put(w, { kind: 'f', f: 'neg' }); });
        (Fx.fut || []).forEach(function (w) { put(w, { kind: 'f', f: 'fut' }); });
        Object.keys(Fx.adv || {}).forEach(function (w) { put(w, { kind: 'f', f: 'adv', c: Fx.adv[w] }); });
        Object.keys(Fx.prep || {}).forEach(function (w) { put(w, { kind: 'f', f: 'prep', p: Fx.prep[w] }); });
        Object.keys(Fx.conj || {}).forEach(function (w) { put(w, { kind: 'f', f: 'conj', c: Fx.conj[w] }); });
      }
      idx.funIndex[l] = m;
    });
    // 短语索引
    idx.phrase = {};
    NAT.forEach(function (l) {
      idx.phrase[l] = {};
      DATA.phrases.forEach(function (p) {
        (p.keys[l] || []).forEach(function (k) {
          var key = normPhraseKey(k, l);
          if (key) idx.phrase[l][key] = p;
        });
      });
    });
    IDX = idx;
    return idx;
  }

  function ensure() { if (!IDX) buildIndex(); return IDX; }

  function enPlural(word, id) {
    var w = lower(word);
    var irr = { child: 'children', person: 'people', man: 'men', woman: 'women', fish: 'fish', mouse: 'mice', foot: 'feet', tooth: 'teeth' };
    if (irr[w]) return irr[w];
    if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies';
    if (/(s|x|z|ch|sh)$/.test(w)) return w + 'es';
    if (/(f|fe)$/.test(w)) return w.slice(0, w.endsWith('fe') ? -2 : -1) + 'ves';
    return w + 's';
  }
  // 英文不规则动词：按概念 id 建表；enVerbForms 使用
  var EN_IRREG_BY_ID = {
    be: ['is', 'are', 'was', 'were', 'been', 'being', 'am'],
    have: ['has', 'had', 'having'], do: ['does', 'did', 'done', 'doing'],
    go: ['goes', 'went', 'gone', 'going'], come: ['comes', 'came', 'coming'],
    see: ['sees', 'saw', 'seen', 'seeing'], speak: ['speaks', 'spoke', 'spoken', 'speaking'],
    read: ['reads', 'reading'], write: ['writes', 'wrote', 'written', 'writing'],
    learn: ['learns', 'learned', 'learnt', 'learning'], know: ['knows', 'knew', 'known', 'knowing'],
    think: ['thinks', 'thought', 'thinking'], understand: ['understands', 'understood', 'understanding'],
    love: ['loves', 'loved', 'loving'], want: ['wants', 'wanted', 'wanting'], need: ['needs', 'needed', 'wanting'],
    give: ['gives', 'gave', 'given', 'giving'], take: ['takes', 'took', 'taken', 'taking'],
    make: ['makes', 'made', 'making'], create: ['creates', 'created', 'creating'],
    destroy: ['destroys', 'destroyed', 'destroying'], open: ['opens', 'opened', 'opening'], close: ['closes', 'closed', 'closing'],
    walk: ['walks', 'walked', 'walking'], run: ['runs', 'ran', 'running'], fly: ['flies', 'flew', 'flown', 'flying'],
    eat: ['eats', 'ate', 'eaten', 'eating'], drink: ['drinks', 'drank', 'drunk', 'drinking'],
    sleep: ['sleeps', 'slept', 'sleeping'], work: ['works', 'worked', 'working'], play: ['plays', 'played', 'playing'],
    help: ['helps', 'helped', 'helping'], find: ['finds', 'found', 'finding'], search: ['searches', 'searched', 'searching'],
    wait: ['waits', 'waited', 'waiting'], use: ['uses', 'used', 'using'],
    remember: ['remembers', 'remembered', 'remembering'], forget: ['forgets', 'forgot', 'forgotten', 'forgetting'],
    grow: ['grows', 'grew', 'grown', 'growing'], decay: ['decays', 'decayed', 'decaying'],
    change: ['changes', 'changed', 'changing'], return: ['returns', 'returned', 'returning'],
    move: ['moves', 'moved', 'moving'], flow: ['flows', 'flowed', 'flowing'], shine: ['shines', 'shone', 'shining'],
    live: ['lives', 'lived', 'living'], die: ['dies', 'died', 'dying'], exist: ['exists', 'existed', 'existing'], cycle: ['cycles', 'cycled', 'cycling']
  };
  var EN_IRREG = {};
  function enVerbForms(base, id) {
    var out = [], w = lower(base);
    if (!w) return out;
    var irr = EN_IRREG_BY_ID[id];
    if (irr) out = out.concat(irr.slice());
    else {
      out.push(w + 's');
      if (/e$/.test(w)) out.push(w + 'd', w.slice(0, -1) + 'ing');
      else if (/[^aeiou]y$/.test(w)) out.push(w.slice(0, -1) + 'ied', w + 'ing');
      else out.push(w + 'ed', w + 'ing');
      if (/(t|p|n|g|m)$/.test(w) && /[aeiou][^aeiou]$/.test(w) && w.length <= 4) out.push(w + w.slice(-1) + 'ing');
    }
    return out;
  }
  function baseEnVerbId(pair) { return pair; }

  function normPhraseKey(s, lang) {
    var x = lower(String(s || '')).replace(/[’]/g, "'");
    x = x.replace(/[.!?。！？,，、;；:："'“”‘’]/g, ' ').replace(/\s+/g, ' ').trim();
    if (lang === 'zh' || lang === 'ja' || lang === 'ko') x = x.replace(/\s+/g, '');
    return x;
  }

  // ================================================================ 通用短语 / 解析结构
  function P(c) { return { items: [{ c: c, adj: [], gen: null, plural: false }], conj: 'and' }; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function phraseHead(ph) { return ph && ph.items && ph.items[0] ? ph.items[0].c : null; }
  function emptyClause() {
    return { conj: null, advs: [], neg: false, aspect: null, imp: false, q: false, qword: null, subj: null, verb: null, cop: false, obj: null, predAdj: null, locs: [], modal: null };
  }
  function addUnknown(list, raw) { if (raw && list.indexOf(raw) < 0) list.push(raw); }
  function conceptZh(id) { var I = ensure(); return I.byId[id] ? I.byId[id].nat.zh : id; }
  function conceptEn(id) { var I = ensure(); return I.byId[id] ? I.byId[id].nat.en : id; }

  function matchPhrase(text, lang) {
    var I = ensure();
    var key = normPhraseKey(text, lang);
    return I.phrase[lang] && I.phrase[lang][key] ? I.phrase[lang][key] : null;
  }

  // ================================================================ 分词 & 词形变化
  function spaceWords(text) {
    var arr = String(text || '').match(/[\p{L}\p{N}]+(?:['’][\p{L}]+)?/gu);
    return arr || [];
  }
  function surfaceLookup(lang, w) {
    var I = ensure();
    var lw = lower(w);
    var ftok = I.funIndex[lang] && I.funIndex[lang][lw];
    if (ftok) return Object.assign({ surface: w }, ftok);
    var hit = I.nat[lang] && I.nat[lang][lw];
    if (hit) {
      var e = I.byId[hit.id];
      return { kind: 'c', id: hit.id, pos: e.pos, plural: !!hit.plural, surface: w };
    }
    return null;
  }
  function lookupNatSurface(lang, w, allowMorph) {
    var I = ensure();
    var lw = lower(w);
    var hit = surfaceLookup(lang, lw);
    if (hit) return hit;
    if (!allowMorph) return null;
    if (lang === 'en') {
      // 词形变化
      if (/'s$/.test(lw)) {
        var base = lw.slice(0, -2);
        var hb = surfaceLookup(lang, base);
        if (hb) return hb;
      }
    }
    if (lang === 'ko') {
      var cands = [];
      var endings = ['입니다', '습니다', '합니다', '했습니다', '해요', '했어요', '아요', '어요', '는', '은', '이', '가', '을', '를', '에', '에서', '의', '도', '만', '와', '과', '로', '으로', '부터', '까지', '에게', '한테', '이다', '이에요', '예요', '아니다', '아닙니다'];
      // 直接查已有颗粒（词干+助词）由 tokenizer 先拆分；这里处理谓语变形
      if (/합니다$|습니다$/.test(lw)) { cands.push(lw.replace(/합니다$|습니다$/, '하다')); }
      if (/해요$/.test(lw)) cands.push(lw.replace(/해요$/, '하다'));
      if (/해$/.test(lw)) cands.push(lw.replace(/해$/, '하다'));
      if (/아요$|어요$|여요$/.test(lw)) cands.push(lw.replace(/아요$|어요$|여요$/, '다'));
      if (/습니다$|ㅂ니다$/.test(lw)) cands.push(lw.replace(/습니다$|ㅂ니다$/, '다'));
      if (/었다$|았다$|였다$/.test(lw)) cands.push(lw.replace(/었다$|았다$|였다$/, '다'));
      cands.push(lw + '다');
      for (var i = 0; i < cands.length; i++) {
        var c = surfaceLookup(lang, cands[i]);
        if (c) return c;
      }
    }
    if (lang === 'ja') {
      var jc = [];
      if (/ています$|ている$|てる$/.test(lw)) {
        var s1 = lw.replace(/ています$|ている$|てる$/, '');
        jc.push(s1 + 'つ', s1 + 'う', s1 + 'る', s1 + 'く', s1 + 'ぐ', s1 + 'む', s1 + 'ぶ', s1 + 'す');
      }
      if (/ます$/.test(lw)) {
        var s2 = lw.replace(/ます$/, '');
        jc.push(s2 + 'う', s2 + 'く', s2 + 'ぐ', s2 + 'す', s2 + 'つ', s2 + 'ぬ', s2 + 'ぶ', s2 + 'む', s2 + 'る');
      }
      if (/ました$|ません$|ない$/.test(lw)) {
        var s3 = lw.replace(/ました$|ません$|ない$/, '');
        jc.push(s3 + 'う', s3 + 'く', s3 + 'ぐ', s3 + 'す', s3 + 'つ', s3 + 'ぬ', s3 + 'ぶ', s3 + 'む', s3 + 'る');
      }
      for (var j = 0; j < jc.length; j++) {
        var jh = surfaceLookup(lang, jc[j]);
        if (jh) return jh;
      }
    }
    if (lang === 'fr' || lang === 'de' || lang === 'es' || lang === 'ru') {
      // 动词词干匹配
      var stems = genVerbStems(lang);
      for (var k = 0; k < stems.length; k++) {
        var st = stems[k];
        if (lw.length > st.stem.length && lw.indexOf(st.stem) === 0) {
          var rest = lw.slice(st.stem.length);
          if (rest.length <= 4) {
            var e = IDX.byId[st.id];
            return { kind: 'c', id: st.id, pos: e.pos, surface: w, fuzzy: true };
          }
        }
      }
    }
    return null;
  }
  var _vstems = {};
  function genVerbStems(lang) {
    if (_vstems[lang]) return _vstems[lang];
    var I = ensure(), arr = [];
    I.lex.forEach(function (e) {
      if (e.pos !== 'v') return;
      var f = lower(e.nat[lang] || '');
      if (!f || /\s/.test(f)) return;
      var stem = f;
      if (lang === 'fr') stem = f.replace(/(er|ir|re)$/, '');
      else if (lang === 'es') stem = f.replace(/(ar|er|ir)$/, '');
      else if (lang === 'de') stem = f.replace(/(en|n)$/, '');
      else if (lang === 'ru') stem = f.replace(/(ть|ться|ти)$/, '');
      if (stem.length >= 3) arr.push({ stem: stem, id: e.id });
    });
    arr.sort(function (a, b) { return b.stem.length - a.stem.length; });
    _vstems[lang] = arr;
    return arr;
  }

  function tokenizeZh(text) {
    var I = ensure();
    var words = [];
    // 收集所有表面（词典 + 功能词），长词优先
    if (!tokenizeZh.cache) {
      var keys = {};
      Object.keys(I.nat.zh).forEach(function (k) { keys[k] = 1; });
      Object.keys(I.funIndex.zh || {}).forEach(function (k) { keys[k] = 1; });
      tokenizeZh.cache = Object.keys(keys).sort(function (a, b) { return b.length - a.length; });
    }
    var list = tokenizeZh.cache;
    var s = String(text || '');
    var i = 0;
    while (i < s.length) {
      var ch = s.charAt(i);
      if (/\s/.test(ch)) { i++; continue; }
      if (/[，,。.！!？?；;：:、]/.test(ch)) { words.push({ punct: ch }); i++; continue; }
      // 3.7：数词后的量词（三个 / 三棵 / 三只…）跳过，数词信息保留在数词词条上
      if (words.length && words[words.length - 1].kind === 'c' && words[words.length - 1].pos === 'num'
          && '个只棵本张条件位名头朵片座台辆杯碗双群把支根块份场封首幅颗粒'.indexOf(ch) >= 0) { i++; continue; }
      // 优先取最长匹配（最多 6 字）
      var found = null;
      for (var len = Math.min(6, s.length - i); len >= 1; len--) {
        var sub = s.substr(i, len);
        // 功能词优先
        var ft = I.funIndex.zh[sub];
        if (sub === '在') { found = { surface: '在', kind: 'f', f: 'zai' }; break; }
        if (ft) { found = Object.assign({ surface: sub }, ft); break; }
        var hit = I.nat.zh[sub];
        if (hit) { var e = I.byId[hit.id]; found = { kind: 'c', id: hit.id, pos: e.pos, surface: sub }; break; }
      }
      if (found) { words.push(found); i += found.surface.length; }
      else { words.push({ kind: 'unk', surface: ch }); i++; }
    }
    return mergeUnknowns(words);
  }
  function mergeUnknowns(arr) {
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var t = arr[i];
      if (t && t.kind === 'unk' && out.length && out[out.length - 1].kind === 'unk') {
        out[out.length - 1].surface += t.surface;
      } else out.push(t);
    }
    return out;
  }
  function tokenizeSpaced(text, lang) {
    var I = ensure();
    var raw = spaceWords(text);
    var out = [];
    var phrases = I.natPhrase[lang] || [];
    for (var i = 0; i < raw.length; i++) {
      if (lang === 'fr') {
        // 法语省音：l'arbre, d'eau, j'aime
        var w0 = raw[i];
        var m0 = /^([ldjmnstcq])['’](.+)$/i.exec(w0);
        if (m0) {
          var pre = lower(m0[1]);
          if (pre === 'l') { out.push({ kind: 'f', f: 'art', surface: w0 }); }
          else if (pre === 'd') { out.push({ kind: 'f', f: 'prep', p: 'from', surface: w0, genMaybe: true }); }
          else if (pre === 'j') { out.push({ kind: 'c', id: 'i', pos: 'pron', surface: 'je' }); }
          else if (pre === 'n') { out.push({ kind: 'f', f: 'neg', surface: w0 }); }
          else if (pre === 's') { out.push({ kind: 'c', id: 'i', pos: 'pron', surface: 'se' }); }
          raw.splice(i + 1, 0, m0[2]);
          continue;
        }
      }
      if (lang === 'ko') {
        // 韩语：词干+助词黏着，拆出助词
        var tok = raw[i];
        var hit0 = surfaceLookup('ko', tok);
        if (hit0) { out.push(hit0); continue; }
        var parts = ['에서', '에게', '한테', '부터', '까지', '으로', '이다', '입니다', '이에요', '예요', '아니다', '아닙니다', '은', '는', '이', '가', '을', '를', '의', '에', '도', '만', '와', '과', '로'];
        var detached = false;
        for (var pi = 0; pi < parts.length; pi++) {
          var pt = parts[pi];
          if (tok.length > pt.length && tok.slice(-pt.length) === pt) {
            var stem = tok.slice(0, -pt.length);
            var hs = lookupNatSurface('ko', stem, true);
            if (hs && hs.kind === 'c') {
              out.push(hs);
              var fp = (I.funIndex.ko || {})[pt];
              if (fp) out.push(Object.assign({ surface: pt }, fp));
              else if (pt === '에') out.push({ kind: 'f', f: 'p_prep', p: 'in', surface: pt });
              detached = true;
              break;
            }
          }
        }
        if (detached) continue;
        var hv = lookupNatSurface('ko', tok, true);
        if (hv) { out.push(hv); continue; }
        out.push({ kind: 'unk', surface: tok });
        continue;
      }
      // 多词词条（en/fr/de/es/ru/...）最长 3 词
      var matched = null, used = 1;
      for (var n = Math.min(3, raw.length - i); n >= 2; n--) {
        var joined = raw.slice(i, i + n).join(' ');
        if (phrases.indexOf(lower(joined)) >= 0) {
          var h = surfaceLookup(lang, joined) || lookupNatSurface(lang, joined, true);
          if (h) { matched = h; used = n; break; }
          // 多词功能词（如 in front of / près de / près de）未单独建表，跳过
        }
      }
      if (matched) { out.push(matched); i += used - 1; continue; }
      var w = raw[i];
      if (lang === 'en' && /n['’]t$/.test(lower(w))) {
        var base = lower(w).replace(/n['’]t$/, '');
        var expanded = { ca: 'can', wo: 'will', ai: 'is', do: 'do', does: 'does', did: 'did', is: 'is', are: 'are', was: 'was', were: 'were', has: 'has', have: 'have', had: 'had', would: 'would', could: 'could', should: 'should', must: 'must' };
        var neg = surfaceLookup('en', 'not');
        if (base === 'ca') { out.push({ kind: 'f', f: 'modal', c: 'can', surface: 'can' }); out.push(neg); }
        else if (base === 'wo') { out.push({ kind: 'f', f: 'fut', surface: 'will' }); out.push(neg); }
        else {
          var b2 = expanded[base] || base;
          if (b2 === 'is' || b2 === 'are' || b2 === 'was' || b2 === 'were') {
            out.push({ kind: 'f', f: 'enbe', w: b2, surface: b2 }); out.push(neg);
          } else if (b2 === 'do' || b2 === 'does' || b2 === 'did') {
            out.push({ kind: 'f', f: 'endo', w: b2, surface: b2 }); out.push(neg);
          } else if (b2 === 'will') { out.push({ kind: 'f', f: 'fut', surface: 'will' }); out.push(neg); }
          else if (b2 === 'have' || b2 === 'has' || b2 === 'had') { out.push({ kind: 'f', f: 'perf', surface: b2 }); out.push(neg); }
          else { out.push({ kind: 'f', f: 'endo', w: 'do', surface: 'do' }); out.push(neg); }
        }
        continue;
      }
      if (lang === 'en' && /['’]s$/.test(lower(w))) {
        var stem2 = lower(w).replace(/['’]s$/, '');
        var hstem = surfaceLookup('en', stem2);
        if (hstem && hstem.kind === 'c' && (hstem.pos === 'pron' || stem2 === 'it' || stem2 === 'that' || stem2 === 'what' || stem2 === 'he' || stem2 === 'she')) {
          out.push(hstem);
          out.push({ kind: 'f', f: 'enbe', w: 'is', surface: "'s" });
        } else if (hstem) {
          out.push(hstem);
          out.push({ kind: 'f', f: 'npgen', surface: "'s" });
        } else {
          var hv2 = lookupNatSurface('en', w, true);
          out.push(hv2 || { kind: 'unk', surface: w });
        }
        continue;
      }
      // 英语缩写（I'm / you're / we've / they'll / it's 等）
      if (lang === 'en') {
        var lw = lower(w);
        var expand = { "i'm": ['i', 'am'], "you're": ['you', 'are'], "we're": ['we', 'are'], "they're": ['they', 'are'], "he's": ['he', 'is'], "she's": ['she', 'is'], "it's": ['it', 'is'],
          "i've": ['i', 'have'], "you've": ['you', 'have'], "we've": ['we', 'have'], "they've": ['they', 'have'], "i'll": ['i', 'will'], "you'll": ['you', 'will'], "he'll": ['he', 'will'], "she'll": ['she', 'will'], "we'll": ['we', 'will'], "they'll": ['they', 'will'], "can't": ['can', 'not'], "won't": ['will', 'not'], "don't": ['do', 'not'], "doesn't": ['does', 'not'], "didn't": ['did', 'not'], "isn't": ['is', 'not'], "aren't": ['are', 'not'], "wasn't": ['was', 'not'], "weren't": ['were', 'not'], "haven't": ['have', 'not'], "hasn't": ['has', 'not'], "hadn't": ['had', 'not'], "wouldn't": ['would', 'not'], "couldn't": ['could', 'not'], "shouldn't": ['should', 'not'], "mustn't": ['must', 'not'] };
        if (expand[lw]) {
          expand[lw].forEach(function (piece) {
            var hh = surfaceLookup('en', piece) || lookupNatSurface('en', piece, true);
            if (hh) out.push(hh); else out.push({ kind: 'unk', surface: piece });
          });
          continue;
        }
      }
      var hh2 = lookupNatSurface(lang, w, true);
      out.push(hh2 || { kind: 'unk', surface: w });
    }
    return out;
  }
  function tokenizeJa(text) {
    var I = ensure();
    if (!tokenizeJa.cache) {
      var keys = {};
      Object.keys(I.nat.ja).forEach(function (k) { keys[k] = 1; });
      Object.keys(I.funIndex.ja || {}).forEach(function (k) { keys[k] = 1; });
      tokenizeJa.cache = Object.keys(keys).sort(function (a, b) { return b.length - a.length; });
    }
    var list = tokenizeJa.cache;
    var s = String(text || ''), i = 0, out = [];
    while (i < s.length) {
      var ch = s.charAt(i);
      if (/\s/.test(ch)) { i++; continue; }
      if (/[、。！？!?.,]/.test(ch)) { out.push({ punct: ch }); i++; continue; }
      var found = null;
      for (var len = Math.min(6, s.length - i); len >= 1; len--) {
        var sub = s.substr(i, len);
        var ft = I.funIndex.ja[sub];
        if (ft) { found = Object.assign({ surface: sub }, ft); break; }
        var hit = I.nat.ja[sub];
        if (hit) { var e = I.byId[hit.id]; found = { kind: 'c', id: hit.id, pos: e.pos, surface: sub }; break; }
      }
      if (found) { out.push(found); i += found.surface.length; }
      else { out.push({ kind: 'unk', surface: ch }); i++; }
    }
    return mergeUnknowns(out);
  }

  // ================================================================ 解析工具（自然语言）
  function splitSentences(text) {
    var parts = String(text || '').replace(/\r/g, '').split(/(?<=[.!?。！？])|\n+/);
    return parts.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function isPunctToken(t) { return t && t.punct; }
  function isConcept(t, pos) { return t && t.kind === 'c' && (!pos || t.pos === pos); }
  function isF(t, f) { return t && t.kind === 'f' && t.f === f; }
  function isAdvToken(t) { return t && ((t.kind === 'c' && t.pos === 'adv') || isF(t, 'adv')); }
  function advOf(t) {
    if (t.kind === 'c' && t.pos === 'adv') return t.id;
    if (isF(t, 'adv')) return t.c;
    return null;
  }
  function parseNP(tokens, lang, order, unknown) {
    // 解析名词短语：形容词 + 名词 + 属格 + 并列（and/or）
    var F = FUNC[lang] || {};
    var genWords = F.gen || [];
    var hasOf = lang === 'en' || lang === 'fr' || lang === 'de' || lang === 'es';
    var items = [], cur = null, pendingAdj = [], pendingGen = null, pendingPlural = false, pendingNum = null;
    var coord = null;
    function flush() {
      if (cur) { items.push(cur); cur = null; }
    }
    var ts = tokens.slice();
    // 处理 属格：中文/日文 “A 的 B” 先切分
    function splitGen(ts0) {
      for (var i = 0; i < ts0.length; i++) {
        var t = ts0[i];
        if (isF(t, 'gen') || isF(t, 'npgen') || (lang === 'fr' && isF(t, 'prep') && t.genMaybe)) {
          var left = ts0.slice(0, i).filter(function (x) { return !isF(x, 'art'); });
          var right = ts0.slice(i + 1).filter(function (x) { return !isF(x, 'art'); });
          if (!left.length || !right.length) continue;
          if (order === 'pre') {
            var genPh = parseNP(left, lang, order, unknown);
            var rightPh = parseNP(right, lang, order, unknown);
            if (genPh && rightPh && rightPh.items && rightPh.items.length) {
              return { items: rightPh.items.map(function (it) { var c = clone(it); if (!c.gen) c.gen = genPh; return c; }), conj: 'and' };
            }
          } else {
            var phA = parseNP(left, lang, order, unknown);
            var phB = parseNP(right, lang, order, unknown);
            if (phA && phA.items && phA.items.length) { if (!phA.items[0].gen) phA.items[0].gen = phB; return phA; }
          }
        }
      }
      return null;
    }
    var gres = splitGen(ts);
    if (gres) return gres;
    // 英文 "of" 属格（短语内已被拆分出的 prep of）: N of NP
    if (hasOf) {
      for (var k = 0; k < ts.length; k++) {
        if (isF(ts[k], 'prep') && ts[k].p === 'of') {
          var lft = ts.slice(0, k).filter(function (x) { return !isF(x, 'art'); });
          var rgt = ts.slice(k + 1).filter(function (x) { return !isF(x, 'art'); });
          if (lft.length && rgt.length) {
            var phL = parseNP(lft, lang, order, unknown);
            var phR = parseNP(rgt, lang, order, unknown);
            if (phL.items.length && !phL.items[0].gen) phL.items[0].gen = phR;
            return phL;
          }
        }
      }
    }
    var i = 0;
    function ensureCur(c) {
      if (!cur) cur = { c: c, adj: [], gen: null, plural: false, num: null };
      return cur;
    }
    while (i < ts.length) {
      var t = ts[i++];
      if (!t) continue;
      if (!t.kind && !t.punct) continue;
      if (isF(t, 'art')) continue;
      if (isF(t, 'gen') || isF(t, 'npgen')) continue;
      if (isF(t, 'prep') && t.p === 'of') continue;
      if (isF(t, 'npconj')) { coord = t.c || 'and'; flush(); continue; }
      if (isF(t, 'conj') && (t.c === 'and' || t.c === 'or')) { coord = t.c; flush(); continue; }
      if (isAdvToken(t)) continue; // adv 由外部处理
      if (isConcept(t, 'a')) { pendingAdj.push(t.id); continue; }
      if (isConcept(t, 'num')) { pendingNum = t.id; continue; }
      if (isConcept(t) && (t.pos === 'n' || t.pos === 'pron')) {
        var item = { c: t.id, adj: pendingAdj.slice(), gen: null, plural: !!t.plural, num: pendingNum };
        pendingAdj = []; pendingNum = null;
        // 紧邻的英文所有格代词/名词 ('s)：my/your 已在词典别名中映射为 pron + 需要识别
        cur = item;
        if (t.pos === 'pron' && i < ts.length && isConcept(ts[i], 'n')) {
          // “my name”：把代词作为后面名词的属格
          cur = { c: ts[i].id, adj: [], gen: P(t.id), plural: !!ts[i].plural, num: null };
          i++;
        }
        continue;
      }
      if (t.kind === 'unk') { addUnknown(unknown, t.surface); continue; }
      // 其他 token 忽略
    }
    if (pendingAdj.length && cur) cur.adj = cur.adj.concat(pendingAdj);
    flush();
    if (!items.length) return null;
    return { items: items, conj: coord || 'and' };
  }
  function phraseHasContent(ph) { return !!(ph && ph.items && ph.items.length); }

  // 将带 preps 的 token 列表拆成 PPs 与剩余 tokens；返回 {locs, rest, unknowns}
  function extractPPs(tokens, lang, opts) {
    var F = FUNC[lang] || {};
    var locs = [], rest = [], unknown = [];
    var i = 0;
    while (i < tokens.length) {
      var t = tokens[i];
      if (isF(t, 'prep')) {
        // of/du/de 属格留给 NP
        if (t.p === 'of' || (t.genMaybe)) { rest.push(t); i++; continue; }
        var p = t.p;
        // 收集 NP 直到下一个 prep/verb/cop/conj/neg/aux/q/locsuf/adv? 允许 adj/noun/pron/num/gen/art/npgen
        var npToks = [];
        var j = i + 1;
        var stop = false;
        while (j < tokens.length) {
          var tj = tokens[j];
          if (!tj) { j++; continue; }
          if (isF(tj, 'prep') || isF(tj, 'neg') || isF(tj, 'cop') || isF(tj, 'fut') || isF(tj, 'perf') || isF(tj, 'past') || isF(tj, 'perf') ||
            (isF(tj, 'conj') && !(tj.c === 'and' || tj.c === 'or')) || isF(tj, 'q') || isF(tj, 'zai') || isF(tj, 'endo') || isF(tj, 'enbe') || isF(tj, 'modal')) { stop = true; }
          if (tj.kind === 'c' && tj.pos === 'v' && j > i + 1) { stop = true; }
          if (tj.kind === 'c' && tj.pos === 'v' && j <= i + 1 && npToks.length) { stop = true; }
          if (stop) break;
          if (isF(tj, 'locsuf')) { j++; continue; }
          if (isAdvToken(tj)) { j++; continue; }
          npToks.push(tj);
          j++;
        }
        var ph = parseNP(npToks, lang, 'post', unknown);
        if (ph && ph.items.length) locs.push({ p: p, ph: ph });
        else { npToks.forEach(function (x) { if (x.kind === 'unk') addUnknown(unknown, x.surface); }); rest = rest.concat(npToks); }
        i = j;
        continue;
      }
      rest.push(t); i++;
    }
    return { locs: locs, rest: rest, unknown: unknown };
  }

  // 处理中文“在 + NP + 方位词”
  function extractZhLocs(tokens, unknown) {
    var locs = [], rest = [];
    var i = 0;
    while (i < tokens.length) {
      var t = tokens[i];
      if (isF(t, 'zai')) {
        // 判断后面是否直接是 adv/verb → 进行态助词
        var look = i + 1;
        while (look < tokens.length && isAdvToken(tokens[look])) look++;
        if (look < tokens.length && tokens[look].kind === 'c' && tokens[look].pos === 'v') {
          rest.push({ kind: 'f', f: 'prog', surface: '在' });
          i++;
          continue;
        }
        // 在 + NP (+ locsuf)
        var np = [], j = i + 1, p = 'in';
        while (j < tokens.length) {
          var tj = tokens[j];
          if (isF(tj, 'locsuf')) { p = tj.p; j++; break; }
          if (!tj || isF(tj, 'prep') || isF(tj, 'cop') || isF(tj, 'neg') || isF(tj, 'q') || (isF(tj, 'conj')) || (tj.kind === 'c' && tj.pos === 'v')) break;
          if (isAdvToken(tj)) { j++; continue; }
          np.push(tj); j++;
        }
        var ph = parseNP(np, 'zh', 'pre', unknown);
        if (ph && ph.items.length) locs.push({ p: p, ph: ph });
        i = j;
        continue;
      }
      if (isF(t, 'prep')) {
        // 中文介词（和/与 已在 funIndex 里可能被标为 prep? 我们没放入）
        var np2 = [], k = i + 1;
        while (k < tokens.length) {
          var tk = tokens[k];
          if (!tk || isF(tk, 'prep') || isF(tk, 'cop') || isF(tk, 'neg') || isF(tk, 'q') || isF(tk, 'conj') || isF(tk, 'zai') || (tk.kind === 'c' && tk.pos === 'v')) break;
          if (isAdvToken(tk)) { k++; continue; }
          np2.push(tk); k++;
        }
        var ph2 = parseNP(np2, 'zh', 'pre', unknown);
        if (ph2 && ph2.items.length) locs.push({ p: t.p, ph: ph2 });
        i = k;
        continue;
      }
      rest.push(t); i++;
    }
    return { locs: locs, rest: rest };
  }

  // ================================================================ 中文解析
  function parseZhSentence(text) {
    var unknown = [];
    var tokens = tokenizeZh(text).filter(function (t) { return !t.punct; });
    var q = /[?？]\s*$/.test(text);
    // 去掉标点后再去尾部语气词
    while (tokens.length && isF(tokens[tokens.length - 1], 'q')) { q = true; tokens.pop(); }
    // 按标点恢复（句号等已过滤）—— 处理请
    var please = false;
    if (tokens.length && isF(tokens[0], 'please')) { please = true; tokens.shift(); }
    var clauses = [];
    // 先切分句间连词（如果前后都有动词/形容词/是）
    var segments = [{ conj: null, toks: [] }];
    tokens.forEach(function (t) {
      if (isF(t, 'conj') && (t.c === 'and' || t.c === 'or' || t.c === 'but' || t.c === 'so' || t.c === 'if' || t.c === 'when')) {
        // 只在句首或已有谓语时切分；否则留给 NP 并列
        var hasPred = segments[segments.length - 1].toks.some(function (x) { return (x.kind === 'c' && (x.pos === 'v' || x.pos === 'a')) || isF(x, 'cop'); });
        if (hasPred || t.c === 'but' || t.c === 'so' || t.c === 'if' || t.c === 'when') {
          segments.push({ conj: t.c, toks: [] });
          return;
        }
        // NP-level conjunction
        segments[segments.length - 1].toks.push({ kind: 'f', f: 'npconj', c: t.c });
        return;
      }
      segments[segments.length - 1].toks.push(t);
    });
    segments.forEach(function (seg, si) {
      var cl = emptyClause();
      cl.conj = seg.conj;
      if (si === 0 && please) cl.advs.push('please');
      var ex = extractZhLocs(seg.toks, unknown);
      var rest = ex.rest;
      cl.locs = ex.locs;
      // 抽取 adv / neg / aspect / cop / verb
      var kept = [];
      rest.forEach(function (t) {
        if (isAdvToken(t)) { cl.advs.push(advOf(t)); return; }
        if (isF(t, 'neg')) { cl.neg = true; return; }
        if (isF(t, 'prog')) { cl.aspect = 'prog'; return; }
        if (isF(t, 'fut')) { cl.aspect = 'fut'; return; }
        if (isF(t, 'past')) { cl.aspect = 'past'; return; }
        if (isF(t, 'perf')) { cl.aspect = 'perf'; return; }
        if (isF(t, 'art')) return;
        kept.push(t);
      });
      var copIdx = -1, verbIdx = -1;
      for (var i = 0; i < kept.length; i++) {
        if (isF(kept[i], 'cop') && copIdx < 0) copIdx = i;
        if (kept[i].kind === 'c' && kept[i].pos === 'v' && verbIdx < 0 && (copIdx < 0 || i < copIdx)) verbIdx = i;
      }
      if (verbIdx >= 0 && copIdx >= 0 && verbIdx > copIdx) verbIdx = -1;
      if (copIdx >= 0) {
        cl.cop = true;
        cl.subj = parseNP(kept.slice(0, copIdx), 'zh', 'pre', unknown);
        var predToks = kept.slice(copIdx + 1);
        var adjIdx = -1;
        for (var a = 0; a < predToks.length; a++) if (predToks[a].kind === 'c' && predToks[a].pos === 'a') { adjIdx = a; break; }
        if (adjIdx >= 0 && predToks.length === 1) cl.predAdj = predToks[adjIdx].id;
        else cl.obj = parseNP(predToks, 'zh', 'pre', unknown);
        if (!cl.obj && adjIdx >= 0) cl.predAdj = predToks[adjIdx].id;
      } else if (verbIdx >= 0) {
        cl.verb = kept[verbIdx].id;
        cl.subj = parseNP(kept.slice(0, verbIdx), 'zh', 'pre', unknown);
        cl.obj = parseNP(kept.slice(verbIdx + 1), 'zh', 'pre', unknown);
        if (!cl.subj) { cl.imp = true; cl.obj = parseNP(kept.slice(verbIdx + 1), 'zh', 'pre', unknown); }
      } else {
        // 形容词谓语句 / 名词谓语句
        var ai = -1;
        for (var k = 0; k < kept.length; k++) if (kept[k].kind === 'c' && kept[k].pos === 'a') { ai = k; break; }
        if (ai >= 0) {
          cl.predAdj = kept[ai].id;
          var before = kept.slice(0, ai).concat(kept.slice(ai + 1).filter(function (x) { return false; }));
          // 去掉 other adjectives? 简化
          cl.subj = parseNP(kept.slice(0, ai), 'zh', 'pre', unknown);
          if (!cl.subj) { cl.imp = true; }
        } else {
          var np = parseNP(kept, 'zh', 'pre', unknown);
          if (np) cl.subj = np;
        }
        if (!cl.verb && !cl.cop && !cl.predAdj && !cl.subj) {
          kept.forEach(function (t) { if (t.kind === 'unk') addUnknown(unknown, t.surface); });
        }
      }
      if (q) cl.q = true;
      // 中文 "吗" 已去除；wh 词暂作为普通主语/宾语；检测 什么/谁 作 qword
      clauses.push(cl);
    });
    return { clauses: clauses, unknown: unknown };
  }

  // ================================================================ 英文解析
  function parseEnSentence(text) {
    var unknown = [];
    var tokens = tokenizeSpaced(text, 'en');
    var q = /[?？]\s*$/.test(text);
    tokens = tokens.filter(function (t) { return !t.punct; });
    // 去掉句首 please
    var please = false;
    if (tokens.length && isF(tokens[0], 'please')) { please = true; tokens.shift(); }
    // 按连词切分句（只切 and/or/but/so/if/when 且前面已有动词或句首）
    var segments = [{ conj: null, toks: [] }];
    tokens.forEach(function (t) {
      if (isF(t, 'conj') && (t.c === 'and' || t.c === 'or' || t.c === 'but' || t.c === 'so' || t.c === 'if' || t.c === 'when')) {
        var cur = segments[segments.length - 1].toks;
        var hasVerb = cur.some(function (x) { return (x.kind === 'c' && x.pos === 'v') || isF(x, 'enbe') || isF(x, 'endo'); });
        if (hasVerb || t.c === 'but' || t.c === 'so' || t.c === 'if' || t.c === 'when') { segments.push({ conj: t.c, toks: [] }); return; }
        cur.push({ kind: 'f', f: 'npconj', c: t.c });
        return;
      }
      segments[segments.length - 1].toks.push(t);
    });
    var clauses = [];
    segments.forEach(function (seg, si) {
      var cl = emptyClause();
      cl.conj = seg.conj;
      if (si === 0 && please) cl.advs.push('please');
      var ts = seg.toks;
      // wh 词
      if (ts.length && ts[0].kind === 'c' && ts[0].pos === 'pron' && (ts[0].id === 'what' || ts[0].id === 'who')) {
        cl.qword = ts[0].id; cl.q = true; ts = ts.slice(1);
      }
      // 句首助动词（一般疑问 / wh）
      var front = [];
      var idx = 0;
      while (idx < ts.length && (isAdvToken(ts[idx]))) { cl.advs.push(advOf(ts[idx])); idx++; }
      var afterAdv = idx;
      while (idx < ts.length) {
        var t = ts[idx];
        if (isF(t, 'enbe') || isF(t, 'endo') || isF(t, 'fut') || isF(t, 'perf') || isF(t, 'modal') || isF(t, 'neg')) {
          front.push(t); idx++;
        } else break;
      }
      var frontIsAux = front.length > 0;
      if (frontIsAux) {
        q = true;
        // 如果只是 "I am ..." 开头则不是一般疑问句：front 前若没有主语？英文陈述句主语在前，因此这里 tokens 以 aux 开头 = 疑问或祈使 (do not ...!)
        // 若后面没有主语且是 do/not + verb → 祈使否定
        var nextAfter = ts[idx];
        var hasSubjAhead = nextAfter && ((nextAfter.kind === 'c' && (nextAfter.pos === 'n' || nextAfter.pos === 'pron')) || isF(nextAfter, 'art'));
        if (front.some(function (x) { return isF(x, 'endo'); }) && !hasSubjAhead) {
          // Do not ... / Don't ... → 否定祈使
          cl.imp = true; cl.q = false;
          front.forEach(function (x) { if (isF(x, 'neg')) cl.neg = true; });
          // 剩余 tokens 从 verb 开始
        }
      }
      var tsBody = ts;
      var subjTokens = [], verbTokens = [];
      if (frontIsAux && !cl.imp) {
        // 疑问句：助动词已在前，主语在 idx.. 到下一个动词之前
        var bidx = idx;
        while (bidx < ts.length) {
          var bt = ts[bidx];
          if ((bt.kind === 'c' && bt.pos === 'v') || (bt.kind === 'c' && bt.pos === 'a')) break;
          if (isF(bt, 'enbe') || isF(bt, 'endo') || isF(bt, 'fut') || isF(bt, 'perf') || isF(bt, 'modal') || isF(bt, 'neg')) break;
          subjTokens.push(bt); bidx++;
        }
        tsBody = ts.slice(idx);
        // 若 front 中包含 copula 且没有主谓后续动词（What is your name? → 剩余全是主语）
        var hasVerbLater = ts.slice(bidx).some(function (x) { return (x.kind === 'c' && x.pos === 'v'); });
        if (cl.qword && front.some(function (x) { return isF(x, 'enbe'); }) && !hasVerbLater) {
          subjTokens = ts.slice(idx);
          tsBody = [];
        }
      } else if (!cl.imp) {
        // 陈述句：主语直到第一个动词/助动词/系动词/形容词（无动词时）
        var sidx = 0;
        // 先分离主语中的 adv? 开头 adv 已处理；主语内部的 adv 省略
        while (sidx < ts.length) {
          var st = ts[sidx];
          if ((st.kind === 'c' && st.pos === 'v') || isF(st, 'enbe') || isF(st, 'endo') || isF(st, 'fut') || isF(st, 'perf') || isF(st, 'modal') || isF(st, 'neg')) break;
          if (st.kind === 'unk') break;
          subjTokens.push(st); sidx++;
        }
        tsBody = ts.slice(sidx);
      } else {
        // 祈使：tsBody 从开头开始（可能以 adv/please/neg 开头）
        tsBody = ts.slice(sidx);
      }
      // 解析 front + body 的助动词/主要动词
      var aux = front.slice();
      var body2 = [], verbTok = null;
      var body = tsBody.slice();
      var skippedAdvBody = [];
      // 处理句首/正文助动词
      var bi = 0;
      while (bi < body.length) {
        var b = body[bi];
        if (isF(b, 'neg')) { cl.neg = true; bi++; continue; }
        if (isAdvToken(b)) { cl.advs.push(advOf(b)); bi++; continue; }
        if (isF(b, 'fut') || isF(b, 'perf') || isF(b, 'modal') || isF(b, 'enbe') || isF(b, 'endo')) { aux.push(b); bi++; continue; }
        break;
      }
      // 合并 front 助动词语义
      var beAux = aux.some(function (x) { return isF(x, 'enbe'); });
      var haveAux = aux.some(function (x) { return isF(x, 'perf'); });
      var futAux = aux.some(function (x) { return isF(x, 'fut'); });
      var doAux = aux.some(function (x) { return isF(x, 'endo'); });
      var modalAux = aux.filter(function (x) { return isF(x, 'modal'); })[0];
      if (aux.some(function (x) { return isF(x, 'neg'); })) cl.neg = true;
      if (futAux) cl.aspect = 'fut';
      // 找主要动词（从 bi 起）
      var mainTok = body[bi] || null;
      var afterMain = body.slice(bi);
      if (mainTok && mainTok.kind === 'c' && mainTok.pos === 'v') {
        verbTok = mainTok;
        afterMain = body.slice(bi + 1);
        if (beAux) cl.aspect = 'prog';
        else if (haveAux) cl.aspect = 'perf';
        else if (futAux) cl.aspect = 'fut';
        // 过去式 / 第三人称 -s 暂只用于主谓（忽略）
      } else if (mainTok && mainTok.kind === 'c' && mainTok.pos === 'a' && !beAux) {
        // 祈使/陈述形容词谓语句（"Good morning" 由短语库处理）
        cl.predAdj = mainTok.id; afterMain = body.slice(bi + 1);
      } else {
        verbTok = null;
        afterMain = body.slice(bi);
      }
      // 处理系动词 + 表语
      var passiveBe = beAux && !verbTok;
      if (beAux && verbTok && cl.aspect !== 'prog') cl.aspect = 'prog';
      if (!verbTok) {
        if (beAux) {
          cl.cop = true;
          cl.q = cl.q || (frontIsAux && !cl.imp);
        } else if (doAux) {
          // do 作为实义动词 "do" 不在词表则忽略
          cl.cop = false;
        }
      }
      // 主语短语
      if (subjTokens.length && !cl.imp) {
        var keepSubj = subjTokens.filter(function (t) { if (isAdvToken(t)) { cl.advs.push(advOf(t)); return false; } return true; });
        cl.subj = parseNP(keepSubj, 'en', 'post', unknown);
      }
      // 英文动词 enprep：搜索/等待 等 search for / wait for 把 for NP 当宾语
      if (verbTok && verbTok.id && IDX.byId[verbTok.id] && IDX.byId[verbTok.id].enprep) {
        var ep = IDX.byId[verbTok.id].enprep;
        var epi = -1;
        for (var e0 = 0; e0 < afterMain.length; e0++) if (isF(afterMain[e0], 'prep') && afterMain[e0].p === ep) { epi = e0; break; }
        if (epi === 0) afterMain = afterMain.slice(1);
      }
      // 提取 PP 和剩余部分
      var ex = extractPPs(afterMain, 'en', {});
      cl.locs = ex.locs;
      ex.unknown.forEach(function (u) { addUnknown(unknown, u); });
      var rem = ex.rest;
      // rem 中可能还有 adv
      rem.forEach(function () {});
      if (verbTok) {
        cl.verb = verbTok.id;
        // 若 rem 是系动词 be + 表语? 已处理；否则 rem -> obj / predAdj
        var objToks = rem.filter(function (t) { return !isF(t, 'art'); });
        if (cl.cop) {
          // 系动词后表语
          var adjTok = rem.filter(function (t) { return isConcept(t, 'a'); })[0];
          var nonAdj = rem.filter(function (t) { return !isConcept(t, 'a'); });
          if (adjTok && !nonAdj.some(function (t) { return isConcept(t, 'n') || isConcept(t, 'pron'); })) cl.predAdj = adjTok.id;
          else cl.obj = parseNP(rem, 'en', 'post', unknown);
        } else cl.obj = parseNP(rem, 'en', 'post', unknown);
      } else if (cl.cop) {
        if (cl.qword && cl.subj) {
          // what is your name: qword 作表语
        } else {
          var adjTok2 = rem.filter(function (t) { return isConcept(t, 'a'); })[0];
          var hasNoun = rem.some(function (t) { return isConcept(t, 'n') || isConcept(t, 'pron') || isF(t, 'npgen'); });
          if (adjTok2 && !hasNoun) cl.predAdj = adjTok2.id;
          else cl.obj = parseNP(rem, 'en', 'post', unknown);
        }
      } else if (cl.predAdj) {
        // already set
      } else {
        // 处理 rem 中剩余未知
        rem.forEach(function (t) { if (t.kind === 'unk') addUnknown(unknown, t.surface); });
        if (!cl.subj && subjTokens.length) cl.subj = parseNP(subjTokens, 'en', 'post', unknown);
      }
      // 祈使判断
      if (!cl.subj && cl.verb) cl.imp = true;
      if (q) cl.q = true;
      clauses.push(cl);
    });
    return { clauses: clauses, unknown: unknown };
  }

  // ================================================================ 日文 / 韩文 / 其他常用语言解析（基础）
  function parseSovSentence(text, lang) {
    var unknown = [];
    var tokens = lang === 'ja' ? tokenizeJa(text) : tokenizeSpaced(text, 'ko');
    var q = /[?？]\s*$/.test(text);
    tokens = tokens.filter(function (t) { return !t.punct; });
    var cl = emptyClause();
    cl.q = q;
    var phrases = [], used = [];
    var curTokens = [], pendingGen = null, pendingLoc = null;
    var verbTok = null, copTok = null, copNeg = false, negFlag = false, aspect = null;
    var advs = [], locs = [], unknownParticles = [];
    function flushNP(role, p) {
      var ph = parseNP(curTokens, lang, 'pre', unknown);
      curTokens = [];
      if (!ph) return;
      if (pendingGen && ph.items.length && !ph.items[0].gen) { ph.items[0].gen = pendingGen; pendingGen = null; }
      if (role === 'loc') locs.push({ p: p || 'in', ph: ph });
      else if (role === 'subj') cl.subj = ph;
      else if (role === 'obj') cl.obj = ph;
      else if (role === 'with') { if (!cl.subj) cl.subj = ph; else if (!cl.obj) cl.obj = ph; else locs.push({ p: 'with', ph: ph }); }
      else phrases.push({ role: role, ph: ph });
    }
    var i = 0;
    while (i < tokens.length) {
      var t = tokens[i++];
      if (isConcept(t, 'v') && i >= tokens.length) { verbTok = t; break; }
      if (isConcept(t, 'v') && i < tokens.length && (isF(tokens[i], 'p_subj') || isF(tokens[i], 'p_obj') || isF(tokens[i], 'p_prep') || isF(tokens[i], 'p_loc'))) {
        // 动词在中间（少见）先收集
        verbTok = t; continue;
      }
      if (isF(t, 'p_subj')) { flushNP('subj'); continue; }
      if (isF(t, 'p_obj')) { flushNP('obj'); continue; }
      if (isF(t, 'p_gen')) { var gph = parseNP(curTokens, lang, 'pre', unknown); curTokens = []; if (gph) pendingGen = gph; continue; }
      if (isF(t, 'p_with')) {
        // 和 / と：如果前面是名词且后接名词，可能是 NP 并列；简化：若尚未有动词且当前 curTokens 为空 → 之前 NP 与之后 NP 并列
        if (!verbTok && phrases.length === 0 && !cl.subj && !cl.obj) {
          // 把之前 curTokens 与后续合并为并列；简化：flushNP subj as and; 下一 NP 作为 npconj
          var left = parseNP(curTokens, lang, 'pre', unknown); curTokens = [];
          if (left) {
            // 读取下一 NP 作为一个短语，合并 items
            var nextToks = [];
            while (i < tokens.length && !isF(tokens[i], 'p_subj') && !isF(tokens[i], 'p_obj') && !isConcept(tokens[i], 'v') && !isF(tokens[i], 'p_prep') && !isF(tokens[i], 'p_loc')) nextToks.push(tokens[i++]);
            var right = parseNP(nextToks, lang, 'pre', unknown);
            if (right) { cl.subj = { items: left.items.concat(right.items), conj: 'and' }; continue; }
            cl.subj = left; continue;
          }
        }
        flushNP('with'); continue;
      }
      if (isF(t, 'p_prep')) {
        if (pendingLoc) {
          if (pendingLoc.ph) locs.push({ p: pendingLoc.p, ph: pendingLoc.ph });
          else { var phPL = parseNP(curTokens, lang, 'pre', unknown); curTokens = []; if (phPL) locs.push({ p: pendingLoc.p, ph: phPL }); }
          pendingLoc = null;
        } else flushNP('loc', t.p);
        continue;
      }
      if (isF(t, 'p_loc')) {
        if (pendingLoc) {
          if (pendingLoc.ph) locs.push({ p: pendingLoc.p, ph: pendingLoc.ph });
          else { var phL0 = parseNP(curTokens, lang, 'pre', unknown); curTokens = []; if (phL0) locs.push({ p: pendingLoc.p, ph: phL0 }); }
          pendingLoc = null;
        } else {
          var phL1 = parseNP(curTokens, lang, 'pre', unknown); curTokens = [];
          if (phL1) locs.push({ p: 'in', ph: phL1 });
        }
        continue;
      }
      if (isF(t, 'p_q')) { cl.q = true; continue; }
      if (isF(t, 'locsuf')) {
        if (pendingGen) { pendingLoc = { p: t.p, ph: pendingGen }; pendingGen = null; }
        else pendingLoc = { p: t.p, ph: null };
        continue;
      }
      if (isF(t, 'cop')) { copTok = t; continue; }
      if (isF(t, 'copneg')) { copTok = t; copNeg = true; continue; }
      if (isF(t, 'neg')) { negFlag = true; continue; }
      if (isF(t, 'prog')) { aspect = 'prog'; continue; }
      if (isF(t, 'past')) { aspect = 'past'; continue; }
      if (isF(t, 'fut')) { aspect = 'fut'; continue; }
      if (isF(t, 'please') || isF(t, 'q')) { continue; }
      if (isAdvToken(t)) { advs.push(advOf(t)); continue; }
      if (isF(t, 'conj')) { cl.conj = t.c; continue; }
      if (isF(t, 'npconj')) { curTokens.push(t); continue; }
      if (t.kind === 'f' && t.f === 'p_subj') { flushNP('subj'); continue; }
      if (isF(t, 'prep')) { flushNP('loc', t.p); continue; }
      if (t.kind === 'unk') { addUnknown(unknown, t.surface); continue; }
      curTokens.push(t);
    }
    if (curTokens.length) {
      // 尾部剩余：可能是动词/形容词/系词
      var lastV = null;
      for (var k = 0; k < curTokens.length; k++) if (isConcept(curTokens[k], 'v')) { lastV = curTokens[k]; break; }
      if (lastV) {
        verbTok = lastV;
        // 剩余其它 tokens 作为 NP
        curTokens = curTokens.filter(function (x) { return x !== lastV; });
        if (curTokens.length && !cl.obj) flushNP('obj'); else if (curTokens.length) { var exnp = parseNP(curTokens, lang, 'pre', unknown); if (exnp) phrases.push({ role: 'rest', ph: exnp }); }
      } else if (curTokens.some(function (x) { return isConcept(x, 'a'); })) {
        // 形容词谓语
        var adj = curTokens.filter(function (x) { return isConcept(x, 'a'); })[0];
        var restToks = curTokens.filter(function (x) { return x !== adj; });
        if (restToks.length) { var sp = parseNP(restToks, lang, 'pre', unknown); if (sp) cl.subj = sp; }
        cl.predAdj = adj.id;
        curTokens = [];
      } else {
        flushNP('rest', null);
      }
    }
    if (pendingLoc) {
      if (pendingLoc.ph) locs.push({ p: pendingLoc.p, ph: pendingLoc.ph });
      else { var phL2 = parseNP(curTokens, lang, 'pre', unknown); curTokens = []; if (phL2) locs.push({ p: pendingLoc.p, ph: phL2 }); }
      pendingLoc = null;
    }
    cl.locs = locs.concat(cl.locs || []);
    cl.advs = advs.concat(cl.advs || []);
    if (negFlag) cl.neg = true;
    if (aspect) cl.aspect = aspect;
    if (verbTok) {
      cl.verb = verbTok.id;
      if (!cl.subj && phrases.length) cl.subj = phrases.shift().ph;
      if (cl.obj && cl.subj && !cl.obj) {}
    } else if (copTok) {
      cl.cop = true;
      if (copNeg || negFlag) cl.neg = true;
      // 若没有 subj 但有 phrases
      if (!cl.subj && phrases.length) cl.subj = phrases.shift().ph;
    }
    // 处理残留 phrases：有 subj 无 obj 优先 obj，否则 subj
    phrases.forEach(function (p) {
      if (!cl.subj) cl.subj = p.ph;
      else if (!cl.obj && p.role !== 'loc') cl.obj = p.ph;
      else cl.locs.push({ p: 'in', ph: p.ph });
    });
    if (!cl.subj && cl.verb) cl.imp = true;
    if (!cl.verb && cl.predAdj && cl.neg) cl.neg = true;
    return { clauses: [cl], unknown: unknown };
  }

  // fr/de/es/ru 等 SVO 语言的基础解析
  function parseSvoGeneric(text, lang) {
    var unknown = [];
    var tokens = tokenizeSpaced(text, lang);
    var q = /[?？]\s*$/.test(text);
    tokens = tokens.filter(function (t) { return !t.punct; });
    var cl = emptyClause();
    cl.q = q;
    var advs = [], locs = [];
    // 拆句间连词
    // 简化：单从句
    var ts = [];
    tokens.forEach(function (t) {
      if (isAdvToken(t)) { advs.push(advOf(t)); return; }
      if (isF(t, 'neg')) { cl.neg = true; return; }
      if (isF(t, 'fut')) { cl.aspect = 'fut'; return; }
      if (isF(t, 'art')) return;
      ts.push(t);
    });
    // 找系动词 / 动词（第一个）
    var verbIdx = -1, copIdx = -1;
    for (var i = 0; i < ts.length; i++) {
      if (isF(ts[i], 'cop') && copIdx < 0) { copIdx = i; break; }
      if (isConcept(ts[i], 'v') && verbIdx < 0) { verbIdx = i; break; }
    }
    var mainIdx = verbIdx >= 0 ? verbIdx : copIdx;
    if (mainIdx >= 0) {
      var before = ts.slice(0, mainIdx);
      // 去掉前置介词短语（如 "Dans la nuit, ..."）
      var after = ts.slice(mainIdx + 1);
      // 主语：before 的 NP（支持主谓倒装? 忽略）
      cl.subj = parseNP(before, lang, 'post', unknown);
      if (verbIdx >= 0) cl.verb = ts[verbIdx].id;
      else cl.cop = true;
      // 剩余部分提取 PP（在法语等中 de 可能是属格：如果 prep p==='from' 且之后还有名词，交给 extractPPs? 属格在 NP 内）
      var ex = extractPPs(after, lang, {});
      // fr/de/es 的 de/von 属格：若 after 开头是 de 类 prep 且后面是名词，可能为谓语名词属格；简化忽略
      cl.locs = ex.locs;
      ex.unknown.forEach(function (u) { addUnknown(unknown, u); });
      var rem = ex.rest;
      if (cl.cop) {
        var adjTok = rem.filter(function (t) { return isConcept(t, 'a'); })[0];
        var hasNoun = rem.some(function (t) { return isConcept(t, 'n') || isConcept(t, 'pron'); });
        if (adjTok && !hasNoun) cl.predAdj = adjTok.id;
        else cl.obj = parseNP(rem, lang, 'post', unknown);
      } else {
        // 动词后 PP 可能被当作宾语前置? 简单：rem -> obj
        cl.obj = parseNP(rem, lang, 'post', unknown);
      }
    } else {
      // 无动词：形容词谓语 / 名词句 / 俄语无系词
      var adjTok2 = ts.filter(function (t) { return isConcept(t, 'a'); })[0];
      var nounToks = ts.filter(function (t) { return isConcept(t, 'n') || isConcept(t, 'pron'); });
      if (adjTok2 && nounToks.length) {
        cl.predAdj = adjTok2.id;
        var beforeAdj = ts.filter(function (x) { return x !== adjTok2 && !(x.kind === 'unk'); });
        cl.subj = parseNP(beforeAdj, lang, 'post', unknown);
      } else if (nounToks.length >= 2) {
        // "X Y" 无系词：manners of Russian "Москва — столица"; treat as copula
        cl.cop = true;
        var firstN = nounToks[0], restN = ts.filter(function (x) { return x !== firstN && !(x.kind === 'c' && x.pos === 'v'); });
        cl.subj = parseNP([firstN], lang, 'post', unknown);
        cl.obj = parseNP(restN, lang, 'post', unknown);
      } else {
        ts.forEach(function (t) { if (t.kind === 'unk') addUnknown(unknown, t.surface); });
        cl.subj = parseNP(ts, lang, 'post', unknown);
      }
    }
    cl.advs = advs;
    if (!cl.subj && cl.verb) cl.imp = true;
    return { clauses: [cl], unknown: unknown };
  }

  function analyzeNatural(text, lang) {
    var segs = splitSentences(text);
    var clauses = [], unknown = [];
    segs.forEach(function (seg) {
      // 去掉句末标点再解析
      var body = seg.replace(/[.!?。！？]+$/g, '').trim();
      if (!body) return;
      var res;
      if (lang === 'zh') res = parseZhSentence(body);
      else if (lang === 'en') res = parseEnSentence(body);
      else if (lang === 'ja' || lang === 'ko') res = parseSovSentence(body, lang);
      else res = parseSvoGeneric(body, lang);
      (res.clauses || []).forEach(function (c) { clauses.push(c); });
      (res.unknown || []).forEach(function (u) { addUnknown(unknown, u); });
    });
    return { clauses: clauses, unknown: unknown };
  }

  // ================================================================ 五语渲染
  function conLabel(id, lang) {
    var e = ensure().byId[id];
    if (!e) return id;
    if (lang === 'shangji') {
      if (e.gloss_s) return e.nat.zh + '→' + e.gloss_s;
      if (e.opp && ensure().byId[e.opp]) return e.nat.zh + '→' + ensure().byId[e.opp].nat.zh;
      if (e.pos === 'n') return e.nat.zh + '（失序残影）';
      if (e.pos === 'v') return e.nat.zh + '（逆向）';
      if (e.pos === 'a') return e.nat.zh + '（反相）';
      return e.nat.zh;
    }
    return e.nat.zh;
  }
  function conStemWord(id, lang) {
    var e = ensure().byId[id];
    if (!e) return id;
    var st = e.stems && e.stems[lang] ? e.stems[lang] : (lang === 'hundun' ? deriveStems(e.root || 'kata').hundun : e.root || id);
    if (lang === 'hundun') return st + '∝';
    return st;
  }
  function applyCase(word, caseKey, lang) {
    var cfg = CON_CFG[lang];
    var suf = cfg.caseSuffix[caseKey];
    if (!suf) return word;
    if (lang === 'hundun') {
      // 去掉词尾闭合 ∝，再接后缀
      if (word.slice(-1) === '∝') word = word.slice(0, -1);
      return word + suf;
    }
    return word + suf;
  }
  function applyGen(word, lang) {
    var cfg = CON_CFG[lang];
    if (lang === 'hundun' && word.slice(-1) === '∝') word = word.slice(0, -1);
    return word + cfg.gen;
  }
  function applyPlural(word, lang) {
    var cfg = CON_CFG[lang];
    if (!cfg.plural) return word;
    if (lang === 'hundun' && word.slice(-1) === '∝') word = word.slice(0, -1);
    return word + cfg.plural + (lang === 'hundun' ? '∝' : '');
  }
  function applyAspect(verbStem, aspect, lang) {
    var cfg = CON_CFG[lang];
    var suf = aspect ? cfg.aspectSuffix[aspect] : null;
    if (!suf) {
      if (lang === 'hundun') return verbStem + '∝';
      if (lang === 'lunhui') return verbStem + 'ra'; // 默认当前相位
      return verbStem;
    }
    if (lang === 'hundun' && verbStem.slice(-1) === '∝') verbStem = verbStem.slice(0, -1);
    return verbStem + suf;
  }

  function phraseWords(ph, lang, opts) {
    // 返回 {tokens:[{w,label,role}], text}
    opts = opts || {};
    var tokens = [];
    if (!ph) return { tokens: tokens, text: '' };
    var items = ph.items || [];
    items.forEach(function (it, idx) {
      if (idx > 0) {
        var cw = CON_CFG[lang].conj[ph.conj || 'and'] || CON_CFG[lang].conj.and;
        tokens.push({ w: cw, label: (ph.conj || 'and') === 'or' ? '或' : '和', role: 'CONJ' });
      }
      var adjTokens = [];
      (it.adj || []).forEach(function (aid) {
        adjTokens.push({ w: conStemWord(aid, lang), label: conLabel(aid, lang), role: 'ADJ' });
      });
      var genTokens = [];
      if (it.gen) {
        var gp = phraseWords(it.gen, lang, { gen: true });
        gp.tokens.forEach(function (t) { genTokens.push(t); });
      }
      var numTokens = [];
      if (it.num) numTokens.push({ w: conStemWord(it.num, lang), label: conLabel(it.num, lang), role: 'NUM' });
      var nounW = conStemWord(it.c, lang);
      if (it.plural) nounW = applyPlural(nounW, lang);
      var role = opts.role || 'N';
      // 顺序：数词 形容词 属格 名词（属格后缀附着在属格短语最后一个词）
      tokens = tokens.concat(numTokens, adjTokens, genTokens);
      var nounTok = { w: nounW, label: conLabel(it.c, lang), role: role };
      tokens.push(nounTok);
      if (opts.caseKey) {
        // 附着在短语最后一个词
        var last = tokens[tokens.length - 1];
        last.w = applyCase(last.w, opts.caseKey, lang);
      }
    });
    // 属格后缀附着最后词（由父级调用）
    if (opts.gen) {
      var lastT = tokens[tokens.length - 1];
      if (lastT) lastT.w = applyGen(lastT.w, lang);
    }
    return { tokens: tokens, text: tokens.map(function (t) { return t.w; }).join(' ') };
  }

  function renderConlangClause(cl, lang, info) {
    var cfg = CON_CFG[lang];
    var tokens = [];
    var first = true;
    if (cl.conj && info && info.notFirst) {
      tokens.push({ w: cfg.conj[cl.conj] || cfg.conj.and, label: cl.conj, role: 'CONJ' });
    }
    // advs: very 放到谓词前；其他放句首
    var advFront = [], advVery = [];
    (cl.advs || []).forEach(function (a) {
      if (a === 'very') advVery.push(a); else advFront.push(a);
    });
    advFront.forEach(function (a) { tokens.push({ w: conStemWord(a, lang), label: conLabel(a, lang), role: 'ADV' }); });
    if (cl.qword) {
      // wh 疑问词
      tokens.push({ w: conStemWord(cl.qword, lang), label: conLabel(cl.qword, lang), role: 'QW' });
    }
    if (cl.subj) {
      var sp = phraseWords(cl.subj, lang, { role: 'S' });
      tokens = tokens.concat(sp.tokens);
    }
    (cl.locs || []).forEach(function (l) {
      var lp = phraseWords(l.ph, lang, { caseKey: l.p, role: 'LOC:' + l.p });
      tokens = tokens.concat(lp.tokens);
    });
    if (cl.cop) {
      // 系词：表语在系词前
      if (cl.obj) {
        var op = phraseWords(cl.obj, lang, { role: 'COMP' });
        tokens = tokens.concat(op.tokens);
      }
      if (cl.predAdj) {
        advVery.forEach(function (a) { tokens.push({ w: conStemWord(a, lang), label: conLabel(a, lang), role: 'ADV' }); });
        tokens.push({ w: conStemWord(cl.predAdj, lang), label: conLabel(cl.predAdj, lang), role: 'PRED' });
      }
      var copW = cl.neg ? cfg.copNeg : cfg.cop;
      if (lang === 'hundun') copW = cl.neg ? cfg.copNeg : cfg.cop;
      tokens.push({ w: copW, label: '是', role: 'COP' + (cl.neg ? ':NEG' : '') });
    } else if (cl.verb) {
      if (cl.obj) {
        var objp = phraseWords(cl.obj, lang, { role: 'O' });
        tokens = tokens.concat(objp.tokens);
      }
      if (cl.predAdj) {
        advVery.forEach(function (a) { tokens.push({ w: conStemWord(a, lang), label: conLabel(a, lang), role: 'ADV' }); });
        tokens.push({ w: conStemWord(cl.predAdj, lang), label: conLabel(cl.predAdj, lang), role: 'PRED' });
      }
      var e = ensure().byId[cl.verb];
      var effAspect = cl.imp ? 'imp' : (cl.aspect || (e && e.ongoing ? 'prog' : null));
      advVery.forEach(function (a) { tokens.push({ w: conStemWord(a, lang), label: conLabel(a, lang), role: 'ADV' }); });
      var vstem = conStemWord(cl.verb, lang);
      if (cl.neg) vstem = cfg.negPre + vstem;
      var vw = applyAspect(vstem, effAspect, lang);
      tokens.push({ w: vw, label: conLabel(cl.verb, lang), role: 'V' + (effAspect ? ':' + effAspect.toUpperCase() : '') + (cl.neg ? ':NEG' : '') });
    } else if (cl.predAdj) {
      // 无系词形容词句（中文/日文）按系词处理
      advVery.forEach(function (a) { tokens.push({ w: conStemWord(a, lang), label: conLabel(a, lang), role: 'ADV' }); });
      tokens.push({ w: conStemWord(cl.predAdj, lang), label: conLabel(cl.predAdj, lang), role: 'PRED' });
      var copW2 = cl.neg ? cfg.copNeg : cfg.cop;
      tokens.push({ w: copW2, label: '是', role: 'COP' + (cl.neg ? ':NEG' : '') });
    } else {
      // 只有 NP？补上无
    }
    if (cl.q) tokens.push({ w: cfg.q, label: '问', role: 'Q' });
    return tokens;
  }

  function joinTokens(tokens, punct) {
    var s = tokens.map(function (t) { return t.w; }).join(' ');
    if (!s) return '';
    return capFirst(s) + (punct || '.');
  }

  function renderConlang(clauses, lang) {
    var tokensAll = [];
    var gloss = [];
    if (lang === 'logos') return renderLogos(clauses);
    clauses.forEach(function (cl, i) {
      var info = { notFirst: i > 0 };
      var toks = renderConlangClause(cl, lang, info);
      if (!toks.length) return;
      if (tokensAll.length) tokensAll.push({ w: '', label: '', role: '', space: true });
      toks.forEach(function (t) { tokensAll.push(t); gloss.push(t); });
    });
    var words = tokensAll.filter(function (t) { return !t.space; }).map(function (t) { return t.w; }).join(' ');
    if (!words) return { text: '', gloss: gloss, notes: [] };
    var q = clauses.some(function (c) { return c.q; });
    return { text: capFirst(words) + (q ? '?' : '.'), gloss: gloss };
  }

  // ---------------- 逻各斯语
  function logoAtomFor(entryId, args) {
    var e = ensure().byId[entryId];
    if (!e) return '';
    var tpl = e.logos || (stripDiacritics(e.root || entryId).toUpperCase() + '({x})');
    return tpl.replace(/\{x\}/g, args[0] || 'x').replace(/\{y\}/g, args[1] || 'y');
  }
  function logoPhraseAtoms(ph, varName) {
    // 返回 {atoms:[], label}
    var atoms = [];
    if (!ph || !ph.items || !ph.items.length) return atoms;
    var it = ph.items[0];
    (it.adj || []).forEach(function (a) { atoms.push(logoAtomFor(a, [varName])); });
    if (it.num) atoms.push(logoAtomFor(it.num, [varName]));
    atoms.push(logoAtomFor(it.c, [varName]));
    if (it.gen) {
      var dep = it.gen.items && it.gen.items[0] ? it.gen.items[0].c : null;
      if (dep) {
        var depE = ensure().byId[dep];
        var sym = depE ? (String(depE.logos || '').match(/^([A-ZΔΨ][A-Za-z0-9_]*)/) || [])[1] : null;
        if (!sym) sym = stripDiacritics(dep).toUpperCase().replace(/[^A-Z0-9]/g, '');
        atoms.push('GEN(' + varName + ',' + sym + ')');
      }
    }
    return atoms;
  }
  function logosClauseFor(cl, subjectItem) {
    if (!cl.verb && !cl.cop && !cl.predAdj) {
      return null;
    }
    var vars = ['x'];
    var atoms = [];
    var subj = cl.subj;
    if (subj && subjectItem) {
      var it = subjectItem;
      (it.adj || []).forEach(function (a) { atoms.push(logoAtomFor(a, ['x'])); });
      atoms.push(logoAtomFor(it.c, ['x']));
      if (it.gen) {
        var dep = it.gen.items && it.gen.items[0] ? it.gen.items[0].c : null;
        if (dep) {
          var depE = ensure().byId[dep];
          var sym = depE ? (String(depE.logos || '').match(/^([A-ZΔΨ][A-Za-z0-9_]*)/) || [])[1] : null;
          if (!sym) sym = stripDiacritics(dep).toUpperCase().replace(/[^A-Z0-9]/g, '');
          atoms.push('GEN(x,' + sym + ')');
        }
      }
    } else if (subj && subj.items && subj.items[0]) {
      atoms = atoms.concat(logoPhraseAtoms(subj, 'x'));
    }
    // 宾语 / 表语
    var objVar = null;
    if (cl.cop) {
      if (cl.obj && cl.obj.items && cl.obj.items[0]) {
        var compIt = cl.obj.items[0];
        // 与主语同变量 x 表达 "A is B"
        (compIt.adj || []).forEach(function (a) { atoms.push(logoAtomFor(a, ['x'])); });
        atoms.push(logoAtomFor(compIt.c, ['x']));
        if (compIt.gen) {
          var dep2 = compIt.gen.items && compIt.gen.items[0] ? compIt.gen.items[0].c : null;
          if (dep2) {
            var depE2 = ensure().byId[dep2];
            var sym2 = depE2 ? (String(depE2.logos || '').match(/^([A-ZΔΨ][A-Za-z0-9_]*)/) || [])[1] : null;
            if (!sym2) sym2 = stripDiacritics(dep2).toUpperCase().replace(/[^A-Z0-9]/g, '');
            atoms.push('GEN(x,' + sym2 + ')');
          }
        }
      }
      if (cl.predAdj) atoms.push(logoAtomFor(cl.predAdj, ['x']));
    } else if (cl.verb) {
      var vE = ensure().byId[cl.verb];
      var vTpl = vE && vE.logos ? vE.logos : '';
      if (cl.obj && cl.obj.items && cl.obj.items.length) {
        objVar = 'y'; vars.push('y');
        atoms = atoms.concat(logoPhraseAtoms(cl.obj, 'y'));
        atoms.push(logoAtomFor(cl.verb, ['x', 'y']));
      } else {
        if (/\{y\}/.test(vTpl)) { objVar = 'y'; vars.push('y'); }
        atoms.push(logoAtomFor(cl.verb, ['x', 'y']));
      }
      if (cl.predAdj) atoms.push(logoAtomFor(cl.predAdj, ['x']));
    } else if (cl.predAdj) {
      atoms.push(logoAtomFor(cl.predAdj, ['x']));
    }
    // 地点 PP：每个分配新变量
    var varNames = ['z', 'w', 'u', 'v', 's', 'r'];
    (cl.locs || []).forEach(function (l, li) {
      if (li >= varNames.length) return;
      var vn = varNames[li];
      vars.push(vn);
      (l.ph.items && l.ph.items[0] ? (l.ph.items[0].adj || []) : []).forEach(function (a) { atoms.push(logoAtomFor(a, [vn])); });
      atoms = atoms.concat(logoPhraseAtoms(l.ph, vn));
      atoms.push((LOGOS_PREPS[l.p] || LOGOS_PREPS.in).replace(/\{x\}/g, 'x').replace(/\{y\}/g, vn));
    });
    // 去重
    atoms = atoms.filter(function (x, i) { return x && atoms.indexOf(x) === i; });
    if (!atoms.length) return null;
    if (!vars.includes('x')) vars.unshift('x');
    var qPref = cl.q ? '?' : '';
    var negPref = cl.neg ? '¬' : '';
    return qPref + negPref + '∃' + vars.join(',') + ' [' + atoms.join(' ∧ ') + ']';
  }
  function renderLogos(clauses) {
    var out = [], gloss = [];
    clauses.forEach(function (cl, idx) {
      var subjItems = cl.subj && cl.subj.items && cl.subj.items.length > 1 ? cl.subj.items : [null];
      var forms = [];
      subjItems.forEach(function (si) {
        var f = logosClauseFor(cl, si || (cl.subj && cl.subj.items ? cl.subj.items[0] : null));
        if (f) forms.push(f);
      });
      if (!forms.length) return;
      var joined = forms.length > 1 ? forms.map(function (f) { return '(' + f + ')'; }).join(' ∧ ') : forms[0];
      if (idx > 0) {
        var op = cl.conj === 'or' ? ' ∨ ' : (cl.conj === 'if' ? ' → ' : (cl.conj === 'but' ? ' ∧ ¬' : ' ∧ '));
        out[out.length - 1] = out[out.length - 1] + op + joined;
      } else out.push(joined);
      gloss.push({ w: joined, label: '形式化命题', role: 'FORMULA' });
    });
    return { text: out.join(' '), gloss: gloss };
  }
  function normAtom(s) {
    var t = String(s || '').replace(/\s+/g, '');
    t = t.replace(/([,(])([a-z])(?=[,)])/g, '$1§');
    return t;
  }
  function lookupAtom(atom) {
    var I = ensure();
    var key = normAtom(atom).replace(/§/g, '§');
    if (I.atomMap[key]) return I.atomMap[key];
    // 兼容 GEN(x, CONST)
    var mg = /^GEN\(§,([A-Z][A-Z0-9_]*)\)$/.exec(key);
    if (mg) {
      var dep = I.constMap[mg[1]];
      if (dep) return { type: 'gen', dep: dep };
    }
    return null;
  }
  function splitTopLevel(s, sep) {
    var out = [], depth = 0, cur = '', i = 0;
    var sepLen = sep.length;
    while (i < s.length) {
      var ch = s.charAt(i);
      if (ch === '(' || ch === '[') depth++;
      else if (ch === ')' || ch === ']') depth--;
      if (depth === 0 && s.substr(i, sepLen) === sep) { out.push(cur); cur = ''; i += sepLen; continue; }
      cur += ch; i++;
    }
    out.push(cur);
    return out.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function stripOuterParens(s) {
    s = s.trim();
    while (s.charAt(0) === '(' && s.charAt(s.length - 1) === ')') {
      var depth = 0, ok = true;
      for (var i = 0; i < s.length; i++) {
        if (s.charAt(i) === '(') depth++;
        else if (s.charAt(i) === ')') depth--;
        if (depth === 0 && i < s.length - 1) { ok = false; break; }
      }
      if (!ok) break;
      s = s.slice(1, -1).trim();
    }
    return s;
  }
  function parseLogosFormula(text) {
    var I = ensure();
    var clauses = [], unknown = [];
    var s = String(text || '').trim();
    // 顶层切分连接词（∧ ∨ →）
    var parts = [{ conj: null, s: '' }];
    var depth = 0, cur = '';
    var addPart = function (conj) { parts[parts.length - 1].s = cur.trim(); parts.push({ conj: conj, s: '' }); cur = ''; };
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch === '(' || ch === '[') depth++;
      else if (ch === ')' || ch === ']') depth--;
      if (depth === 0) {
        var rest = s.slice(i);
        if (rest.indexOf('∧') === 0) { addPart('and'); i += 0; continue; }
        if (rest.indexOf('∨') === 0) { addPart('or'); continue; }
        if (rest.indexOf('→') === 0) { addPart('if'); continue; }
      }
      cur += ch;
    }
    parts[parts.length - 1].s = cur.trim();
    parts = parts.filter(function (p) { return p.s; });
    parts.forEach(function (pt, pi) {
      var body = stripOuterParens(pt.s);
      var q = false, neg = false;
      while (true) {
        body = stripOuterParens(body);
        if (body.charAt(0) === '?') { q = true; body = body.slice(1).trim(); continue; }
        if (body.charAt(0) === '¬') { neg = true; body = body.slice(1).trim(); continue; }
        break;
      }
      body = stripOuterParens(body);
      var m = /^(∃|∀)\s*([a-z](?:\s*,\s*[a-z])*)\s*\[([\s\S]*)\]$/.exec(body);
      if (!m) { addUnknown(unknown, pt.s.slice(0, 40)); return; }
      var vars = m[2].split(',').map(function (x) { return x.trim(); });
      var atomStrs = splitTopLevel(m[3], '∧');
      var parsed = [];
      atomStrs.forEach(function (as) {
        var norm = as.replace(/\s+/g, '');
        var hit = lookupAtom(norm);
        if (!hit) {
          // 尝试恢复 CONST in GEN
          var mg = /^GEN\(([a-z]),(.+)\)$/.exec(norm);
          if (mg) {
            var constId = I.constMap[mg[2]] || null;
            if (constId) { parsed.push({ type: 'gen', v: mg[1], dep: constId }); return; }
          }
          return;
        }
        // 提取参数变量
        var args = [];
        var inner = /\((.*)\)/.exec(norm);
        if (inner) args = inner[1].split(',').map(function (x) { return x.trim(); }).filter(function (x) { return /^[a-z]$/.test(x); });
        if (hit.type === 'c') parsed.push({ type: 'c', id: hit.id, args: args, atom: as });
        else if (hit.type === 'prep') parsed.push({ type: 'prep', p: hit.p, args: args });
        else if (hit.type === 'gen') parsed.push({ type: 'gen', args: args });
      });
      if (!parsed.length) { addUnknown(unknown, pt.s.slice(0, 40)); return; }
      var cl = emptyClause();
      cl.conj = pt.conj; cl.q = q; cl.neg = neg;
      // 变量分组
      var byVar = {};
      vars.forEach(function (v) { byVar[v] = { nouns: [], adjs: [], num: null, gen: null }; });
      var verbAtom = null, prepAtoms = [], genAtoms = [];
      parsed.forEach(function (a) {
        if (a.type === 'prep') { prepAtoms.push(a); return; }
        if (a.type === 'gen') {
          var dep = a.dep;
          if (!dep && a.args && a.args.length === 2) {
            // 未解析常量：从原始 atom 取
          }
          genAtoms.push({ args: a.args, dep: dep });
          return;
        }
        var e = I.byId[a.id]; if (!e) return;
        if (e.pos === 'v') { verbAtom = a; return; }
        if (e.pos === 'a') {
          var vv = a.args[0] || 'x';
          if (!byVar[vv]) byVar[vv] = { nouns: [], adjs: [], num: null, gen: null };
          byVar[vv].adjs.push(e.id); return;
        }
        if (e.pos === 'num') { var vn = a.args[0] || 'x'; if (!byVar[vn]) byVar[vn] = { nouns: [], adjs: [], num: null, gen: null }; byVar[vn].num = e.id; return; }
        // noun/pron
        var v0 = a.args[0] || vars[0];
        if (!byVar[v0]) byVar[v0] = { nouns: [], adjs: [], num: null, gen: null };
        byVar[v0].nouns.push(e.id);
      });
      function mkItem(varName) {
        var g = byVar[varName] || { nouns: [], adjs: [] };
        if (!g.nouns.length) return null;
        return { c: g.nouns[0], adj: g.adjs.slice(), gen: null, plural: false, num: g.num || null, _extraNouns: g.nouns.slice(1) };
      }
      // gen 原子：GEN(x, CONST) 挂在主语/表语/宾语上
      var genByVar = {};
      parsed.forEach(function (a) {
        if (a.type !== 'gen') return;
        var m2 = /^GEN\(([a-z]),([^)]+)\)$/.exec(String(a.atom || a.raw || ''));
        // 上面的 parsed 未保存原始；用 args 方案：lookupAtom(GEN) 返回 type gen 无 dep 时未处理；下面重新解析 handled via patched branch? 
      });
      // 直接再扫一遍 atomStrs 提取 GEN
      atomStrs.forEach(function (as) {
        var norm = as.replace(/\s+/g, '');
        var mg = /^GEN\(([a-z]),([^)]+)\)$/.exec(norm);
        if (mg) {
          var dep = I.constMap[mg[2]] || null;
          if (dep) genByVar[mg[1]] = dep;
        }
      });
      var subjVar = vars[0];
      var subjItem = mkItem(subjVar);
      // 表语：同一变量 x 上多于一个名词（copula）
      var extra = subjItem && subjItem._extraNouns ? subjItem._extraNouns.slice() : [];
      // 优先把 gen 挂到表语/主语
      var genDep = genByVar[subjVar] || null;
      if (extra.length) {
        // 两个名词：主语 + 表语
        var compIt = { c: extra[0], adj: subjItem.adj.slice(), gen: genDep ? P(genDep) : null, plural: false, num: null };
        // 若主语本身也有 adj... 区分不了，保留主语的 adj 也给主语
        subjItem = { c: subjItem.c, adj: subjItem.adj, gen: null, plural: false, num: subjItem.num };
        cl.subj = { items: [subjItem], conj: 'and' };
        cl.cop = true;
        cl.obj = { items: [compIt], conj: 'and' };
        // 若无动词
      } else {
        if (genDep && subjItem) subjItem.gen = P(genDep);
        if (subjItem) cl.subj = { items: [subjItem], conj: 'and' };
      }
      // 其余变量：名词短语
      vars.slice(1).forEach(function (v) {
        var it = mkItem(v);
        if (!it) return;
        var gd = genByVar[v];
        if (gd) it.gen = P(gd);
        var phrase = { items: [it], conj: 'and' };
        // 若被动词原子作为第二参数引用 → 宾语
        var isObj = verbAtom && verbAtom.args && verbAtom.args.length > 1 && verbAtom.args[1] === v;
        if (isObj) {
          cl.obj = phrase;
        } else {
          // 查 prep 原子 x - v
          var pa = prepAtoms.find(function (a) { return (a.args || []).indexOf(v) >= 0; });
          if (pa && !cl.cop) cl.locs.push({ p: pa.p, ph: phrase });
          else if (!cl.obj) cl.obj = phrase;
          else cl.locs.push({ p: 'in', ph: phrase });
        }
      });
      if (verbAtom) cl.verb = verbAtom.id;
      // prep atoms 关联 x 与变量
      prepAtoms.forEach(function (a) {
        var args = a.args || [];
        if (args.length < 2) return;
        var other = args[0] === subjVar ? args[1] : args[0];
        if (!vars.slice(1).includes(other)) return;
        // 若尚未作为 loc 加入，loc 在变量循环里可能已加入；去重检查
        var already = cl.locs.some(function (l) { return l.p === a.p && l.ph && l.ph.items && l.ph.items[0] && byVar[other] && byVar[other].nouns[0] === l.ph.items[0].c; });
        if (!already && cl.locs.length === 0) {
          // 可能因为变量被当作宾语；看是否被动词用为宾语
          var isObj2 = verbAtom && verbAtom.args && verbAtom.args.length > 1 && verbAtom.args[1] === other;
          if (!isObj2) {
            var it2 = mkItem(other);
            if (it2) { if (cl.obj && cl.obj.items && cl.obj.items[0] && cl.obj.items[0].c === it2.c) cl.obj = null; cl.locs.push({ p: a.p, ph: { items: [it2], conj: 'and' } }); }
          }
        }
      });
      // 没有显式介词但动词无宾语且存在 y 变量（无名词）：忽略
      // 对单变量同 x 上 adj 作为 predAdj：若没有 obj 有 adj 且无动词/cop? 
      if (!verbAtom && cl.subj && cl.subj.items && cl.subj.items[0]) {
        var subIt = cl.subj.items[0];
        if (subIt.adj && subIt.adj.length && !cl.obj) {
          // 主语带形容词但无表语：当作形容词谓语？
          cl.predAdj = subIt.adj[0];
          subIt.adj = [];
        }
      }
      clauses.push(cl);
    });
    return { clauses: clauses, unknown: unknown };
  }

  // ================================================================ 五语反向解析（形态）
  function stripAffixMatch(lang, rawWord, unknownParticles) {
    // 返回 {id, aspect, caseKey, plural, neg, cop, copNeg, conj} 或 null
    var I = ensure();
    var cfg = CON_CFG[lang];
    var w = lower(rawWord);
    var neg = false;
    if (cfg.negPre && w.indexOf(cfg.negPre) === 0 && w.length > cfg.negPre.length) { neg = true; w = w.slice(cfg.negPre.length); }
    // 系词
    if (w === cfg.cop) return { cop: true, neg: neg };
    if (w === cfg.copNeg) return { cop: true, neg: true, copNeg: true };
    // 疑问粒子
    if (w === cfg.q) return { q: true };
    // 连词
    Object.keys(cfg.conj).forEach(function (k) { if (cfg.conj[k] === w) return; });
    for (var ck in cfg.conj) if (cfg.conj[ck] === w) return { conj: ck };
    // 裸词
    if (lang === 'hundun') {
      var w0 = w;
      if (w0.slice(-1) === '∝') w0 = w0.slice(0, -1);
      if (I.conStem[lang][w0]) return { id: I.conStem[lang][w0] };
    }
    if (I.conStem[lang] && I.conStem[lang][w]) return { id: I.conStem[lang][w] };
    // 词缀：先找格/属格，再找体
    var caseList = [];
    Object.keys(cfg.caseSuffix).forEach(function (k) { caseList.push({ suf: cfg.caseSuffix[k], k: k, type: 'case' }); });
    caseList.push({ suf: cfg.gen, k: 'gen', type: 'gen' });
    caseList.sort(function (a, b) { return b.suf.length - a.suf.length; });
    var aspectList = [];
    Object.keys(cfg.aspectSuffix).forEach(function (k) { aspectList.push({ suf: cfg.aspectSuffix[k], k: k }); });
    if (lang === 'lunhui') aspectList.push({ suf: 'ra', k: 'present' }); // 默认相位
    aspectList.sort(function (a, b) { return b.suf.length - a.suf.length; });

    function matchStem(x) {
      if (lang === 'hundun' && x.slice(-1) === '∝') x = x.slice(0, -1);
      if (I.conStem[lang][x]) return I.conStem[lang][x];
      return null;
    }
    function stripPlural(x) {
      if (!cfg.plural || lang === 'hundun') return { base: x, plural: false };
      var pl = cfg.plural;
      if (x.length > pl.length && x.slice(-pl.length) === pl) return { base: x.slice(0, -pl.length), plural: true };
      return { base: x, plural: false };
    }
    // case/gen suffix
    for (var i = 0; i < caseList.length; i++) {
      var cs = caseList[i];
      if (w.length > cs.suf.length && w.slice(-cs.suf.length) === cs.suf) {
        var base = w.slice(0, -cs.suf.length);
        var sp = stripPlural(base);
        var id = matchStem(sp.base);
        if (id) return { id: id, caseKey: cs.type === 'gen' ? 'gen' : cs.k, gen: cs.type === 'gen', plural: sp.plural, neg: neg };
      }
    }
    // aspect suffix
    for (var j = 0; j < aspectList.length; j++) {
      var as = aspectList[j];
      if (w.length > as.suf.length && w.slice(-as.suf.length) === as.suf) {
        var base2 = w.slice(0, -as.suf.length);
        var id2 = matchStem(base2);
        if (id2) return { id: id2, aspect: as.k, neg: neg };
      }
    }
    // plural suffix without case
    var sp2 = stripPlural(w);
    var id3 = matchStem(sp2.base);
    if (id3) return { id: id3, plural: sp2.plural, neg: neg };
    return null;
  }

  function parseConlang(text, lang) {
    if (lang === 'logos') return parseLogosFormula(text);
    var unknown = [];
    var cfg = CON_CFG[lang];
    var segs = splitSentences(text);
    var clauses = [];
    segs.forEach(function (seg) {
      var q = /[?？]\s*$/.test(seg);
      var body = seg.replace(/[.!?。！？]+$/g, '').trim();
      // 多从句以连词词形切分
      var rawWords = body.split(/\s+/).filter(Boolean);
      var groups = [{ conj: null, words: [] }];
      rawWords.forEach(function (w, wi) {
        var hit = stripAffixMatch(lang, w, unknown);
        if (hit && hit.conj && wi > 0) {
          // 如果前面已出现动词/系词，则视为新从句
          var prev = groups[groups.length - 1].words;
          var prevHasVerb = prev.some(function (pw) { var h = stripAffixMatch(lang, pw, []); return h && (h.aspect || h.cop); });
          if (prevHasVerb) { groups.push({ conj: hit.conj, words: [w] }); return; }
          // 否则作为 NP 并列词放入当前组（待 parser 处理）
        }
        groups[groups.length - 1].words.push(w);
      });
      groups.forEach(function (g, gi) {
        var cl = emptyClause();
        cl.conj = g.conj; cl.q = q;
        var pendingAdj = [], pendingNum = null, pendingGen = null, pendingPlural = false;
        var phrases = [], locs = [], advs = [], verbs = [], copFlag = false, neg = false, aspect = null, conjWords = [];
        var gWords = g.words;
        // 忽略首个连词词
        var tokensInfo = [];
        gWords.forEach(function (w, wi) {
          var hit = stripAffixMatch(lang, w, unknown);
          if (!hit) { addUnknown(unknown, w); return; }
          if (hit.conj && wi === 0) { cl.conj = hit.conj; return; }
          tokensInfo.push({ raw: w, hit: hit });
        });
        // 顺序处理
        var list = [];
        tokensInfo.forEach(function (x) {
          var h = x.hit;
          if (h.q) { cl.q = true; return; }
          if (h.cop) { copFlag = true; if (h.neg) neg = true; return; }
          if (h.conj) { list.push({ type: 'conj', raw: x.raw, c: h.conj }); return; }
          if (h.id) {
            var e = ensure().byId[h.id];
            if (!e) return;
            if (h.aspect) { verbs.push(h); return; }
            if (h.gen) { list.push({ type: 'word', id: h.id, pos: e.pos, caseKey: 'gen', plural: h.plural || false }); return; }
            if (h.caseKey) { list.push({ type: 'phrase', id: h.id, pos: e.pos, caseKey: h.caseKey, plural: h.plural || false }); return; }
            list.push({ type: 'word', id: h.id, pos: e.pos, plural: h.plural || false });
            return;
          }
        });
        // 构建短语列表：处理 adj / gen / noun 顺序
        var entries = [];
        for (var i = 0; i < list.length; i++) {
          var it = list[i];
          if (it.type === 'conj') {
            // 若当前已存在条目且下一个为名词/短语：合并为同一短语 items 并集；否则视为后续（罕见）
            var last = entries[entries.length - 1];
            if (last && last.kind === 'phrase') { last.conjAfter = it.c; }
            continue;
          }
          if (it.id) {
            if (it.pos === 'a') { pendingAdj.push(it.id); continue; }
            if (it.pos === 'num') { pendingNum = it.id; continue; }
            if (it.pos === 'adv') { advs.push(it.id); continue; }
            if (it.pos === 'v') { verbs.push({ id: it.id, aspect: null, neg: false }); continue; }
            // noun/pron
            var ph = { items: [{ c: it.id, adj: pendingAdj.slice(), gen: pendingGen, plural: !!it.plural, num: pendingNum }], conj: 'and' };
            pendingAdj = []; pendingGen = null; pendingNum = null;
            // 如果前一个 phrase 结尾有 conjAfter，则并入同一短语
            var prevEnt = entries.length ? entries[entries.length - 1] : null;
            var wantJoin = false;
            if (prevEnt && prevEnt.kind === 'phrase' && prevEnt.conjAfter) {
              // 只有当前不是带格词的独立短语才合并
              prevEnt.ph.items.push(ph.items[0]);
              prevEnt.conj = prevEnt.conjAfter;
              delete prevEnt.conjAfter;
              continue;
            }
            entries.push({ kind: 'phrase', ph: ph, caseKey: it.caseKey || null, role: null });
            var newEnt = entries[entries.length - 1];
            // 连接词已记录在 prevEnt 上
            var lastEntry = entries[entries.length - 1];
            // 暂存 conj 标志在 list 转移会更复杂：用一个 pendingConjAfter 变量在循环外声明
          }
        }
        // 上面合并逻辑需要 pendingConjAfter；改为二次简化处理：先重新构造更稳的版本
        // （为简洁与可靠，重新走一遍 list）
        entries = [];
        var pendingConjAfter = null;
        pendingAdj = []; pendingGen = null; pendingNum = null;
        for (var k = 0; k < list.length; k++) {
          var x = list[k];
          if (x.type === 'conj') { pendingConjAfter = x.c; continue; }
          var id = x.id, pos = x.pos, rawIsCase = x.caseKey || null;
          if (pos === 'a') { pendingAdj.push(id); continue; }
          if (pos === 'num') { pendingNum = id; continue; }
          if (pos === 'adv') { advs.push(id); continue; }
          if (pos === 'v') {
            // 动词：从 tokensInfo 的 aspect 信息合并（按 id）
            var vh = null;
            for (var vi = 0; vi < tokensInfo.length; vi++) {
              var th = tokensInfo[vi].hit;
              if (th && th.id === id && th.aspect) { vh = th; break; }
            }
            verbs.push({ id: id, aspect: vh ? vh.aspect : null, neg: vh ? !!vh.neg : false });
            continue;
          }
          if (rawIsCase === 'gen' && pos !== 'v') {
            pendingGen = { items: [{ c: id, adj: pendingAdj.slice(), gen: pendingGen, plural: !!x.plural, num: pendingNum }], conj: 'and' };
            pendingAdj = []; pendingNum = null;
            continue;
          }
          var item = { c: id, adj: pendingAdj.slice(), gen: pendingGen, plural: !!x.plural, num: pendingNum };
          pendingAdj = []; pendingGen = null; pendingNum = null;
          var ph2 = { items: [item], conj: 'and' };
          var prev = entries.length ? entries[entries.length - 1] : null;
          if (pendingConjAfter && prev && !prev.caseKey && !rawIsCase) {
            prev.ph.items.push(item);
            prev.ph.conj = pendingConjAfter;
            pendingConjAfter = null;
            continue;
          }
          pendingConjAfter = null;
          entries.push({ kind: 'phrase', ph: ph2, caseKey: rawIsCase });
        }
        // 未消耗的 adj/gen 作为独立表语/宾语短语
        if (pendingAdj.length || pendingGen || pendingNum) {
          // 构造形容词谓语
          if (pendingAdj.length) {
            cl.predAdj = pendingAdj[0];
          }
        }
        // 分配 phrases
        var locs2 = [], plain = [];
        entries.forEach(function (ent) {
          var ph = ent.ph;
          if (ent.caseKey === 'gen') { pendingGen = ph; return; }
          if (ent.caseKey) locs2.push({ p: ent.caseKey, ph: ph });
          else plain.push(ph);
        });
        if (pendingGen && plain.length) {
          // 属格后缀词在最后：挂到下一个未出现——上面处理顺序已把它作为 modifier；这里忽略
        }
        // 动词/系词
        if (copFlag) {
          cl.cop = true;
          cl.subj = plain[0] || null;
          cl.obj = plain[1] || null;
          if (cl.subj && cl.subj.items[0].adj.length && !cl.obj) {
            // 形容词谓语：主语修饰? 无法判断；若只有一个 phrase 且带 adj 且没 noun? 已经 noun。
          }
        } else if (verbs.length) {
          var v = verbs[0];
          cl.verb = v.id;
          var e0 = ensure().byId[v.id];
          if (v.aspect) {
            if (v.aspect === 'imp') cl.imp = true;
            else if (v.aspect === 'present') cl.aspect = 'prog';
            else cl.aspect = v.aspect;
          }
          if (v.neg) cl.neg = true;
          if (cl.imp) { cl.obj = plain[0] || null; }
          else { cl.subj = plain[0] || null; cl.obj = plain[1] || null; }
          // 多于 2 个短语：额外挂 locs
          plain.slice(2).forEach(function (ph3) { locs2.push({ p: 'in', ph: ph3 }); });
        } else if (cl.predAdj) {
          cl.subj = plain[0] || null;
          cl.cop = true;
        } else if (plain.length) {
          cl.subj = plain[0];
        }
        cl.locs = locs2;
        cl.advs = advs;
        if (neg) cl.neg = true;
        if (q) cl.q = true;
        clauses.push(cl);
      });
    });
    return { clauses: clauses, unknown: unknown };
  }

  // ================================================================ 自然语言渲染
  var PAPER = {
    zh: { punct: '.', q: '？', cap: false },
    en: { punct: '.', q: '?', cap: true },
    ja: { punct: '。', q: '？', cap: false },
    ko: { punct: '.', q: '?', cap: false },
    fr: { punct: '.', q: ' ?', cap: true },
    de: { punct: '.', q: '?', cap: true },
    es: { punct: '.', q: '?', cap: true },
    ru: { punct: '.', q: '?', cap: true }
  };
  var EN_PRON = {
    i: { s: 'I', o: 'me', p: 'my' }, you: { s: 'you', o: 'you', p: 'your' }, he: { s: 'he', o: 'him', p: 'his' },
    she: { s: 'she', o: 'her', p: 'her' }, we: { s: 'we', o: 'us', p: 'our' }, they: { s: 'they', o: 'them', p: 'their' },
    who: { s: 'who', o: 'whom', p: 'whose' }, what: { s: 'what', o: 'what', p: 'whose' }
  };
  function natForm(id, lang, opts) {
    opts = opts || {};
    var e = ensure().byId[id];
    if (!e) return id;
    var f = e.nat[lang] || e.nat.en || e.nat.zh || id;
    if (lang === 'en') {
      if (e.pos === 'pron' && EN_PRON[id]) {
        if (opts.poss) return EN_PRON[id].p;
        if (opts.obj) return EN_PRON[id].o;
        return EN_PRON[id].s;
      }
      if (e.pos === 'n' && opts.plural) return enPlural(f, id);
    }
    if (lang === 'de' && e.pos === 'n') return capFirst(f);
    return f;
  }
  function natWordRaw(id, lang, opts) { return natForm(id, lang, opts); }

  var NUM_VAL = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, hundred: 100, thousand: 1000 };
  var ZH_CLS = { tree: '棵', flower: '朵', person: '个', child: '个', teacher: '位', student: '个', friend: '个',
    enemy: '个', guest: '位', leader: '位', god: '位', spirit: '个', bird: '只', cat: '只', dog: '只', fish: '条',
    book: '本', letter: '封', river: '条', mountain: '座', city: '座', country: '个', company: '家', car: '辆',
    train: '列', ship: '艘', plane: '架', computer: '台', phone: '部', machine: '台', stone: '块', key: '把',
    door: '扇', window: '扇', room: '间', garden: '座', bridge: '座', island: '座', star: '颗', eye: '只',
    hand: '只', ear: '只', foot: '只', mouth: '张', face: '张', idea: '个', plan: '个', task: '项',
    question: '个', answer: '条', message: '条', news: '条', road: '条', field: '片', cloud: '朵', wave: '道',
    story: '个', word: '个', name: '个', school: '所', house: '座' };

  function renderPhraseNat(ph, lang, opts) {
    opts = opts || {};
    if (!ph) return '';
    var items = ph.items || [];
    var parts = items.map(function (it, idx) {
      var e = ensure().byId[it.c];
      var pos = e ? e.pos : 'n';
      var nv = it.num ? (NUM_VAL[it.num] != null ? NUM_VAL[it.num] : 0) : 0;
      var nounOpts = { plural: !!it.plural || nv > 1 };
      if (lang === 'en' && pos === 'pron') nounOpts.obj = !!opts.obj;
      var head = natForm(it.c, lang, nounOpts);
      if (lang === 'en' && pos === 'pron' && opts.poss) head = EN_PRON[it.c] ? EN_PRON[it.c].p : head;
      if (lang === 'de' && pos === 'n') head = capFirst(head);
      var adjs = (it.adj || []).map(function (a) { return natForm(a, lang, {}); });
      var num = it.num ? natForm(it.num, lang, {}) : '';
      if (lang === 'zh') {
        var prefix = '';
        if (it.gen) prefix += renderPhraseNat(it.gen, 'zh', {}) + '的';
        if (num) prefix += num + (pos === 'n' ? (ZH_CLS[it.c] || '个') : '');
        var adjStr = adjs.length ? adjs.join('') + '的' : '';
        return prefix + adjStr + head;
      }
      if (lang === 'en') {
        var art = '';
        var preGen = '', postGen = '';
        var gph = it.gen && it.gen.items && it.gen.items[0];
        if (gph && (ensure().byId[gph.c] || {}).pos === 'pron') preGen = (EN_PRON[gph.c] ? EN_PRON[gph.c].p : natForm(gph.c, 'en')) + ' ';
        else if (it.gen) postGen = ' of ' + renderPhraseNat(it.gen, 'en', {});
        if (pos === 'n' && !it.num && !preGen) {
          if (!e || !e.mass) art = it.plural ? '' : 'the ';
        }
        if (num) art = num + ' ';
        var adjsEn = adjs.length ? adjs.join(' ') + ' ' : '';
        return preGen + art + adjsEn + head + postGen;
      }
      if (lang === 'ja') {
        var prefJ = '';
        if (it.gen) prefJ += renderPhraseNat(it.gen, 'ja', {}) + 'の';
        if (num) prefJ += num;
        return prefJ + adjs.join('') + head;
      }
      if (lang === 'ko') {
        var prefK = '';
        if (it.gen) prefK += renderPhraseNat(it.gen, 'ko', {}) + '의 ';
        if (num) prefK += num + ' ';
        return prefK + adjs.join(' ') + (adjs.length ? ' ' : '') + head;
      }
      if (lang === 'fr') {
        var g = guessGender(it.c, 'fr');
        var det = '';
        var preGenF = '', genF = '';
        if (it.gen) {
          var gphF = it.gen.items && it.gen.items[0];
          var gposF = gphF ? (ensure().byId[gphF.c] || {}).pos : 'n';
          if (gposF === 'pron' && gphF && frPossBase(gphF.c)) {
            preGenF = frPossForm(gphF.c, g, !!it.plural) + ' ';
          } else {
            var gf = renderPhraseNat(it.gen, 'fr', {});
            if (/^le /.test(gf)) gf = 'du ' + gf.slice(3);
            else if (/^les /.test(gf)) gf = 'des ' + gf.slice(4);
            else if (/^l'/.test(gf)) gf = "de l'" + gf.slice(2);
            else gf = 'de ' + gf;
            genF = ' ' + gf;
          }
        }
        if (pos === 'n' && !num && !preGenF) {
          var base = it.plural ? 'les' : (g === 'f' ? 'la' : 'le');
          var first = head.charAt(0).toLowerCase();
          if (!it.plural && /[aeiouhâàéèêîôû]/.test(first)) det = "l'";
          else det = base + ' ';
        }
        if (num) det = num + ' ';
        var adjF = adjs.length ? ' ' + adjs.join(' ') : '';
        return preGenF + det + head + (pos === 'n' ? adjF : '') + genF;
      }
      if (lang === 'de') {
        var gd = guessGender(it.c, 'de');
        var kase = opts.case || 'nom';
        var possGenD = '', postGenD = '', detD = '';
        if (it.gen) {
          var gphD = it.gen.items && it.gen.items[0];
          var gposD = gphD ? (ensure().byId[gphD.c] || {}).pos : 'n';
          if (gposD === 'pron' && gphD) possGenD = dePossForm(gphD.c, gd, kase, !!it.plural) + ' ';
          else {
            var gdPh = renderPhraseNat(it.gen, 'de', { case: 'dat' });
            if (/^dem /.test(gdPh)) gdPh = 'vom ' + gdPh.slice(4);
            else if (/^der /.test(gdPh)) gdPh = 'von der ' + gdPh.slice(4);
            else if (/^den /.test(gdPh)) gdPh = 'von den ' + gdPh.slice(4);
            else gdPh = 'von ' + gdPh;
            postGenD = ' ' + gdPh;
          }
        }
        if (pos === 'n' && !num && !possGenD) detD = deArticle(gd, !!it.plural, kase) + ' ';
        if (num) detD = num + ' ';
        var adjD = adjs.length ? adjs.join(' ') + ' ' : '';
        var bodyD = (pos === 'n' ? capFirst(head) : head);
        return possGenD + detD + adjD + bodyD + postGenD;
      }
      if (lang === 'es') {
        var ge = guessGender(it.c, 'es');
        var preGenE = '', genE = '', detE = '';
        if (it.gen) {
          var gphE = it.gen.items && it.gen.items[0];
          var gposE = gphE ? (ensure().byId[gphE.c] || {}).pos : 'n';
          if (gposE === 'pron' && gphE) preGenE = esPossForm(gphE.c, ge, !!it.plural) + ' ';
          else {
            var gePh = renderPhraseNat(it.gen, 'es', {});
            if (/^el /.test(gePh)) gePh = 'del ' + gePh.slice(3);
            else gePh = 'de ' + gePh;
            genE = ' ' + gePh;
          }
        }
        if (pos === 'n' && !num && !preGenE) {
          if (it.plural) detE = 'los ';
          else if (ge === 'f') detE = /^a/.test(head) ? 'el ' : 'la ';
          else detE = 'el ';
        }
        if (num) detE = num + ' ';
        var adjE = adjs.length ? ' ' + adjs.join(' ') : '';
        return preGenE + detE + head + adjE + genE;
      }
      if (lang === 'ru') {
        var adjR = adjs.length ? adjs.join(' ') + ' ' : '';
        var genR = '';
        if (it.gen) {
          var gphR = it.gen.items && it.gen.items[0];
          if (gphR && RU_GEN[gphR.c]) genR = ' ' + RU_GEN[gphR.c];
          else genR = ' ' + renderPhraseNat(it.gen, 'ru', {});
        }
        return (num ? num + ' ' : '') + adjR + head + genR;
      }
      return head;
    });
    var sep = (lang === 'zh' || lang === 'ja') ? '' : ' ';
    var jc = { zh: { and: '和', or: '或' }, en: { and: ' and ', or: ' or ' }, ja: { and: 'と', or: 'または' }, ko: { and: '와 ', or: ' 또는 ' }, fr: { and: ' et ', or: ' ou ' }, de: { and: ' und ', or: ' oder ' }, es: { and: ' y ', or: ' o ' }, ru: { and: ' и ', or: ' или ' } }[lang];
    var joiner = (ph.conj === 'or' ? jc.or : jc.and);
    if (items.length > 1) return parts.join(joiner);
    return parts[0] || '';
  }
  var GENDER_OVR = {
    fr: { water: 'f', tree: 'm', life: 'f', light: 'f', starlight: 'f', darkness: 'f', sky: 'm', sun: 'm', moon: 'f', star: 'f', earth: 'f', fire: 'm', wind: 'm', rain: 'f', mountain: 'f', river: 'm', sea: 'f', home: 'f', world: 'm', time: 'm', day: 'm', night: 'f', year: 'f', weather: 'm', abyss: 'm', universe: 'm', origin: 'f', order: 'm', chaos: 'm', logic: 'f', soul: 'f', heart: 'm', dream: 'm', hope: 'f', peace: 'f', war: 'f', freedom: 'f', truth: 'f', knowledge: 'f', wisdom: 'f', word: 'm', language: 'f', name: 'm', book: 'm', story: 'f', friend: 'm', family: 'f', child: 'm', person: 'f', bird: 'm', cat: 'm', dog: 'm', fish: 'm', food: 'f', eye: 'm', hand: 'f', head: 'f', body: 'm', mind: 'm', school: 'f', teacher: 'm', student: 'm', power: 'f', void: 'm' },
    de: { tree: 'm', water: 'n', life: 'n', light: 'n', starlight: 'n', darkness: 'f', sky: 'm', sun: 'f', moon: 'm', star: 'm', earth: 'f', fire: 'n', wind: 'm', rain: 'm', mountain: 'm', river: 'm', sea: 'n', home: 'n', world: 'f', time: 'f', day: 'm', night: 'f', year: 'n', weather: 'n', abyss: 'm', universe: 'n', origin: 'm', order: 'f', chaos: 'n', logic: 'f', soul: 'f', heart: 'n', dream: 'm', hope: 'f', peace: 'm', war: 'm', freedom: 'f', truth: 'f', knowledge: 'n', wisdom: 'f', word: 'n', language: 'f', name: 'm', book: 'n', story: 'f', friend: 'm', family: 'f', child: 'n', person: 'f', bird: 'm', cat: 'f', dog: 'm', fish: 'm', food: 'n', eye: 'n', hand: 'f', head: 'm', body: 'm', mind: 'm', school: 'f', teacher: 'm', student: 'm', power: 'f', void: 'f' },
    es: { water: 'f', tree: 'm', life: 'f', light: 'f', starlight: 'f', darkness: 'f', sky: 'm', sun: 'm', moon: 'f', star: 'f', earth: 'f', fire: 'm', wind: 'm', rain: 'f', mountain: 'f', river: 'm', sea: 'm', home: 'f', world: 'm', time: 'm', day: 'm', night: 'f', year: 'm', weather: 'm', abyss: 'm', universe: 'm', origin: 'm', order: 'm', chaos: 'm', logic: 'f', soul: 'f', heart: 'm', dream: 'm', hope: 'f', peace: 'f', war: 'f', freedom: 'f', truth: 'f', knowledge: 'm', wisdom: 'f', word: 'f', language: 'm', name: 'm', book: 'm', story: 'f', friend: 'm', family: 'f', child: 'm', person: 'f', bird: 'm', cat: 'm', dog: 'm', fish: 'm', food: 'f', eye: 'm', hand: 'f', head: 'f', body: 'm', mind: 'f', school: 'f', teacher: 'm', student: 'm', power: 'm', void: 'm' }
  };
  function guessGender(id, lang) {
    var ov = GENDER_OVR[lang];
    if (ov && ov[id]) return ov[id];
    var e = ensure().byId[id];
    var f = lower(e ? (e.nat[lang] || '') : '');
    if (lang === 'fr') {
      if (/(tion|sion|té|tude|ance|ence|ette|esse|ité|eur)$/.test(f) || /e$/.test(f)) return 'f';
      return 'm';
    }
    if (lang === 'de') {
      if (/(ung|heit|keit|schaft|tät|ion|ik|ie|ei)$/.test(f) || /e$/.test(f)) return 'f';
      if (/(chen|lein|ment|nis)$/.test(f)) return 'n';
      return 'm';
    }
    if (lang === 'es') {
      if (/(ción|sión|dad|tad|tud|umbre|ie|ez)$/.test(f) || /a$/.test(f)) return 'f';
      return 'm';
    }
    return 'm';
  }
  var FR_POSS = { i: 'mon', you: 'ton', he: 'son', she: 'son', we: 'notre', they: 'leur', who: 'son', what: 'son' };
  function frPossBase(id) { return FR_POSS[id] || ''; }
  function frPossForm(id, g, plural) {
    var b = FR_POSS[id] || 'son';
    if (b === 'notre' || b === 'votre' || b === 'leur') return plural ? (b === 'leur' ? 'leurs' : b + 's') : b;
    if (plural) return b + 's';
    if (g === 'f') return b.replace(/on$/, 'a'); // mon->ma, ton->ta, son->sa
    return b;
  }
  var DE_POSS = { i: 'mein', you: 'dein', he: 'sein', she: 'ihr', we: 'unser', they: 'ihr', who: 'sein', what: 'sein' };
  function dePossForm(id, g, kase, plural) {
    var b = DE_POSS[id] || 'sein';
    if (plural) return b + (kase === 'dat' ? 'en' : 'e');
    if (kase === 'dat') return b + (g === 'f' ? 'er' : 'em');
    if (kase === 'acc') return b + (g === 'f' || g === 'n' ? 'e' : 'en');
    return b + (g === 'f' ? 'e' : '');
  }
  var ES_POSS = { i: 'mi', you: 'tu', he: 'su', she: 'su', we: 'nuestro', they: 'su', who: 'su', what: 'su' };
  function esPossForm(id, g, plural) {
    var b = ES_POSS[id] || 'su';
    if (plural) return b === 'nuestro' ? 'nuestros' : b + 's';
    return b === 'nuestro' ? (g === 'f' ? 'nuestra' : 'nuestro') : b;
  }
  function deArticle(g, plural, kase) {
    if (plural) return kase === 'dat' ? 'den' : 'die';
    if (kase === 'dat') return g === 'f' ? 'der' : 'dem';
    if (kase === 'acc') return g === 'f' ? 'die' : (g === 'n' ? 'das' : 'den');
    return g === 'f' ? 'die' : (g === 'n' ? 'das' : 'der');
  }
  var RU_GEN = {
    life: 'жизни', water: 'воды', starlight: 'звёздного света', light: 'света', darkness: 'тьмы', sky: 'неба',
    tree: 'дерева', origin: 'происхождения', word: 'слова', language: 'языка', soul: 'души', heart: 'сердца',
    dream: 'мечты', hope: 'надежды', peace: 'мира', war: 'войны', freedom: 'свободы', truth: 'истины',
    knowledge: 'знания', wisdom: 'мудрости', name: 'имени', book: 'книги', story: 'истории', friend: 'друга',
    family: 'семьи', child: 'ребёнка', person: 'человека', bird: 'птицы', cat: 'кошки', dog: 'собаки',
    fish: 'рыбы', food: 'еды', eye: 'глаза', hand: 'руки', head: 'головы', body: 'тела', mind: 'ума',
    school: 'школы', teacher: 'учителя', student: 'студента', power: 'силы', void: 'пустоты', world: 'мира',
    day: 'дня', night: 'ночи', year: 'года', weather: 'погоды', sun: 'солнца', moon: 'луны', star: 'звезды',
    earth: 'земли', fire: 'огня', wind: 'ветра', rain: 'дождя', mountain: 'горы', river: 'реки', sea: 'моря',
    home: 'дома', time: 'времени', abyss: 'бездны', universe: 'вселенной', order: 'порядка', chaos: 'хаоса', logic: 'логики',
    flower: 'цветка', forest: 'леса', starlight2: 'звёздного света'
  };

  // 自然语言从句渲染

  // 自然语言从句渲染
  var zhPrepMap = function (p, np) {
    if (p === 'with') return '和' + np;
    if (p === 'to') return '向' + np;
    if (p === 'from') return '从' + np;
    if (p === 'about') return '关于' + np;
    if (p === 'for') return '为' + np;
    if (p === 'by') return '由' + np;
    if (p === 'in') return '在' + np + '里';
    if (p === 'under') return '在' + np + '下';
    if (p === 'on') return '在' + np + '上';
    if (p === 'front') return '在' + np + '前';
    if (p === 'behind') return '在' + np + '后';
    if (p === 'near') return '在' + np + '旁';
    if (p === 'over') return '在' + np + '上方';
    if (p === 'out') return '在' + np + '外';
    return '在' + np;
  };
  var enPrepWord = { in: 'in', under: 'under', on: 'on', over: 'over', with: 'with', to: 'to', from: 'from', about: 'about', for: 'for', by: 'by', near: 'near', behind: 'behind', front: 'in front of', out: 'out of' };
  var enConjWord = { and: 'and', or: 'or', but: 'but', so: 'so', if: 'if', when: 'when' };
  var zhConjWord = { and: '而且', or: '或者', but: '但是', so: '所以', if: '如果', when: '当' };

  function enPast(verbId, base) {
    var e = ensure().byId[verbId];
    var irr = EN_IRREG_BY_ID[verbId];
    if (irr) {
      // 找过去式：一般 irr 顺序 [3sg, past, pp, ing] 或自定义；用表求值
      var map = { have: 'had', go: 'went', come: 'came', see: 'saw', speak: 'spoke', read: 'read', write: 'wrote', learn: 'learned', know: 'knew', think: 'thought', understand: 'understood', love: 'loved', want: 'wanted', need: 'needed', give: 'gave', take: 'took', make: 'made', create: 'created', destroy: 'destroyed', open: 'opened', close: 'closed', walk: 'walked', run: 'ran', fly: 'flew', eat: 'ate', drink: 'drank', sleep: 'slept', work: 'worked', play: 'played', help: 'helped', find: 'found', search: 'searched', wait: 'waited', use: 'used', remember: 'remembered', forget: 'forgot', grow: 'grew', decay: 'decayed', change: 'changed', return: 'returned', move: 'moved', flow: 'flowed', shine: 'shone', live: 'lived', die: 'died', exist: 'existed', cycle: 'cycled' };
      if (map[verbId]) return map[verbId];
    }
    var w = lower(base);
    if (/e$/.test(w)) return w + 'd';
    if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ied';
    return w + 'ed';
  }
  function enPP(verbId, base) {
    var e = ensure().byId[verbId];
    var w = lower(base);
    if (e && /e$/.test(w)) return w + 'd';
    if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ied';
    var map = { go: 'gone', come: 'come', see: 'seen', speak: 'spoken', read: 'read', write: 'written', learn: 'learned', know: 'known', think: 'thought', understand: 'understood', give: 'given', take: 'taken', make: 'made', run: 'run', fly: 'flown', eat: 'eaten', drink: 'drunk', sleep: 'slept', find: 'found', forget: 'forgotten', grow: 'grown', flow: 'flowed', shine: 'shone', live: 'lived', die: 'died', have: 'had' };
    return map[verbId] || enPast(verbId, base);
  }
  function enIng(verbId, base) {
    var w = lower(base);
    var map = { die: 'dying', lie: 'lying', run: 'running', swim: 'swimming', begin: 'beginning', stop: 'stopping', get: 'getting', sit: 'sitting', put: 'putting', cut: 'cutting' };
    if (map[verbId]) return map[verbId];
    if (/ie$/.test(w)) return w.slice(0, -2) + 'ying';
    if (/e$/.test(w) && !/(ee|ye|oe)$/.test(w)) return w.slice(0, -1) + 'ing';
    return w + 'ing';
  }
  function en3sg(verbId, base) {
    var w = lower(base);
    var map = { be: 'is', have: 'has', do: 'does', go: 'goes', see: 'sees', speak: 'speaks', read: 'reads', write: 'writes', learn: 'learns', know: 'knows', think: 'thinks', understand: 'understands', love: 'loves', want: 'wants', need: 'needs', give: 'gives', take: 'takes', make: 'makes', create: 'creates', destroy: 'destroys', open: 'opens', close: 'closes', walk: 'walks', run: 'runs', fly: 'flies', eat: 'eats', drink: 'drinks', sleep: 'sleeps', work: 'works', play: 'plays', help: 'helps', find: 'finds', search: 'searches', wait: 'waits', use: 'uses', remember: 'remembers', forget: 'forgets', grow: 'grows', decay: 'decays', change: 'changes', return: 'returns', move: 'moves', flow: 'flows', shine: 'shines', live: 'lives', die: 'dies', exist: 'exists', cycle: 'cycles' };
    if (map[verbId]) return map[verbId];
    if (/(s|x|z|ch|sh)$/.test(w)) return w + 'es';
    if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + 'ies';
    return w + 's';
  }
  function isPluralSubj(ph) {
    if (!ph || !ph.items || !ph.items.length) return false;
    if (ph.items.length > 1) return true;
    var it = ph.items[0];
    if (it.plural) return true;
    if (it.num && NUM_VAL[it.num] > 1) return true;
    if (it.c === 'i' || it.c === 'you' || it.c === 'we' || it.c === 'they') return true;
    var e = ensure().byId[it.c];
    if (e && e.pos === 'noun') return it.plural;
    return false;
  }

  function renderZhClause(cl, first) {
    var out = '';
    var timeAdvs = [], mannerAdvs = [], degree = false;
    (cl.advs || []).forEach(function (a) {
      if (a === 'very') { degree = true; return; }
      if (['today', 'tomorrow', 'yesterday', 'now', 'always', 'never', 'again', 'maybe'].indexOf(a) >= 0) timeAdvs.push(a);
      else mannerAdvs.push(a);
    });
    if (cl.conj && !first) {
      // 句间连词
      out += (zhConjWord[cl.conj] || '') + '，';
    }
    timeAdvs.forEach(function (a) { out += natForm(a, 'zh', {}) + '，'; });
    if (cl.qword) {
      // wh 问句：中文把疑问词放谓语位置
      if (cl.cop && cl.subj) {
        out += renderPhraseNat(cl.subj, 'zh', {});
        out += (cl.neg ? '不是' : '是') + natForm(cl.qword, 'zh', {});
        if (cl.q) out += '吗？'; else out += '？';
        return out;
      }
    }
    if (cl.subj) out += renderPhraseNat(cl.subj, 'zh', {});
    mannerAdvs.forEach(function (a) { out += natForm(a, 'zh', {}); });
    // 系词 / 形容词谓语
    if (cl.cop) {
      if (cl.neg) out += '不是';
      else out += '是';
      if (cl.predAdj) out += (degree ? natForm('very', 'zh', {}) : '') + natForm(cl.predAdj, 'zh', {});
      else if (cl.obj) out += (cl.obj.items && cl.obj.items[0] && cl.obj.items[0].adj && cl.obj.items[0].adj.length && degree ? natForm('very', 'zh', {}) : '') + renderPhraseNat(cl.obj, 'zh', {});
      else if (cl.qword) out += natForm(cl.qword, 'zh', {});
      if (cl.q) out += '吗？'; else out += '。';
      return out;
    }
    // 动词
    if (cl.verb) {
      var e = ensure().byId[cl.verb];
      if (cl.neg) out += (cl.aspect === 'past' ? '没有' : '不');
      // 中文地点状语在动词前（“正在”放在地点状语之后，避免“正在在星光下”）
      (cl.locs || []).forEach(function (l) {
        out += zhPrepMap(l.p, renderPhraseNat(l.ph, 'zh', {}));
      });
      if (cl.aspect === 'prog') out += '正在';
      if (cl.aspect === 'fut') out += '会';
      if (degree) out += natForm('very', 'zh', {});
      var verbZh = natForm(cl.verb, 'zh', {});
      out += verbZh;
      if (cl.aspect === 'past' && !cl.neg) out += '了';
      if (cl.aspect === 'perf') out += '过';
      if (cl.obj) out += renderPhraseNat(cl.obj, 'zh', {});
      if (cl.predAdj) out += natForm(cl.predAdj, 'zh', {});
      if (cl.imp && cl.advs && cl.advs.indexOf('please') >= 0 && !out.startsWith('请')) out = '请' + out;
      if (cl.q) out += (cl.qword ? '' : '吗') + '？'; else out += '。';
      return out;
    }
    if (cl.predAdj) {
      if (cl.neg) out += '不';
      out += (degree ? natForm('very', 'zh', {}) : '') + natForm(cl.predAdj, 'zh', {});
      (cl.locs || []).forEach(function (l) { out += zhPrepMap(l.p, renderPhraseNat(l.ph, 'zh', {})); });
      if (cl.q) out += '吗？'; else out += '。';
      return out;
    }
    // 只有短语
    if (cl.obj) out += renderPhraseNat(cl.obj, 'zh', {});
    (cl.locs || []).forEach(function (l) { out += zhPrepMap(l.p, renderPhraseNat(l.ph, 'zh', {})); });
    if (!out) {
      if (cl.qword) out += natForm(cl.qword, 'zh', {});
      if (cl.q) out += '？'; else out += '。';
    } else out += cl.q ? '？' : '。';
    return out;
  }

  function renderEnClause(cl, first) {
    var out = '';
    var timeAdvs = [], mannerAdvs = [], degree = false;
    (cl.advs || []).forEach(function (a) {
      if (a === 'very') { degree = true; return; }
      if (['today', 'tomorrow', 'yesterday', 'now', 'always', 'never', 'again', 'maybe'].indexOf(a) >= 0) timeAdvs.push(a);
      else mannerAdvs.push(a);
    });
    if (cl.conj && !first) out += (enConjWord[cl.conj] || '') + ' ';
    if (cl.qword && cl.q) out += natForm(cl.qword, 'en', {}) + ' ';
    // 主语
    var subjText = cl.subj ? renderPhraseNat(cl.subj, 'en', {}) : '';
    var subjPlural = isPluralSubj(cl.subj);
    var subj3 = !subjPlural;
    if (cl.imp) {
      if (cl.advs && cl.advs.indexOf('please') >= 0) out += 'Please ';
      if (cl.neg) out += 'do not ';
      if (cl.verb) {
        var baseImp = natForm(cl.verb, 'en', {});
        out += baseImp;
        // search for / wait for
        var eI = ensure().byId[cl.verb];
        if (eI && eI.enprep && cl.obj) out += ' ' + eI.enprep;
        if (cl.obj) out += ' ' + renderPhraseNat(cl.obj, 'en', { obj: true });
      }
      (cl.locs || []).forEach(function (l) { out += ' ' + (enPrepWord[l.p] || l.p) + ' ' + renderPhraseNat(l.ph, 'en', {}); });
      out += (cl.q ? '?' : '.');
      return out;
    }
    if (cl.cop) {
      // 问题倒装
      if (cl.q && !cl.qword) {
        var beQ = subjPlural ? 'Are' : (cl.subj && cl.subj.items && cl.subj.items[0] && cl.subj.items[0].c === 'i' ? 'Am' : 'Is');
        out += beQ + ' ' + subjText + ' ';
        if (cl.neg) out += 'not ';
      } else {
        if (subjText) out += subjText + ' ';
        if (cl.neg) {
          out += subj3 ? "isn't " : "aren't ";
        } else {
          out += subjPlural ? 'are ' : (cl.subj && cl.subj.items && cl.subj.items[0] && cl.subj.items[0].c === 'i' ? 'am ' : 'is ');
        }
      }
      if (cl.predAdj) out += (degree ? 'very ' : '') + natForm(cl.predAdj, 'en', {});
      else if (cl.obj) out += renderPhraseNat(cl.obj, 'en', {});
      else if (cl.qword) out += natForm(cl.qword, 'en', {});
      mannerAdvs.forEach(function (a) { out += ' ' + natForm(a, 'en', {}); });
      (cl.locs || []).forEach(function (l) { out += ' ' + (enPrepWord[l.p] || l.p) + ' ' + renderPhraseNat(l.ph, 'en', {}); });
      timeAdvs.forEach(function (a) { out += ' ' + natForm(a, 'en', {}); });
      out = out.replace(/\s+/g, ' ').trim();
      out += (cl.q ? '?' : '.');
      return out;
    }
    if (cl.verb) {
      var base = natForm(cl.verb, 'en', {});
      var e = ensure().byId[cl.verb];
      var asp = cl.aspect;
      var neg = cl.neg;
      // 问题倒装（一般疑问）
      if (cl.q && !cl.qword) {
        var auxQ;
        if (asp === 'fut') auxQ = 'Will';
        else if (asp === 'prog') auxQ = subjPlural ? 'Are' : 'Is';
        else if (asp === 'perf') auxQ = subjPlural ? 'Have' : 'Has';
        else auxQ = subj3 ? 'Does' : 'Do';
        out += auxQ + ' ' + subjText + ' ' + (neg ? 'not ' : '') + (asp === 'prog' ? enIng(cl.verb, base) : (asp === 'perf' ? enPP(cl.verb, base) : base));
      } else {
        if (subjText) out += subjText + ' ';
        if (neg) {
          if (asp === 'fut') out += 'will not ';
          else if (asp === 'prog') out += (subjPlural ? 'are not ' : 'is not ');
          else if (asp === 'perf') out += (subjPlural ? 'have not ' : 'has not ');
          else if (asp === 'past') out += 'did not ';
          else out += (subj3 ? 'does not ' : 'do not ');
        } else {
          if (asp === 'fut') out += 'will ';
          else if (asp === 'prog') out += (subjPlural ? 'are ' : 'is ');
          else if (asp === 'perf') out += (subjPlural ? 'have ' : 'has ');
          else if (cl.modal === 'can') out += 'can ';
          else if (cl.modal === 'must') out += 'must ';
        }
        if (asp === 'prog') out += enIng(cl.verb, base);
        else if (asp === 'perf') out += enPP(cl.verb, base);
        else if (asp === 'past') out += enPast(cl.verb, base);
        else if (cl.modal) out += base;
        else if (subj3) out += en3sg(cl.verb, base);
        else out += base;
      }
      if (e && e.enprep && cl.obj) out += ' ' + e.enprep;
      if (cl.obj) out += ' ' + renderPhraseNat(cl.obj, 'en', { obj: true });
      if (cl.predAdj) out += ' ' + natForm(cl.predAdj, 'en', {});
      mannerAdvs.forEach(function (a) { out += ' ' + natForm(a, 'en', {}); });
      (cl.locs || []).forEach(function (l) { out += ' ' + (enPrepWord[l.p] || l.p) + ' ' + renderPhraseNat(l.ph, 'en', {}); });
      timeAdvs.forEach(function (a) { out += ' ' + natForm(a, 'en', {}); });
      out += (cl.q ? '?' : '.');
      return out;
    }
    if (cl.predAdj) {
      if (subjText) out += subjText + ' ';
      out += (cl.neg ? 'is not ' : (subjPlural ? 'are ' : 'is ')) + (degree ? 'very ' : '') + natForm(cl.predAdj, 'en', {});
      (cl.locs || []).forEach(function (l) { out += ' ' + (enPrepWord[l.p] || l.p) + ' ' + renderPhraseNat(l.ph, 'en', {}); });
      timeAdvs.forEach(function (a) { out += ' ' + natForm(a, 'en', {}); });
      out += (cl.q ? '?' : '.');
      return out;
    }
    if (cl.obj) out += renderPhraseNat(cl.obj, 'en', {});
    out += (cl.q ? '?' : '.');
    return out;
  }

  // 日语 / 韩语 / 法语 / 德语 / 西班牙语 / 俄语 基础渲染
  function jaConjugateNeg(verbForm) {
    // 只处理常见一段/五段动词的ない形；失败则返回 verbForm+'ない' 前加空格? 用 ～ない 形式
    var w = String(verbForm || '');
    if (w === 'する' || w.endsWith('する')) return w.slice(0, -2) + 'しない';
    if (w === '来る') return '来ない';
    if (/る$/.test(w) && /[いきぎしじちにひびみりえけげせぜてでねへべぺめれ]る$/.test(w)) return w.slice(0, -1) + 'ない';
    var map = { 'う': 'わ', 'く': 'か', 'ぐ': 'が', 'す': 'さ', 'つ': 'た', 'ぬ': 'な', 'ぶ': 'ば', 'む': 'ま', 'る': 'ら' };
    var last = w.slice(-1);
    if (map[last]) return w.slice(0, -1) + map[last] + 'ない';
    return w + 'ない';
  }
  function jaPast(verbForm) {
    var w = String(verbForm || '');
    if (w === 'する' || w.endsWith('する')) return w.slice(0, -2) + 'した';
    if (w === '来る') return '来た';
    if (/[いきぎしじちにひびみりえけげせぜてでねへべぺめれ]る$/.test(w)) return w.slice(0, -1) + 'た';
    var last = w.slice(-1);
    var map = { 'う': 'った', 'つ': 'った', 'る': 'った', 'む': 'んだ', 'ぶ': 'んだ', 'ぬ': 'んだ', 'く': 'いた', 'ぐ': 'いだ', 'す': 'した' };
    if (map[last]) return w.slice(0, -1) + map[last];
    return w + 'た';
  }
  function renderJaClause(cl, first) {
    var toks = [];
    if (cl.conj && !first) toks.push(({ and: 'そして、', or: 'または、', but: 'しかし、', so: 'だから、', if: 'もし', when: '' })[cl.conj] || '');
    (cl.advs || []).forEach(function (a) { if (a !== 'please') toks.push(natForm(a, 'ja', {})); });
    if (cl.qword) toks.push(natForm(cl.qword, 'ja', {}) + 'が');
    if (cl.subj) toks.push(renderPhraseNat(cl.subj, 'ja', {}) + 'は');
    (cl.locs || []).forEach(function (l) {
      var np = renderPhraseNat(l.ph, 'ja', {});
      var tmpl = { in: np + 'の中で', under: np + 'の下で', on: np + 'の上で', with: np + 'と一緒に', to: np + 'へ', from: np + 'から', about: np + 'について', for: np + 'のために', by: np + 'によって', near: np + 'のそばで', behind: np + 'の後ろで', front: np + 'の前で', over: np + 'の上で', out: np + 'の外で' }[l.p] || (np + 'で');
      toks.push(tmpl);
    });
    if (cl.cop) {
      if (cl.predAdj) toks.push(natForm(cl.predAdj, 'ja', {}) + (cl.neg ? 'ではありません' : 'です'));
      else if (cl.obj) toks.push(renderPhraseNat(cl.obj, 'ja', {}) + (cl.neg ? 'ではありません' : 'です'));
      else toks.push(cl.neg ? 'ではありません' : 'です');
    } else if (cl.verb) {
      if (cl.obj) toks.push(renderPhraseNat(cl.obj, 'ja', {}) + 'を');
      var base = natForm(cl.verb, 'ja', {});
      if (cl.aspect === 'past' || cl.aspect === 'perf') base = jaPast(base);
      if (cl.neg) base = jaConjugateNeg(base);
      toks.push(base);
    } else if (cl.predAdj) {
      toks.push(natForm(cl.predAdj, 'ja', {}) + (cl.neg ? 'ではありません' : 'です'));
    } else if (cl.obj) {
      toks.push(renderPhraseNat(cl.obj, 'ja', {}));
    }
    if (cl.advs && cl.advs.indexOf('please') >= 0) toks.unshift('お願いします。');
    var s = toks.filter(Boolean).join('');
    return s + (cl.q ? '？' : '。');
  }
  function koPart(word, cons, vow) {
    var w = String(word || '');
    var last = w.slice(-1);
    var code = last.charCodeAt(0);
    var hasBat = false;
    if (code >= 0xAC00 && code <= 0xD7A3) hasBat = ((code - 0xAC00) % 28) !== 0;
    return w + (hasBat ? cons : vow);
  }
  function renderKoClause(cl, first) {
    var toks = [];
    if (cl.conj && !first) toks.push(({ and: '그리고', or: '또는', but: '그러나', so: '그래서', if: '만약', when: '때' })[cl.conj] || '');
    (cl.advs || []).forEach(function (a) { if (a !== 'please') toks.push(natForm(a, 'ko', {})); });
    if (cl.qword) toks.push(natForm(cl.qword, 'ko', {}) + '이');
    if (cl.subj) toks.push(koPart(renderPhraseNat(cl.subj, 'ko', {}), '은', '는'));
    (cl.locs || []).forEach(function (l) {
      var np = renderPhraseNat(l.ph, 'ko', {});
      var tmpl = { in: np + ' 안에서', under: np + ' 아래에서', on: np + ' 위에서', with: np + '와 함께', to: koPart(np, '으로', '로'), from: koPart(np, '에서', '에서'), about: np + '에 대해', for: np + '를 위해', by: np + '에 의해', near: np + ' 옆에서', behind: np + ' 뒤에서', front: np + ' 앞에서', over: np + ' 위에서', out: np + ' 밖에서' }[l.p] || (np + '에서');
      toks.push(tmpl);
    });
    if (cl.cop) {
      if (cl.predAdj) toks.push(natForm(cl.predAdj, 'ko', {}) + (cl.neg ? ' 아니다' : '이다'));
      else if (cl.obj) toks.push(renderPhraseNat(cl.obj, 'ko', {}) + (cl.neg ? ' 아니다' : '이다'));
      else toks.push(cl.neg ? '아니다' : '이다');
    } else if (cl.verb) {
      if (cl.obj) toks.push(koPart(renderPhraseNat(cl.obj, 'ko', {}), '을', '를'));
      toks.push(renderKoVerb(cl));
    } else if (cl.predAdj) {
      toks.push(natForm(cl.predAdj, 'ko', {}) + (cl.neg ? ' 아니다' : '이다'));
    }
    if (cl.advs && cl.advs.indexOf('please') >= 0) toks.unshift('부탁합니다.');
    return toks.filter(Boolean).join(' ') + (cl.q ? '?' : '.');
  }
  function renderKoVerb(cl) {
    var base = natForm(cl.verb, 'ko', {});
    var stem = String(base).replace(/다$/, '');
    var res = stem;
    if (cl.neg) res += '지 않다';
    else if (cl.aspect === 'past' || cl.aspect === 'perf') res += '었다';
    else res += '다';
    return res;
  }
  var RU_IRR = {
    live: 'живёт', die: 'умирает', grow: 'растёт', decay: 'разрушается', change: 'меняется', return: 'возвращается',
    move: 'движется', flow: 'течёт', shine: 'сияет', see: 'видит', speak: 'говорит', read: 'читает', write: 'пишет',
    learn: 'учится', know: 'знает', think: 'думает', understand: 'понимает', love: 'любит', want: 'хочет', need: 'нуждается',
    give: 'даёт', take: 'берёт', make: 'делает', create: 'создаёт', destroy: 'разрушает', open: 'открывает', close: 'закрывает',
    go: 'идёт', come: 'приходит', walk: 'ходит', run: 'бегает', fly: 'летает', eat: 'ест', drink: 'пьёт', sleep: 'спит',
    work: 'работает', play: 'играет', help: 'помогает', find: 'находит', search: 'ищет', wait: 'ждёт', use: 'использует',
    remember: 'помнит', forget: 'забывает', cycle: 'циркулирует', have: 'имеет', exist: 'существует'
  };
  function ruVerbForm(id) { return RU_IRR[id] || natForm(id, 'ru', {}); }
  // 法语 / 德语 / 西班牙语 / 俄语 基础渲染
  var FR_IRR = {
    be: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], have: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
    go: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], make: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
    know: ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], can: ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
    want: ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], come: ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
    take: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], give: ['donne', 'donnes', 'donne', 'donnons', 'donnez', 'donnent'],
    love: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], speak: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'],
    see: ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], write: ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'],
    read: ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], grow: ['grandis', 'grandis', 'grandit', 'grandissons', 'grandissez', 'grandissent'],
    live: ['vis', 'vis', 'vit', 'vivons', 'vivez', 'vivent'], die: ['meurs', 'meurs', 'meurt', 'mourons', 'mourez', 'meurent']
  };
  var DE_IRR = {
    be: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'], have: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'],
    go: ['gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'], see: ['sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen'],
    speak: ['spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'], eat: ['esse', 'isst', 'isst', 'essen', 'esst', 'essen'],
    sleep: ['schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen'], grow: ['wachse', 'wächst', 'wächst', 'wachsen', 'wachst', 'wachsen'],
    take: ['nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'], give: ['gebe', 'gibst', 'gibt', 'geben', 'gebt', 'geben'],
    know: ['weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen'], make: ['mache', 'machst', 'macht', 'machen', 'macht', 'machen'],
    love: ['liebe', 'liebst', 'liebt', 'lieben', 'liebt', 'lieben'], want: ['will', 'willst', 'will', 'wollen', 'wollt', 'wollen'],
    come: ['komme', 'kommst', 'kommt', 'kommen', 'kommt', 'kommen'], read: ['lese', 'liest', 'liest', 'lesen', 'lest', 'lesen'],
    find: ['finde', 'findest', 'findet', 'finden', 'findet', 'finden'], help: ['helfe', 'hilfst', 'hilft', 'helfen', 'helft', 'helfen']
  };
  var ES_IRR = {
    be: ['soy', 'eres', 'es', 'somos', 'sois', 'son'], have: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
    go: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'], see: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
    speak: ['hablo', 'hablas', 'habla', 'hablamos', 'habláis', 'hablan'], know: ['sé', 'sabes', 'sabe', 'sabemos', 'sabéis', 'saben'],
    make: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'], come: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
    give: ['doy', 'das', 'da', 'damos', 'dais', 'dan'], want: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
    love: ['amo', 'amas', 'ama', 'amamos', 'amáis', 'aman'], read: ['leo', 'lees', 'lee', 'leemos', 'leéis', 'leen'],
    write: ['escribo', 'escribes', 'escribe', 'escribimos', 'escribís', 'escriben'], grow: ['crezco', 'creces', 'crece', 'crecemos', 'crecéis', 'crecen'],
    live: ['vivo', 'vives', 'vive', 'vivimos', 'vivís', 'viven'], die: ['muero', 'mueres', 'muere', 'morimos', 'morís', 'mueren'],
    find: ['encuentro', 'encuentras', 'encuentra', 'encontramos', 'encontráis', 'encuentran']
  };
  function personOf(subj) {
    if (!subj || !subj.items || !subj.items.length) return 3; // 0:1s 1:2s 2:3s 3:1p 4:2p 5:3p
    if (subj.items.length > 1) return 5;
    var it = subj.items[0], c = it.c;
    if (c === 'i') return 0;
    if (c === 'you') return 1;
    if (c === 'we') return 3;
    if (c === 'they') return 5;
    if (c === 'he' || c === 'she' || c === 'who' || c === 'what') return 2;
    return it.plural ? 5 : 2;
  }
  var FR_ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];
  var DE_SEIN = ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'];
  var ES_SER = ['soy', 'eres', 'es', 'somos', 'sois', 'son'];
  function conjugate(lang, verbId, subj) {
    var e = ensure().byId[verbId];
    if (!e) return verbId;
    var base = natForm(verbId, lang, {});
    var p = personOf(subj);
    if (lang === 'fr') {
      if (FR_IRR[verbId]) return FR_IRR[verbId][p];
      var w = base;
      if (/er$/.test(w)) {
        var st = w.slice(0, -2);
        return st + ['e', 'es', 'e', 'ons', 'ez', 'ent'][p];
      }
      if (/ir$/.test(w)) {
        var st2 = w.slice(0, -2);
        return [st2 + 'is', st2 + 'is', st2 + 'it', st2 + 'issons', st2 + 'issez', st2 + 'issent'][p];
      }
      if (/re$/.test(w)) {
        var st3 = w.slice(0, -2);
        return [st3 + 's', st3 + 's', st3, st3 + 'ons', st3 + 'ez', st3 + 'ent'][p];
      }
      return w;
    }
    if (lang === 'de') {
      if (DE_IRR[verbId]) return DE_IRR[verbId][p];
      var w2 = base;
      var st4 = /en$/.test(w2) ? w2.slice(0, -2) : (/n$/.test(w2) ? w2.slice(0, -1) : w2);
      var end = ['e', 'st', 't', 'en', 't', 'en'][p];
      return st4 + end;
    }
    if (lang === 'es') {
      if (ES_IRR[verbId]) return ES_IRR[verbId][p];
      var w3 = base;
      if (/ar$/.test(w3)) { var s = w3.slice(0, -2); return s + ['o', 'as', 'a', 'amos', 'áis', 'an'][p]; }
      if (/er$/.test(w3)) { var s5 = w3.slice(0, -2); return s5 + ['o', 'es', 'e', 'emos', 'éis', 'en'][p]; }
      if (/ir$/.test(w3)) { var s6 = w3.slice(0, -2); return s6 + ['o', 'es', 'e', 'imos', 'ís', 'en'][p]; }
      return w3;
    }
    return base;
  }
  function frPrepJoin(p, np) {
    var m = { in: 'dans', under: 'sous', on: 'sur', with: 'avec', to: 'à', from: 'de', about: 'à propos de', for: 'pour', by: 'par', near: 'près de', behind: 'derrière', front: 'devant', over: 'au-dessus de', out: 'hors de' };
    var w = m[p] || p;
    if ((p === 'to' || p === 'from') && /^(le|les) /.test(np)) {
      var rest = np.replace(/^(le|les) /, '');
      if (p === 'to') return (/^le /.test(np) ? 'au ' : 'aux ') + rest;
      return (/^le /.test(np) ? 'du ' : 'des ') + rest;
    }
    if (p === 'to' && /^à l'/.test(np)) return np;
    return w + ' ' + np;
  }
  function dePrepJoin(p, np) {
    var m = { in: 'in', under: 'unter', on: 'auf', with: 'mit', to: 'zu', from: 'von', about: 'über', for: 'für', by: 'bei', near: 'neben', behind: 'hinter', front: 'vor', over: 'über', out: 'außerhalb' };
    var w = m[p] || p;
    if (/^dem /.test(np)) {
      var rest = np.slice(4);
      if (w === 'in') return 'im ' + rest;
      if (w === 'zu') return 'zum ' + rest;
      if (w === 'von') return 'vom ' + rest;
      if (w === 'unter' || w === 'über') return (w === 'unter' ? 'unter' : 'über') + ' dem ' + rest;
      return w + ' dem ' + rest;
    }
    if (/^der /.test(np)) {
      var rest2 = np.slice(4);
      if (w === 'zu') return 'zur ' + rest2;
      if (w === 'von') return 'von der ' + rest2;
      return w + ' der ' + rest2;
    }
    return w + ' ' + np;
  }
  function esPrepJoin(p, np) {
    var m = { in: 'en', under: 'bajo', on: 'sobre', with: 'con', to: 'a', from: 'de', about: 'sobre', for: 'para', by: 'por', near: 'cerca de', behind: 'detrás de', front: 'delante de', over: 'sobre', out: 'fuera de' };
    var w = m[p] || p;
    if ((p === 'to' || p === 'from') && /^el /.test(np)) return (p === 'to' ? 'al ' : 'del ') + np.slice(3);
    return w + ' ' + np;
  }
  var AUX_ADV_END = true;
  function renderAuxClause(cl, lang, first) {
    var conjW = { fr: { and: 'et', or: 'ou', but: 'mais', so: 'donc', if: 'si', when: 'quand' }, de: { and: 'und', or: 'oder', but: 'aber', so: 'also', if: 'wenn', when: 'als' }, es: { and: 'y', or: 'o', but: 'pero', so: 'así que', if: 'si', when: 'cuando' } }[lang];
    if (lang === 'ru') return renderRuClause(cl, first);
    var out = '', tail = '';
    var degree = (cl.advs || []).indexOf('very') >= 0;
    var endAdvs = (cl.advs || []).filter(function (a) { return a !== 'very'; });
    if (cl.conj && !first) out += (conjW[cl.conj] || '') + ' ';
    var p = personOf(cl.subj);
    var subjNp = cl.subj ? renderPhraseNat(cl.subj, lang, {}) : '';
    if (cl.verb) {
      var vb = conjugate(lang, cl.verb, cl.subj);
      if (subjNp) out += subjNp + ' ';
      if (lang === 'fr') out += cl.neg ? ('ne ' + vb + ' pas') : vb;
      else if (lang === 'de') out += vb + (cl.neg ? ' nicht' : '');
      else if (lang === 'es') out += (cl.neg ? 'no ' : '') + vb;
      if (cl.obj) out += ' ' + renderPhraseNat(cl.obj, lang, { case: lang === 'de' ? 'acc' : 'nom' });
    } else if (cl.cop) {
      var copW = lang === 'fr' ? FR_ETRE[p] : (lang === 'de' ? DE_SEIN[p] : ES_SER[p]);
      if (subjNp) out += subjNp + ' ';
      if (lang === 'fr') out += cl.neg ? ('ne ' + copW + ' pas') : copW;
      else if (lang === 'de') out += copW + (cl.neg ? ' nicht' : '');
      else out += (cl.neg ? 'no ' : '') + copW;
      if (cl.predAdj) out += ' ' + (degree ? natForm('very', lang, {}) + ' ' : '') + natForm(cl.predAdj, lang, {});
      else if (cl.obj) out += ' ' + renderPhraseNat(cl.obj, lang, { case: lang === 'de' ? 'nom' : 'nom' });
    } else if (cl.predAdj) {
      if (subjNp) out += subjNp + ' ';
      if (lang === 'fr') out += 'est ' + (degree ? 'très ' : '') + natForm(cl.predAdj, lang, {});
      else if (lang === 'de') out += 'ist ' + (degree ? 'sehr ' : '') + natForm(cl.predAdj, lang, {});
      else out += 'es ' + (degree ? 'muy ' : '') + natForm(cl.predAdj, lang, {});
      if (cl.neg) out += lang === 'fr' ? ' pas' : (lang === 'de' ? ' nicht' : '');
      // 否定位置修正（简单处理）
      if (cl.neg && lang === 'fr') out = out.replace('est ', 'n\'est pas ');
      if (cl.neg && lang === 'es') out = out.replace('es ', 'no es ');
      if (cl.neg && lang === 'de') out = out.replace('ist ', 'ist nicht ');
    } else if (cl.obj) {
      out += renderPhraseNat(cl.obj, lang, {});
    } else if (subjNp) {
      out += subjNp;
    }
    (cl.locs || []).forEach(function (l) {
      if (lang === 'fr') out += ' ' + frPrepJoin(l.p, renderPhraseNat(l.ph, 'fr', {}));
      else if (lang === 'de') out += ' ' + dePrepJoin(l.p, renderPhraseNat(l.ph, 'de', { case: 'dat' }));
      else if (lang === 'es') out += ' ' + esPrepJoin(l.p, renderPhraseNat(l.ph, 'es', {}));
    });
    endAdvs.forEach(function (a) { tail += ' ' + natForm(a, lang, {}); });
    out = (out + tail).replace(/\s+/g, ' ').trim();
    if (cl.q && !/\?$/.test(out)) {
      if (lang === 'fr') out = 'Est-ce que ' + out.charAt(0).toLowerCase() + out.slice(1) + ' ?';
      else if (lang === 'es') out = '¿' + out + '?';
      else out += '?';
      return out;
    }
    return out + '.';
  }
  function renderRuClause(cl, first) {
    var out = '';
    var conjW = { and: 'и', or: 'или', but: 'но', so: 'поэтому', if: 'если', when: 'когда' };
    var advs = (cl.advs || []).filter(function (a) { return a !== 'very'; });
    var degree = (cl.advs || []).indexOf('very') >= 0;
    if (cl.conj && !first) out += (conjW[cl.conj] || '') + ' ';
    var subj = cl.subj ? renderPhraseNat(cl.subj, 'ru', {}) : '';
    if (cl.cop) {
      if (cl.neg) out += 'не ';
      if (subj) out += subj + ' — ';
      if (cl.predAdj) out += (degree ? 'очень ' : '') + natForm(cl.predAdj, 'ru', {});
      else if (cl.obj) out += renderPhraseNat(cl.obj, 'ru', {});
    } else if (cl.verb) {
      if (subj) out += subj + ' ';
      if (cl.neg) out += 'не ';
      out += ruVerbForm(cl.verb);
      if (cl.obj) out += ' ' + renderPhraseNat(cl.obj, 'ru', {});
    } else if (cl.predAdj) {
      if (subj) out += subj + ' ';
      if (cl.neg) out += 'не ';
      out += (degree ? 'очень ' : '') + natForm(cl.predAdj, 'ru', {});
    } else if (subj) out += subj;
    (cl.locs || []).forEach(function (l) {
      out += ' ' + ruPrep(l.p, renderPhraseNat(l.ph, 'ru', {}));
    });
    advs.forEach(function (a) { out += ' ' + natForm(a, 'ru', {}); });
    out = out.replace(/\s+/g, ' ').trim();
    return out + (cl.q ? '?' : '.');
  }
  function ruPrep(p, np) {
    var m = { in: 'в', under: 'под', on: 'на', with: 'с', to: 'к', from: 'из', about: 'о', for: 'для', by: 'у', near: 'около', behind: 'за', front: 'перед', over: 'над', out: 'вне' };
    return (m[p] || 'в') + ' ' + np;
  }

  function renderNatural(clauses, lang) {
    var notes = [];
    if (lang === 'zh') return { text: clauses.map(function (cl, i) { return renderZhClause(cl, i === 0); }).join(''), notes: notes };
    if (lang === 'en') return { text: clauses.map(function (cl, i) { return renderEnClause(cl, i === 0); }).join(' '), notes: notes };
    if (lang === 'ja') return { text: clauses.map(function (cl, i) { return renderJaClause(cl, i === 0); }).join(' '), notes: notes };
    if (lang === 'ko') return { text: clauses.map(function (cl, i) { return renderKoClause(cl, i === 0); }).join(' '), notes: notes };
    return { text: clauses.map(function (cl, i) { return renderAuxClause(cl, lang, i === 0); }).join(' '), notes: notes };
  }

  // ================================================================ 星级 / 质量分析
  function syntaxLevel(lang) { return META[lang] && META[lang].level || 'basic'; }
  function frameStats(clauses) {
    var c = 0, hasVerb = 0;
    (clauses || []).forEach(function (cl) {
      c++;
      if (cl.verb || cl.cop || cl.predAdj || cl.obj || cl.subj) hasVerb++;
    });
    return { clauses: c, filled: hasVerb };
  }

  // ================================================================ 公共 API：翻译
  function translateSingleWord(text, from, to) {
    var I = ensure();
    var raw = String(text || '').trim().replace(/[.!?。！？]+$/g, '');
    if (!raw) return null;
    // 先尝试源语言词典（不带空格/单 token）
    var tokens = from === 'zh' ? tokenizeZh(raw).filter(function (t) { return !t.punct; }) :
      (from === 'ja' ? tokenizeJa(raw).filter(function (t) { return !t.punct; }) : tokenizeSpaced(raw, from));
    if (tokens.length !== 1) return null;
    var t0 = tokens[0];
    if (!(t0 && t0.kind === 'c')) return null;
    var e = I.byId[t0.id];
    if (!e) return null;
    var out, gloss = [];
    if (META[to].kind === 'con') {
      if (to === 'logos') out = logoAtomFor(e.id, ['x']);
      else {
        out = conStemWord(e.id, to);
        if (e.pos === 'v') out = applyAspect(conStemWord(e.id, to), e.ongoing ? 'prog' : null, to);
      }
      gloss.push({ w: out, label: '词条', role: e.pos.toUpperCase() });
    } else {
      out = natForm(e.id, to, {});
    }
    return {
      ok: true, output: out, gloss: gloss, notes: [], unknown: [], from: from, to: to, singleWord: true, confidence: 1,
      steps: [{ c: e.id, zh: e.nat.zh, en: e.nat.en }]
    };
  }

  // 3.7：无动词方位句归一化（"书在房间里 / 书 in room" → 系词存在句：书在房间里 / Books are in the room）
  function normalizeExprClauses(cls) {
    (cls || []).forEach(function (cl) {
      if (!cl || cl.verb || cl.cop || cl.predAdj || cl.obj) return;
      if (cl.subj && cl.locs && cl.locs.length) cl.cop = true;
    });
    return cls;
  }

  function translateCore(text, from, to, opts) {
    opts = opts || {};
    var I = ensure();
    // 单字/单词直译（同时避免把 "water" 当句子）
    var single = translateSingleWord(text, from, to);
    if (single && META[from].kind === 'con') {
      // 由五语反查单词：如果源词带格/体后缀则应交给句子解析
      // singleWord 能命中说明是裸词
      return Object.assign(single, { phrase: false });
    }
    if (single && META[to].kind === 'con') return Object.assign(single, { phrase: false });
    // 自然→自然：单词也适合直接查词
    if (single && META[from].kind === 'nat' && META[to].kind === 'nat') return Object.assign(single, { phrase: false });

    var analysis;
    if (META[from].kind === 'con') analysis = parseConlang(text, from);
    else analysis = analyzeNatural(text, from);
    var unknown = analysis.unknown || [];
    var clauses = normalizeExprClauses(analysis.clauses || []);
    var notes = [];
    var gloss = [];

    if (!clauses.length || !frameStats(clauses).filled) {
      // 无法解析：保留原文并给出说明
      return {
        ok: false, code: 'unparsed', output: '', gloss: [], notes: ['无法解析这段文本：请使用常用简单句，或检查是否有未收录的词。'],
        unknown: unknown, from: from, to: to, confidence: 0
      };
    }

    var out;
    if (META[to].kind === 'con') {
      var r = renderConlang(clauses, to);
      out = r.text.replace(/^(\S)/, function (m) { return capFirst(m); });
      gloss = r.gloss || [];
      // 五语作为目标时给角色说明
      if (to === 'shangji') notes.push('熵寂语是林栖语的镜像：词形保留同源骨架，语义滑向衰败、剥落与终末（如树 → 朽木 / 骸骨）；语序与格后缀同林栖语但元音后化。');
      if (to === 'lunhui') notes.push('轮回语以四相位观察过程：动词相位按语义落在 -ra（当前）/ -na（创生）/ -tha（暮期）/ -ˀa（归虚）；名词以长元音词干承载循环。');
      if (to === 'hundun') notes.push('混沌语把元音坍缩为 ∝ / ∅ 并保留词尾 ∝ 的多义边界；格与体以简化后缀表示，同一词形允许叠加多种解读。');
      if (to === 'logos') notes.push('逻各斯语把句子压缩为形式化命题（∃ 变量 [ 谓词合取 ]）；时态、语气与程度副词不进入公式。');
      if (to === 'linqi') notes.push('林栖语为 SOV 语序：名词后接格后缀（如 -nȧ 表「在…下」），动词后接体后缀（如 -ȧsÿ 表进行），形容词与属格位于名词前。');
    } else {
      var nr = renderNatural(clauses, to);
      out = nr.text;
      if (['en', 'fr', 'de', 'es', 'ru'].indexOf(to) >= 0) out = capFirst(out);
      (nr.notes || []).forEach(function (n) { notes.push(n); });
      // 目标语言覆盖提示
      if (META[to].level !== 'full') notes.push('目标语言 ' + META[to].name + ' 采用基础句法生成（' + (META[to].level === 'lexicon' ? '词典形与已有短语' : '词典 + 基础句法') + '），复杂句式建议使用中文 / English 或短语库。');
      if (META[from].level !== 'full' && META[from].kind === 'nat') notes.push('源语言 ' + META[from].name + ' 按基础/词典规则解析，复杂句式可能出现误读；常用短句已在短语库中精确匹配。');
    }
    if (unknown.length) notes.unshift('未收录词：' + unknown.join('、') + '（已在译文中保留原词并标注）');
    // 未收录词：附加在输出末尾
    if (unknown.length) out = out.replace(/[.。!?？]+$/, '') + ' ⟦' + unknown.join(' ') + '⟧' + (/[?？]$/.test(text) ? '?' : '.');

    // 将未收录词也作为 gloss 行
    var conf = 1;
    var sFrom = META[from].kind === 'nat' ? META[from].level : 'full';
    var sTo = META[to].kind === 'nat' ? META[to].level : 'full';
    if (unknown.length) conf -= 0.35;
    if (sFrom !== 'full' || sTo !== 'full') conf -= 0.2;
    if (from === 'logos' || to === 'logos') conf -= 0.05;
    conf = Math.max(0.25, Math.round(conf * 100) / 100);

    return {
      ok: true, output: out, gloss: gloss, notes: notes, unknown: unknown, from: from, to: to,
      confidence: conf, phrase: false
    };
  }

  function translate(text, from, to, opts) {
    opts = opts || {};
    ensure();
    var src = String(text == null ? '' : text).trim();
    if (!src) return { ok: false, code: 'empty', output: '', notes: ['请输入要翻译的文本。'], gloss: [], unknown: [], from: from, to: to };
    if (!META[from] || !META[to]) return { ok: false, code: 'lang', output: '', notes: ['未知语言。'], gloss: [], unknown: [] };
    if (from === to) return { ok: true, output: src, gloss: [], notes: [], unknown: [], from: from, to: to, phrase: false, confidence: 1 };
    // 短语库
    if (!opts.noPhrase && META[from].kind === 'nat') {
      var ph = matchPhrase(src, from);
      if (ph) {
        if (META[to].kind === 'nat') {
          return { ok: true, output: ph.nat[to] || '', gloss: [], notes: ['命中常用短语库（' + META[to].name + ' 精确表达）'], unknown: [], from: from, to: to, phrase: true, confidence: 1, phraseId: ph.id };
        }
        var sub = translate(ph.src, 'en', to, { noPhrase: true });
        return {
          ok: sub.ok, output: sub.output, gloss: sub.gloss || [], notes: (sub.notes || []).concat(['由常用短语库生成 ' + META[to].name + ' 表达。']),
          unknown: sub.unknown || [], from: from, to: to, phrase: true, confidence: sub.confidence || 0.9, phraseId: ph.id
        };
      }
    }
    return translateCore(src, from, to, opts);
  }

  // ================================================================ 造词工坊
  function allStemsSet() {
    var I = ensure();
    var sets = { linqi: {}, shangji: {}, lunhui: {}, hundun: {} };
    I.lex.forEach(function (e) { if (e.stems) Object.keys(sets).forEach(function (k) { sets[k][lower(e.stems[k])] = 1; }); });
    return sets;
  }
  function genForgeRoot(seed) {
    var chars = 'ktpsmnlrvdghbzf', vowels = 'aeiou';
    var keys = {};
    function candidate(attempt) {
      var h = hashStr(seed + ':' + attempt);
      var len = attempt % 3 === 2 ? 5 : 4;
      var s = '';
      for (var i = 0; i < len; i++) {
        var x = h >>> ((i * 5) % 20);
        s += (i % 2 === 0) ? chars.charAt(x % chars.length) : vowels.charAt(x % vowels.length);
      }
      return s;
    }
    for (var a = 0; a < 200; a++) {
      var root = candidate(a);
      if (/(.)\1/.test(root)) continue;
      var st = deriveStems(root);
      var used = allStemsSet();
      if (Object.keys(st).some(function (k) { return used[k][lower(st[k])]; })) continue;
      return root;
    }
    return 'kata' + String(Date.now()).slice(-3);
  }
  function forge(input) {
    input = input || {};
    var zh = String(input.zh || '').trim();
    var en = String(input.en || '').trim();
    if (!zh && !en) return { ok: false, error: '请填写中文或英文概念名' };
    var pos = ['n', 'v', 'a', 'adv'].indexOf(input.pos) >= 0 ? input.pos : 'n';
    var root = String(input.root || '').trim().toLowerCase();
    if (root && !/^[a-z]{3,8}$/.test(root)) return { ok: false, error: '词根只能由 3–8 位小写字母组成' };
    var I = ensure();
    if (!root) root = genForgeRoot((zh || en) + '|' + pos);
    var stems = deriveStems(root);
    var used = allStemsSet();
    // 只检查四语词干冲突；显式词根冲突时提示
    var clash = Object.keys(stems).filter(function (k) { return used[k][lower(stems[k])]; });
    if (clash.length) {
      if (input.root) return { ok: false, error: '该词根生成的词形与已有词冲突（' + clash.join('/') + '），请换一个词根' };
      root = genForgeRoot((zh || en) + '|' + pos + '|' + Date.now());
      stems = deriveStems(root);
    }
    var id = 'custom_' + root + '_' + (hashStr(zh + en + Date.now()) % 10000).toString(36);
    var entry = {
      id: id, pos: pos, root: root, custom: true,
      nat: { zh: zh || en, en: en || zh, ja: en || zh, ko: en || zh, fr: en || zh, de: en || zh, es: en || zh, ru: en || zh },
      stems: stems,
      logos: stripDiacritics(root).toUpperCase().replace(/[^A-Z0-9]/g, '') + '({x})'
    };
    return { ok: true, entry: entry };
  }
  function setCustom(list) {
    CUSTOM = (Array.isArray(list) ? list : []).map(makeCustomEntry).filter(Boolean);
    // 清除 tokenizer caches
    tokenizeZh.cache = null; tokenizeJa.cache = null; _vstems = {};
    buildIndex();
    return CUSTOM.length;
  }
  function getCustom() { return CUSTOM.slice(); }

  // ================================================================ 字典与自省
  function lexicon(lang) {
    var I = ensure();
    return I.lex.map(function (e) {
      var o = {
        id: e.id, pos: e.pos, root: e.root, zh: e.nat.zh, en: e.nat.en, nat: e.nat, stems: e.stems, logos: e.logos,
        custom: !!e.custom, opp: e.opp || null, gloss_s: e.gloss_s || null, ongoing: !!e.ongoing, trans: !!e.trans, mass: !!e.mass
      };
      if (lang) o.form = lang === 'logos' ? e.logos : (e.stems[lang] || '');
      return o;
    });
  }
  function wordDetail(id) {
    var I = ensure(), e = I.byId[id];
    if (!e) return null;
    var oe = e.opp ? I.byId[e.opp] : null;
    return {
      id: e.id, pos: e.pos, root: e.root, zh: e.nat.zh, en: e.nat.en, nat: e.nat, stems: e.stems, logos: e.logos,
      shangjiGloss: conLabel(e.id, 'shangji'), custom: !!e.custom, opp: e.opp || null,
      oppEntry: oe ? { id: oe.id, zh: oe.nat.zh, en: oe.nat.en, stems: oe.stems, logos: oe.logos } : null,
      numVal: (typeof NUM_VAL !== 'undefined' && NUM_VAL[e.id] != null) ? NUM_VAL[e.id] : null
    };
  }
  function sample(word, lang, opts) {
    return wordDetail(word);
  }
  function stats() {
    var I = ensure();
    return { concepts: I.lex.length, phrases: DATA.phrases.length, languages: ALL.length, custom: CUSTOM.length };
  }
  function langList() {
    return ALL.map(function (c) { return Object.assign({ code: c }, META[c]); });
  }

  // 首次构建
  buildIndex();

  return {
    LANGS: ALL, NAT: NAT, CON: CON, META: META, CON_CFG: CON_CFG, FUNC: FUNC,
    translate: translate,
    translateCore: translateCore,
    analyze: function (text, lang) { ensure(); return META[lang].kind === 'con' ? parseConlang(text, lang) : analyzeNatural(text, lang); },
    lexicon: lexicon, wordDetail: wordDetail, stats: stats, langList: langList,
    forge: forge, setCustom: setCustom, getCustom: getCustom, deriveStems: deriveStems,
    matchPhrase: matchPhrase, phrases: DATA.phrases, parseLogos: parseLogosFormula,
    normKey: normPhraseKey, conLabel: conLabel, natForm: natForm, applyCase: applyCase,
    render: function (text, lang) { ensure(); var a = META[lang].kind === 'con' ? parseConlang(text, lang) : analyzeNatural(text, lang); var cls = normalizeExprClauses(a.clauses || []); return META[lang].kind === 'con' ? renderConlang(cls, lang) : renderNatural(cls, lang); }
  };
});
