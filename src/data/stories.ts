export interface Story {
  id: number;
  slug: string;
  title: string;
  text: string;
  illustration?: string;
  illustrationCaption?: string;
  seoTitle: string;
  seoDescription: string;
}

export const stories: Story[] = [
  {
    id: 1,
    slug: "katrin-og-kolageymslan",
    title: "Katrín og kolageymslan",
    text: `Einu sinni var karl. Hann átti eina konu og sautján börn. Og þegar átjánda barnið fæddist var ekki meira pláss fyrir börnin í húsinu. Elsta stelpan hún Katrín þurfti því að flytja í kolageymsluna. Kolageymslan var gerð hrein og fín og þangað flutti Katrín. En það gleymdist að segja kolamanninum frá þessu og hann sturtaði kolum í geymsluna eins og vanalega. Kolamolarnir hrundu yfir Katrínu og hún öskraði; Neiiiiii! Mamma og pabbi Katrínu kíktu í herbergið og það var allt orðið svart. Og þá er sagan búinn.`,
    illustration: "/images/katrin-og-kolageymslan.png",
    illustrationCaption: "Kolamolarnir hrundu yfir Katrínu.",
    seoTitle: "Katrín og kolageymslan — Óliver Tumi",
    seoDescription:
      "Saga um Katrínu sem þurfti að flytja í kolageymsluna þegar fjölskyldan varð of stór. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 2,
    slug: "prinsessan-og-skrimsli",
    title: "Prinsessan og skrímslið",
    text: `Einu sinni var konungsríki. Þar bjuggu kóngur, drottning, prinsessa og nokkrir þjónar. Nú byrjar sagan. Einu sinni fyrir langa langa löngu var prinsessa úti að leika sér ásamt þjóninum sínum. Þjónninn sagði henna að passa sig á skrímslunum. Hún hlustaði ekki á þjónsræfilinn því hún trúði ekki á skrímsli. Hún fann helli og fór að leika sér í honum. Þá kom þar stórt og gráðugt skrímsli sem ætlaði að borða hana. Sem betur fer kom lítill dvergur til hjálpar og bjargaði henni frá skrímslinu ljóta. Prinsessan fékk að búa hjá dvergnum og fjölskyldu hans þar til kóngurinn kom að sækja hana. En hann kom morguninn eftir. Köttur út í mýri, setti upp á sig stýri, úti er ævintýri.`,
    illustration: "/images/prinsessan-og-skrimsli.png",
    illustrationCaption: "Sem betur fer kom lítill dvergur til hjálpar.",
    seoTitle: "Prinsessan og skrímslið — Óliver Tumi",
    seoDescription:
      "Ævintýri um prinsessu sem lenti í klípu við skrímsli en dvergur kom henni til hjálpar. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 3,
    slug: "strakurinn-og-snigillinn",
    title: "Strákurinn og snigillinn",
    text: `Einu sinni var strákur sem var alltaf í fýlu. Mamma hans og pabbi buðu honum í bíó en hann fór í fýlu. En svo var hann einu sinni úti að leika sér í roki og vindurinn feykti honum upp á stórt fjall og hann týndist. Svo sá hann lítinn snigil sem mjakaðist þar hægt og rólega. Strákurinn spurði snigilinn hvort hann gæti hjálpað sér því hann hefði fokið frá heimilinu sínu. "Af hverju faukstu"? spurði snigillinn. "Af því ég vildi ekki borða pizzu og ég nennti ekki í bíó" sagði þá strákurinn. "Ef ég á að hjálpa þér þá verður þú að lofa mér að borða matinn þinn og fara í bíó!" sagði snigillinn. "Ég lofa því" sagði strákurinn. Snigillinn sprengdi þá augun í sér hátt upp í loft og benti með þeim og sagði "Þú átt að fara í þessa átt". "Ég skal alltaf muna eftir þér, snigill" sagði strákurinn og gekk heim á leið.`,
    illustration: "/images/strakurinn-og-snigillinn.png",
    illustrationCaption: "Af hverju faukstu?",
    seoTitle: "Strákurinn og snigillinn — Óliver Tumi",
    seoDescription:
      "Saga um strák sem var alltaf í fýlu þar til snigill kenndi honum lexíu. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 4,
    slug: "jolasveinasaga",
    title: "Jólasveinasaga",
    text: `Einu sinni var strákur sem var að labba upp á þaki á húsinu sínu. Hann fann þar tösku sem Jólasveinninn hafði gleymt. En það var enginn strompur á húsinu. Jólasveinninn var farinn á sleðanum sínum og strákurinn var ennþá upp á þaki. Þá er þessi saga búin.`,
    seoTitle: "Jólasveinasaga — Óliver Tumi",
    seoDescription:
      "Stutt saga um strák sem fann tösku Jólasveinsins uppi á þaki. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 5,
    slug: "ormurinn-mikli-og-thrir-strakar",
    title: "Ormurinn mikli og þrír strákar",
    text: `Einu sinni fyrir langa löngu átti kona þrjá stráka og eina stúlku. Einu sinni sem oftar fóru strákarnir út að leika í fótbolta, þeim þótti fótbolti skemmtilegur. Í þetta sinn skoraði elsti bróðirinn mark. Þá reiddist litli bróðir við bróðirinn sem var næst elstur og sagði "Þetta var þér að kenna, þú varst fyrir mér." Þá birtist allt í einu lítill bókaormur og hrópaði til strákanna. "Þið megið ekki vera í fótbolta. Því þá fer allt að snúast um fótbolta, þá hættir allt annað að vera til." Strákarnir urðu hræddir og litli bróðir fór að gráta. Þá sagði bókaormurinn við þá; "ég skal sýna ykkur alvöru galdra." Svo blés hann á fótboltann sem skrúfaðist uppí loftið upp til tunglsins. Hæ hó úti er ævintýri.`,
    illustration: "/images/ormurinn-mikli.png",
    illustrationCaption: "Þið megið ekki vera í fótbolta.",
    seoTitle: "Ormurinn mikli og þrír strákar — Óliver Tumi",
    seoDescription:
      "Ævintýri um bókaorm sem kenndi þremur strákum að lífið snýst ekki bara um fótbolta. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 6,
    slug: "uglan-grimma",
    title: "Uglan grimma",
    text: `Einu sinni var maður sem var ljósmyndari. Einn daginn ákvað hann að fara eitthvað langt til að taka ljósmyndir af fallegu blómi sem var mjög skrautlegt. Hann fór lengst inn í skóginn til að leita að blóminu. Þá allt í einu heyrði hann eitthvað hljóð upp í loftinu fyrir ofan hann. Ljósmyndarinn varð mjög hræddur. Þetta var þá mjög grimm ugla sem ætlaði að taka ljósmyndarann og fara með í hreiðrið sitt. En ljósmyndarinn var heppinn því að skammt var þorp og í þorpinu var veiðimaður. Ljósmyndarinn flýði því í þorpið með ugluna grimmu á eftir sér. Hann bað alla í þorpinu að hjálpa sér en engin vildi hjálpa honum nema veiðimaðurinn sem var reyndar frændi ljósmyndarans. Veiðimaðurinn ætlaði að drepa ugluna en hætti við á síðustu stundu og kom henni fyrir í dýragarði þorpsins í staðinn. Ljósmyndarinn var mjög ánægður með frænda sinn og tók mynd af honum. Ljósmyndarinn fann að lokum fallegt blóm og tók 100 myndir af því. Sagan er þá búinn. Úti er ævintýri. Kötturinn og það allt.`,
    illustration: "/images/uglan-grimma.png",
    illustrationCaption:
      "Ljósmyndarinn flýði því í þorpið með ugluna grimmu á eftir sér.",
    seoTitle: "Uglan grimma — Óliver Tumi",
    seoDescription:
      "Saga um ljósmyndara sem lenti í klemmum með grimmri uglu í skóginum. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 7,
    slug: "skrimsli-ogurlega-og-bornin-tvo",
    title: "Skrímslið ógurlega og börnin tvö",
    text: `Einu sinni fyrir langa löngu voru stelpa og strákur. En þau voru systkini. Pabbi þeirra lofaði þeim að fara með þeim út að leika sér. En hann sagðist ekki geta það því að hann þyrfti að skrifa bókina sína. "Æ, pabbi þú lofaðir!" sagði stelpan. "Já, þú lofaðir!" endurtók strákurinn. "Æj, fyrirgefið mér, en ég get það ekki" sagði pabbinn. Strákurinn og stelpan fóru því ein út að leika sér. Þegar þau voru úti að leika heyrðu þau ógurlegt hljóð langt út í buska sem færðist nær og nær og nær. Hljóðið kom alveg upp að þeim og svo stoppaði það. Allt í einu heyrðist hræðileg rödd: "WRAWRRRR!!! Ég ét ykkur í kvöldmat!". Krakkarnir flúðu í burtu. Pabbi þeirra heyrði óhljóðin en þetta var þá stórt skrímsli. Pabbi barðist við skrímslið með stórum hníf! Skrímslið öskraði: "Nei ég er að deyja!!!" Og svo dó skrímslið. Eftir bardagann flýtti hann sér heim til barnanna sinna og fór út að leika með þeim. "Vitið hvað ég skírði bókina sem ég er að skrifa?" spurði pabbinn. "Nei, hvað heitir hún?" spurðu þau bæði. "Hún heitir Skrímslið ógurlega og börnin tvö". Endir.`,
    seoTitle: "Skrímslið ógurlega og börnin tvö — Óliver Tumi",
    seoDescription:
      "Ævintýri um pabba sem barðist við skrímsli til að vernda börnin sín. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 8,
    slug: "strakurinn-med-geitungabolurnar-thrjar",
    title: "Strákurinn með geitungabólurnar þrjár",
    text: `Einu sinni var strákur sem gæti hafa heitið Óliver Jón. Hann fór einu sinni með foreldrum sínum og systkinum til Þingvalla að tína ber. Óliver Jón settist óvart ofaná geitungabú. Geitungarnir brjáluðust og stungu strákinn þrisvar sinnum. Strákurinn meiddi sig mjög mikið og fór hann að gráta. Hann flúði inn í bíl og pabbi hans hjálpaði honum að losa sig við geitungana. Óliver Jón grét alla leið til Reykjavíkur í bílnum. Systir hans sem sat við hliðina á honum í bílnum spurði mömmu hvort þau gætu farið í sund. Mamma sagði að það væri ekki hægt því að Óliver Jón væri með þrjár geitungabólur á enninu, kinnini og á hálsinum. Sagan er þá búin. Köttur út í mýri setti upp á sig stýri. Úti er ævintýri.`,
    seoTitle: "Strákurinn með geitungabólurnar þrjár — Óliver Tumi",
    seoDescription:
      "Saga um Óliver Jón sem settist á geitungabú á Þingvöllum. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 9,
    slug: "strakurinn-og-aevintyraheimurinn",
    title: "Strákurinn og ævintýraheimurinn",
    text: `Einu sinni var strákur sem hét Óli. Kvöld eitt var hann í stofunni heima hjá sér að hoppa fram og til baka í stofuglugganum. Glugginn var opin og hann varaði sig ekki á því og hann datt út um gluggann. Hann lenti í moldinni fyrir neðan gluggann og hvarf niður. Þá áttaði hann sig á að hann var kominn til annars lands, einskonar leynilands. Hann sá skóg, tré og gróður. Hann sá dýr sem hann hafði aldrei séð áður. Eitt dýrið nálgaðist hann og hann sá að það var með fjögur augu, tvö nef, skott og fjóra munna. Óli var mjög hissa þegar að dýrið byrjaði að tala með öllum munnunum eins og maður. "Ef þú lendir í vandræðum hérna þá get ég kallað í drekann stóra ef þú vilt" sagði skrýtna dýrið við Óla. Óli var í þessum furðuheimi í heila 75 daga og á þeim tíma breyttist hann smátt og smátt í furðudýr. Hann var kominn með fjögur augu, tvö nef, skott og fjóra munna. Nú fannst Óla vera kominn tími til að fara aftur heim til foreldra sinna og kallaði hann því á Drekann stóra. Drekinn baðaði Óla í töfraeldi svo hann breyttist aftur í gamla Óla. Drekinn flaug svo með Óla aftur heim. Þegar Óli var kominn aftur heim til sín sá hann að ekkert hafði breyst og hann var staddur á sama tíma og hann hafði dottið út um gluggann. Óli sagði foreldrum sínum alla söguna. Þá er sagan búin af stráknum sem datt inn í furðuveröldina.`,
    illustration: "/images/aevintyraheimurinn.png",
    illustrationCaption:
      "Eitt dýrið nálgaðist hann og hann sá að það var með fjögur augu, tvö nef, skott og fjóra munna.",
    seoTitle: "Strákurinn og ævintýraheimurinn — Óliver Tumi",
    seoDescription:
      "Ævintýri um Óla sem datt inn í furðuheim þar sem dýrin höfðu fjögur augu og tóku tal. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 10,
    slug: "stelpan-og-draugarnir-thrir",
    title: "Stelpan og draugarnir þrír",
    text: `Lítil stelpa var einu sinni úti að leika sér. Hún sá stóran kastala þar sem draugarnir þrír bjuggu. Hún heyrði brak og bresti, og þá flúði hún burt frá þeim. Hún kallaði; "Hjálp, mamma og pabbi! Hjááááálp!". Hún tók vasaljósið sitt og lýsti á draugana þrjá svo þeir dóu. Köttur út í mýri, setti upp á sig stýri, úti er ævintýri.`,
    illustration: "/images/stelpan-og-draugarnir.png",
    illustrationCaption:
      "Hún sá stóran kastala þar sem draugarnir þrír bjuggu.",
    seoTitle: "Stelpan og draugarnir þrír — Óliver Tumi",
    seoDescription:
      "Saga um litla stelpu sem sigraði þrjá drauga með vasaljósi. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
  {
    id: 11,
    slug: "stelpan-sem-meiddi-sig-a-hofdinu",
    title: "Stelpan sem meiddi sig á höfðinu",
    text: `Einu sinni var stelpa. Hún var í skólanum sínum þegar hún meiddi sig á höfðinu og það blæddi rosalega úr sárinu. Mamma hennar kom og fór með hana uppá sjúkrahús. En þá var sjúkrahúsið lokað og enginn komst inn. Þá birtist allt í einu álfadís með sprota í hendi. Álfadísin lagði sprotann á höfuð stelpunnar, sárið greri og það hætti að blæða. Mamman sagði; "Ó fallega álfadís takk fyrir að hjálpa okkur og láta sárið gróa". Stelpan var yfir sig glöð og sagði við álfadísina: "Þú mátt búa hjá mér í koddanum mínum. Þá verð ég alltaf örugg og okkur líður vel".`,
    seoTitle: "Stelpan sem meiddi sig á höfðinu — Óliver Tumi",
    seoDescription:
      "Saga um stelpu sem álfadís læknaði þegar sjúkrahúsið var lokað. Úr barnabókinni Óliver Tumi, segðu mér sögu.",
  },
];

export const foreword = {
  title: "Tildrög bókarinnar",
  author: "Guðni Ágústsson",
  text: `Óliver Tumi er ósköp venjulegur sex ára drengur. Hann er orðinn að sérstakri persónu og karakterinn er að mótast. Hann er fyrirferðamikill og uppátækjasamur hversdagslega. Maður finnur við kynni að í honum búa margir menn. Hann er samt hlýr og notalegur afadrengur. Nú er hann byrjaður í grunnskóla hefur mikinn áhuga á náminu og vill verða bestur segir hann. Hann fær góða dóma hjá kennurum sínum sem duglegur strákur. Í skólanum er Fjósið þar sem krakkarnir drepa tímann dag hvern með gæslumanninum að námi loknu. Fljótlega fór Óliver Tumi að sýna foringjatakta sem aðallega birtust í því að hann vildi hafa sögustund, fór uppá stól og skáldaði uppúr sér ævintýri. Einn daginn stakk hann uppá því við gæslumanninn að hann skrifaði jafnóðum á blað söguna eða ævintýrið. Krökkunum þótti sögustundin skemmtileg og gæslumaðurinn skráði niður í hvert sinn ekki alltaf sá sami. Hann færði föður sínum hina skrifuðu sögu jafnóðum og bað hann um að setja hana í tölvuna. Einn daginn kvað piltur uppúr með það að hann væri rithöfundur og ætlaði að gefa út jólabók. Eftir þessa ákvörðun bað hann jafnan gæslumanninn að koma afsíðis og skrá söguna annars myndu krakkarnir ekki kaupa bókina hans. Sögur Ólivers Tuma eru í raun þjóðleg ævintýri eða örsögur sem fá snöggan og skemmtilegan endi með einhverri óvæntri uppákomu. Hvernig sögurnar verða til í kolli skáldsins veit afí ekki en þær renna uppúr honum formfastar og skýrar. Óliver Tumi á ekki langt að sækja sagnahefð því afí hans er þetta ritar fór uppá stól í stofunni á Brúnastöðum og hélt ræður yfir systkinum sínum, sagðist vilja verða prestur. Langafi hans Ágúst á Brúnastöðum varð læs fimm ára og kaupmaðurinn í Vesturbúðinni á Eyrarbakka fékk strákinn til að lesa sögur upphátt fyrir gesti búðarinnar við mikla athygli og hrós. Ég þakka foreldrum Ólivers Tuma þeim Brynju og Auðunni og gæslufólkinu í Fjósinu fyrir að taka drenginn alvarlega. Ég veit að lesendur fagna þessari skemmtilegu bók sem listamaðurinn Hallur Karl hefur myndskreytt. Og vonandi kallar bókin fram sagnahefð og fleiri unga rithöfunda.`,
};

export const authorBio = {
  photo: "/images/hofundur.png",
  text: `Höfundur bókarinnar er Óliver Tumi Auðunsson, fæddur í Reykjavík 15. september 2005. Óliver Tumi er í fyrsta bekk í Sæmundarskóla í Grafarholti. Hann varð strax á unga aldri frjór og hugmyndaríkur strákur. Honum finnst mjög gaman að segja sögur. Flestar eru samdar á staðnum og sumar hverjar byggðar á eigin reynslu í lífinu. Hann ákvað sjálfur að vera með í jólabókaflóðinu og gefa þessar sögur út. Núna er þessi bók orðin að veruleika með fallegum myndum eftir listamanninn Hall Karl Hinriksson. Það er von okkar að bókinni verði vel tekið, en hluti af sölu bókarinnar rennur til Styrktarfélags lamaðra og fatlaðra.`,
  parents: "Auðunn Sólberg Valsson og Brynja Guðnadóttir",
};
