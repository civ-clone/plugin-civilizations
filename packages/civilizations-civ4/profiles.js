"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaderTraits = exports.startingAdvances = void 0;
const Civilizations_1 = require("@civ-clone/civilizations/Civilizations");
const Leaders_1 = require("@civ-clone/civilizations/Leaders");
const AbdAlMalik_1 = __importDefault(require("@civ-clone/base-civilizations/Arabian/Leaders/AbdAlMalik"));
const Abiodun_1 = __importDefault(require("@civ-clone/base-civilizations/Yoruba/Leaders/Abiodun"));
const AblaiKhan_1 = __importDefault(require("@civ-clone/base-civilizations/Kazakh/Leaders/AblaiKhan"));
const AdenAbdullahOsman_1 = __importDefault(require("@civ-clone/base-civilizations/Somali/Leaders/AdenAbdullahOsman"));
const Afghan_1 = __importDefault(require("@civ-clone/base-civilizations/Afghan/Afghan"));
const AfonsoI_1 = __importDefault(require("@civ-clone/base-civilizations/Portuguese/Leaders/AfonsoI"));
const AhmadAlMansur_1 = __importDefault(require("@civ-clone/base-civilizations/Moroccan/Leaders/AhmadAlMansur"));
const AhmadShahDurrani_1 = __importDefault(require("@civ-clone/base-civilizations/Afghan/Leaders/AhmadShahDurrani"));
const AlbertI_1 = __importDefault(require("@civ-clone/base-civilizations/Belgian/Leaders/AlbertI"));
const AlexandruIoanCuza_1 = __importDefault(require("@civ-clone/base-civilizations/Romanian/Leaders/AlexandruIoanCuza"));
const Algirdas_1 = __importDefault(require("@civ-clone/base-civilizations/Lithuanian/Leaders/Algirdas"));
const AmanullahKhan_1 = __importDefault(require("@civ-clone/base-civilizations/Afghan/Leaders/AmanullahKhan"));
const Andrianampoinimerina_1 = __importDefault(require("@civ-clone/base-civilizations/Malagasy/Leaders/Andrianampoinimerina"));
const Araweelo_1 = __importDefault(require("@civ-clone/base-civilizations/Somali/Leaders/Araweelo"));
const Argentine_1 = __importDefault(require("@civ-clone/base-civilizations/Argentine/Argentine"));
const ArnulfoArias_1 = __importDefault(require("@civ-clone/base-civilizations/Panamanian/Leaders/ArnulfoArias"));
const ArwaAlSulayhi_1 = __importDefault(require("@civ-clone/base-civilizations/Arabian/Leaders/ArwaAlSulayhi"));
const Asparuh_1 = __importDefault(require("@civ-clone/base-civilizations/Bulgarian/Leaders/Asparuh"));
const BartolomeMitre_1 = __importDefault(require("@civ-clone/base-civilizations/Argentine/Leaders/BartolomeMitre"));
const BasilII_1 = __importDefault(require("@civ-clone/base-civilizations/Byzantine/Leaders/BasilII"));
const Belgian_1 = __importDefault(require("@civ-clone/base-civilizations/Belgian/Belgian"));
const BelisarioPorras_1 = __importDefault(require("@civ-clone/base-civilizations/Panamanian/Leaders/BelisarioPorras"));
const BernardinoRivadavia_1 = __importDefault(require("@civ-clone/base-civilizations/Argentine/Leaders/BernardinoRivadavia"));
const BolesawITheBrave_1 = __importDefault(require("@civ-clone/base-civilizations/Polish/Leaders/BolesawITheBrave"));
const Boran_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Persian/Boran"));
const BorisI_1 = __importDefault(require("@civ-clone/base-civilizations/Bulgarian/Leaders/BorisI"));
const BrianBoru_1 = __importDefault(require("@civ-clone/base-civilizations/Irish/Leaders/BrianBoru"));
const Bulgarian_1 = __importDefault(require("@civ-clone/base-civilizations/Bulgarian/Bulgarian"));
const CGEMannerheim_1 = __importDefault(require("@civ-clone/base-civilizations/Finnish/Leaders/CGEMannerheim"));
const Canadian_1 = __importDefault(require("@civ-clone/base-civilizations/Canadian/Canadian"));
const Canasatego_1 = __importDefault(require("@civ-clone/base-civilizations/Iroquois/Leaders/Canasatego"));
const CarolI_1 = __importDefault(require("@civ-clone/base-civilizations/Romanian/Leaders/CarolI"));
const Cartimandua_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Celtic/Cartimandua"));
const CasimirIIITheGreat_1 = __importDefault(require("@civ-clone/base-civilizations/Polish/Leaders/CasimirIIITheGreat"));
const CharlesIV_1 = __importDefault(require("@civ-clone/base-civilizations/Czech/Leaders/CharlesIV"));
const ChristianIV_1 = __importDefault(require("@civ-clone/base-civilizations/Danish/Leaders/ChristianIV"));
const Cleopatra_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Egyptian/Cleopatra"));
const Colombian_1 = __importDefault(require("@civ-clone/base-civilizations/Colombian/Colombian"));
const Czech_1 = __importDefault(require("@civ-clone/base-civilizations/Czech/Czech"));
const Danish_1 = __importDefault(require("@civ-clone/base-civilizations/Danish/Danish"));
const DavidI_1 = __importDefault(require("@civ-clone/base-civilizations/Scottish/Leaders/DavidI"));
const Dido_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Carthaginian/Dido"));
const DoamnaChiajna_1 = __importDefault(require("@civ-clone/base-civilizations/Romanian/Leaders/DoamnaChiajna"));
const DomingoFaustinoSarmiento_1 = __importDefault(require("@civ-clone/base-civilizations/Argentine/Leaders/DomingoFaustinoSarmiento"));
const DondukKuular_1 = __importDefault(require("@civ-clone/base-civilizations/Tuvan/Leaders/DondukKuular"));
const DostMohammadKhan_1 = __importDefault(require("@civ-clone/base-civilizations/Afghan/Leaders/DostMohammadKhan"));
const EamonDeValera_1 = __importDefault(require("@civ-clone/base-civilizations/Irish/Leaders/EamonDeValera"));
const EdmundBarton_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Australian/EdmundBarton"));
const FifthDalaiLama_1 = __importDefault(require("@civ-clone/base-civilizations/Tibetan/Leaders/FifthDalaiLama"));
const Finnish_1 = __importDefault(require("@civ-clone/base-civilizations/Finnish/Finnish"));
const FranciscoDePaulaSantander_1 = __importDefault(require("@civ-clone/base-civilizations/Colombian/Leaders/FranciscoDePaulaSantander"));
const FrederickBarbarossa_1 = __importDefault(require("@civ-clone/base-civilizations/HolyRoman/Leaders/FrederickBarbarossa"));
const Gediminas_1 = __importDefault(require("@civ-clone/base-civilizations/Lithuanian/Leaders/Gediminas"));
const GetulioVargas_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Brazilian/GetulioVargas"));
const GrainneNiMhaille_1 = __importDefault(require("@civ-clone/base-civilizations/Irish/Leaders/GrainneNiMhaille"));
const Gudea_1 = __importDefault(require("@civ-clone/base-civilizations/Sumerian/Leaders/Gudea"));
const HarunAlRashid_1 = __importDefault(require("@civ-clone/base-civilizations/Arabian/Leaders/HarunAlRashid"));
const HattusiliI_1 = __importDefault(require("@civ-clone/base-civilizations/Hittite/Leaders/HattusiliI"));
const HenryTheNavigator_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Portuguese/HenryTheNavigator"));
const Hiawatha_1 = __importDefault(require("@civ-clone/base-civilizations/Iroquois/Leaders/Hiawatha"));
const Hittite_1 = __importDefault(require("@civ-clone/base-civilizations/Hittite/Hittite"));
const Hungarian_1 = __importDefault(require("@civ-clone/base-civilizations/Hungarian/Hungarian"));
const HusaynBayqara_1 = __importDefault(require("@civ-clone/base-civilizations/Timurid/Leaders/HusaynBayqara"));
const IreneOfAthens_1 = __importDefault(require("@civ-clone/base-civilizations/Byzantine/Leaders/IreneOfAthens"));
const Irish_1 = __importDefault(require("@civ-clone/base-civilizations/Irish/Irish"));
const Iroquois_1 = __importDefault(require("@civ-clone/base-civilizations/Iroquois/Iroquois"));
const IsabelPrincessImperial_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Brazilian/IsabelPrincessImperial"));
const IsabellaClaraEugenia_1 = __importDefault(require("@civ-clone/base-civilizations/Belgian/Leaders/IsabellaClaraEugenia"));
const IvanAsenII_1 = __importDefault(require("@civ-clone/base-civilizations/Bulgarian/Leaders/IvanAsenII"));
const IvanMazepa_1 = __importDefault(require("@civ-clone/base-civilizations/Ukrainian/Leaders/IvanMazepa"));
const Jadwiga_1 = __importDefault(require("@civ-clone/base-civilizations/Polish/Leaders/Jadwiga"));
const JanIIISobieski_1 = __importDefault(require("@civ-clone/base-civilizations/Polish/Leaders/JanIIISobieski"));
const JanSmuts_1 = __importDefault(require("@civ-clone/base-civilizations/SouthAfrican/Leaders/JanSmuts"));
const JanibekKhan_1 = __importDefault(require("@civ-clone/base-civilizations/Kazakh/Leaders/JanibekKhan"));
const JanisCakste_1 = __importDefault(require("@civ-clone/base-civilizations/Latvian/Leaders/JanisCakste"));
const JayasthitiMalla_1 = __importDefault(require("@civ-clone/base-civilizations/Nepalese/Leaders/JayasthitiMalla"));
const Jigonhsasee_1 = __importDefault(require("@civ-clone/base-civilizations/Iroquois/Leaders/Jigonhsasee"));
const JoanOfArc_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/French/JoanOfArc"));
const JohnAMacdonald_1 = __importDefault(require("@civ-clone/base-civilizations/Canadian/Leaders/JohnAMacdonald"));
const JuanPeron_1 = __importDefault(require("@civ-clone/base-civilizations/Argentine/Leaders/JuanPeron"));
const JungBahadurRana_1 = __importDefault(require("@civ-clone/base-civilizations/Nepalese/Leaders/JungBahadurRana"));
const KJStahlberg_1 = __importDefault(require("@civ-clone/base-civilizations/Finnish/Leaders/KJStahlberg"));
const Kaloyan_1 = __importDefault(require("@civ-clone/base-civilizations/Bulgarian/Leaders/Kaloyan"));
const KarlisUlmanis_1 = __importDefault(require("@civ-clone/base-civilizations/Latvian/Leaders/KarlisUlmanis"));
const KasymKhan_1 = __importDefault(require("@civ-clone/base-civilizations/Kazakh/Leaders/KasymKhan"));
const Kazakh_1 = __importDefault(require("@civ-clone/base-civilizations/Kazakh/Kazakh"));
const KennethMacAlpin_1 = __importDefault(require("@civ-clone/base-civilizations/Scottish/Leaders/KennethMacAlpin"));
const KereiKhan_1 = __importDefault(require("@civ-clone/base-civilizations/Kazakh/Leaders/KereiKhan"));
const KhertekAnchimaaToka_1 = __importDefault(require("@civ-clone/base-civilizations/Tuvan/Leaders/KhertekAnchimaaToka"));
const KosemSultan_1 = __importDefault(require("@civ-clone/base-civilizations/Ottoman/Leaders/KosemSultan"));
const Kubaba_1 = __importDefault(require("@civ-clone/base-civilizations/Sumerian/Leaders/Kubaba"));
const LadySixSky_1 = __importDefault(require("@civ-clone/base-civilizations/Mayan/Leaders/LadySixSky"));
const LajosKossuth_1 = __importDefault(require("@civ-clone/base-civilizations/Hungarian/Leaders/LajosKossuth"));
const LalitTripuraSundari_1 = __importDefault(require("@civ-clone/base-civilizations/Nepalese/Leaders/LalitTripuraSundari"));
const Latvian_1 = __importDefault(require("@civ-clone/base-civilizations/Latvian/Latvian"));
const LeopoldI_1 = __importDefault(require("@civ-clone/base-civilizations/Belgian/Leaders/LeopoldI"));
const LesterBPearson_1 = __importDefault(require("@civ-clone/base-civilizations/Canadian/Leaders/LesterBPearson"));
const Libuse_1 = __importDefault(require("@civ-clone/base-civilizations/Czech/Leaders/Libuse"));
const Lithuanian_1 = __importDefault(require("@civ-clone/base-civilizations/Lithuanian/Lithuanian"));
const LouisBotha_1 = __importDefault(require("@civ-clone/base-civilizations/SouthAfrican/Leaders/LouisBotha"));
const MahmudShah_1 = __importDefault(require("@civ-clone/base-civilizations/Malay/Leaders/MahmudShah"));
const Malagasy_1 = __importDefault(require("@civ-clone/base-civilizations/Malagasy/Malagasy"));
const Malay_1 = __importDefault(require("@civ-clone/base-civilizations/Malay/Malay"));
const MansurShah_1 = __importDefault(require("@civ-clone/base-civilizations/Malay/Leaders/MansurShah"));
const ManuelAmadorGuerrero_1 = __importDefault(require("@civ-clone/base-civilizations/Panamanian/Leaders/ManuelAmadorGuerrero"));
const ManuelI_1 = __importDefault(require("@civ-clone/base-civilizations/Portuguese/Leaders/ManuelI"));
const Maori_1 = __importDefault(require("@civ-clone/base-civilizations/Maori/Maori"));
const MargaretI_1 = __importDefault(require("@civ-clone/base-civilizations/Danish/Leaders/MargaretI"));
const MariaI_1 = __importDefault(require("@civ-clone/base-civilizations/Portuguese/Leaders/MariaI"));
const MariaII_1 = __importDefault(require("@civ-clone/base-civilizations/Portuguese/Leaders/MariaII"));
const MariaTheresa_1 = __importDefault(require("@civ-clone/base-civilizations/Hungarian/Leaders/MariaTheresa"));
const MaryOfHungary_1 = __importDefault(require("@civ-clone/base-civilizations/Hungarian/Leaders/MaryOfHungary"));
const MaryQueenOfScots_1 = __importDefault(require("@civ-clone/base-civilizations/Scottish/Leaders/MaryQueenOfScots"));
const MatthiasCorvinus_1 = __importDefault(require("@civ-clone/base-civilizations/Hungarian/Leaders/MatthiasCorvinus"));
const MatusCakTrenciansky_1 = __importDefault(require("@civ-clone/base-civilizations/Slovak/Leaders/MatusCakTrenciansky"));
const MauriceOfNassau_1 = __importDefault(require("@civ-clone/base-civilizations/Dutch/Leaders/MauriceOfNassau"));
const MichaelCollins_1 = __importDefault(require("@civ-clone/base-civilizations/Irish/Leaders/MichaelCollins"));
const MichaelTheBrave_1 = __importDefault(require("@civ-clone/base-civilizations/Romanian/Leaders/MichaelTheBrave"));
const Mindaugas_1 = __importDefault(require("@civ-clone/base-civilizations/Lithuanian/Leaders/Mindaugas"));
const MohammedAbdullahHassan_1 = __importDefault(require("@civ-clone/base-civilizations/Somali/Leaders/MohammedAbdullahHassan"));
const MohammedV_1 = __importDefault(require("@civ-clone/base-civilizations/Moroccan/Leaders/MohammedV"));
const MongushBuyanBadyrgy_1 = __importDefault(require("@civ-clone/base-civilizations/Tuvan/Leaders/MongushBuyanBadyrgy"));
const Moroccan_1 = __importDefault(require("@civ-clone/base-civilizations/Moroccan/Moroccan"));
const MoulayIsmail_1 = __importDefault(require("@civ-clone/base-civilizations/Moroccan/Leaders/MoulayIsmail"));
const MursiliI_1 = __importDefault(require("@civ-clone/base-civilizations/Hittite/Leaders/MursiliI"));
const NelsonMandela_1 = __importDefault(require("@civ-clone/base-civilizations/SouthAfrican/Leaders/NelsonMandela"));
const Nepalese_1 = __importDefault(require("@civ-clone/base-civilizations/Nepalese/Nepalese"));
const Oduduwa_1 = __importDefault(require("@civ-clone/base-civilizations/Yoruba/Leaders/Oduduwa"));
const OlgaOfKyiv_1 = __importDefault(require("@civ-clone/base-civilizations/Ukrainian/Leaders/OlgaOfKyiv"));
const Oranmiyan_1 = __importDefault(require("@civ-clone/base-civilizations/Yoruba/Leaders/Oranmiyan"));
const Orompoto_1 = __importDefault(require("@civ-clone/base-civilizations/Yoruba/Leaders/Orompoto"));
const OsmanI_1 = __importDefault(require("@civ-clone/base-civilizations/Ottoman/Leaders/OsmanI"));
const OttoTheGreat_1 = __importDefault(require("@civ-clone/base-civilizations/HolyRoman/Leaders/OttoTheGreat"));
const OttokarII_1 = __importDefault(require("@civ-clone/base-civilizations/Czech/Leaders/OttokarII"));
const Panamanian_1 = __importDefault(require("@civ-clone/base-civilizations/Panamanian/Panamanian"));
const Parameswara_1 = __importDefault(require("@civ-clone/base-civilizations/Malay/Leaders/Parameswara"));
const Polish_1 = __importDefault(require("@civ-clone/base-civilizations/Polish/Polish"));
const PotatauTeWherowhero_1 = __importDefault(require("@civ-clone/base-civilizations/Maori/Leaders/PotatauTeWherowhero"));
const Pribina_1 = __importDefault(require("@civ-clone/base-civilizations/Slovak/Leaders/Pribina"));
const PrincessMilica_1 = __importDefault(require("@civ-clone/base-civilizations/Serbian/Leaders/PrincessMilica"));
const PrithviNarayanShah_1 = __importDefault(require("@civ-clone/base-civilizations/Nepalese/Leaders/PrithviNarayanShah"));
const Puduhepa_1 = __importDefault(require("@civ-clone/base-civilizations/Hittite/Leaders/Puduhepa"));
const RadamaI_1 = __importDefault(require("@civ-clone/base-civilizations/Malagasy/Leaders/RadamaI"));
const RafaelNunez_1 = __importDefault(require("@civ-clone/base-civilizations/Colombian/Leaders/RafaelNunez"));
const RajendraLaxmi_1 = __importDefault(require("@civ-clone/base-civilizations/Nepalese/Leaders/RajendraLaxmi"));
const RanavalonaI_1 = __importDefault(require("@civ-clone/base-civilizations/Malagasy/Leaders/RanavalonaI"));
const RanavalonaIII_1 = __importDefault(require("@civ-clone/base-civilizations/Malagasy/Leaders/RanavalonaIII"));
const Rasoherina_1 = __importDefault(require("@civ-clone/base-civilizations/Malagasy/Leaders/Rasoherina"));
const RatuHijau_1 = __importDefault(require("@civ-clone/base-civilizations/Malay/Leaders/RatuHijau"));
const RedCloud_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Sioux/RedCloud"));
const RobertMenzies_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Australian/RobertMenzies"));
const RobertTheBruce_1 = __importDefault(require("@civ-clone/base-civilizations/Scottish/Leaders/RobertTheBruce"));
const Romanian_1 = __importDefault(require("@civ-clone/base-civilizations/Romanian/Romanian"));
const SayyidaAlHurra_1 = __importDefault(require("@civ-clone/base-civilizations/Moroccan/Leaders/SayyidaAlHurra"));
const Scottish_1 = __importDefault(require("@civ-clone/base-civilizations/Scottish/Scottish"));
const SejongTheGreat_1 = __importDefault(require("@civ-clone/base-civilizations/Korean/Leaders/SejongTheGreat"));
const Seondeok_1 = __importDefault(require("@civ-clone/base-civilizations/Korean/Leaders/Seondeok"));
const Serbian_1 = __importDefault(require("@civ-clone/base-civilizations/Serbian/Serbian"));
const ShahRukh_1 = __importDefault(require("@civ-clone/base-civilizations/Timurid/Leaders/ShahRukh"));
const Shulgi_1 = __importDefault(require("@civ-clone/base-civilizations/Sumerian/Leaders/Shulgi"));
const SimeonITheGreat_1 = __importDefault(require("@civ-clone/base-civilizations/Bulgarian/Leaders/SimeonITheGreat"));
const SimonBolivar_1 = __importDefault(require("@civ-clone/base-civilizations/Colombian/Leaders/SimonBolivar"));
const Slovak_1 = __importDefault(require("@civ-clone/base-civilizations/Slovak/Slovak"));
const SmokeJaguar_1 = __importDefault(require("@civ-clone/base-civilizations/Mayan/Leaders/SmokeJaguar"));
const Somali_1 = __importDefault(require("@civ-clone/base-civilizations/Somali/Somali"));
const SongtsenGampo_1 = __importDefault(require("@civ-clone/base-civilizations/Tibetan/Leaders/SongtsenGampo"));
const SouthAfrican_1 = __importDefault(require("@civ-clone/base-civilizations/SouthAfrican/SouthAfrican"));
const SpottedTail_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Sioux/SpottedTail"));
const StefanDusan_1 = __importDefault(require("@civ-clone/base-civilizations/Serbian/Leaders/StefanDusan"));
const StefanNemanja_1 = __importDefault(require("@civ-clone/base-civilizations/Serbian/Leaders/StefanNemanja"));
const StephenI_1 = __importDefault(require("@civ-clone/base-civilizations/Hungarian/Leaders/StephenI"));
const StephenTheGreat_1 = __importDefault(require("@civ-clone/base-civilizations/Romanian/Leaders/StephenTheGreat"));
const SuppiluliumaI_1 = __importDefault(require("@civ-clone/base-civilizations/Hittite/Leaders/SuppiluliumaI"));
const SvatoplukI_1 = __importDefault(require("@civ-clone/base-civilizations/Slovak/Leaders/SvatoplukI"));
const TaukeKhan_1 = __importDefault(require("@civ-clone/base-civilizations/Kazakh/Leaders/TaukeKhan"));
const Tawhiao_1 = __importDefault(require("@civ-clone/base-civilizations/Maori/Leaders/Tawhiao"));
const TeAtairangikaahu_1 = __importDefault(require("@civ-clone/base-civilizations/Maori/Leaders/TeAtairangikaahu"));
const Theodora_1 = __importDefault(require("@civ-clone/base-civilizations/Byzantine/Leaders/Theodora"));
const Theophanu_1 = __importDefault(require("@civ-clone/base-civilizations/HolyRoman/Leaders/Theophanu"));
const ThirteenthDalaiLama_1 = __importDefault(require("@civ-clone/base-civilizations/Tibetan/Leaders/ThirteenthDalaiLama"));
const Thrimalo_1 = __importDefault(require("@civ-clone/base-civilizations/Tibetan/Leaders/Thrimalo"));
const Tibetan_1 = __importDefault(require("@civ-clone/base-civilizations/Tibetan/Tibetan"));
const Timur_1 = __importDefault(require("@civ-clone/base-civilizations/Timurid/Leaders/Timur"));
const Timurid_1 = __importDefault(require("@civ-clone/base-civilizations/Timurid/Timurid"));
const TomasGarrigueMasaryk_1 = __importDefault(require("@civ-clone/base-civilizations/Czech/Leaders/TomasGarrigueMasaryk"));
const TrisongDetsen_1 = __importDefault(require("@civ-clone/base-civilizations/Tibetan/Leaders/TrisongDetsen"));
const Tuvan_1 = __importDefault(require("@civ-clone/base-civilizations/Tuvan/Tuvan"));
const Ukrainian_1 = __importDefault(require("@civ-clone/base-civilizations/Ukrainian/Ukrainian"));
const UlughBeg_1 = __importDefault(require("@civ-clone/base-civilizations/Timurid/Leaders/UlughBeg"));
const UrNammu_1 = __importDefault(require("@civ-clone/base-civilizations/Sumerian/Leaders/UrNammu"));
const UrhoKekkonen_1 = __importDefault(require("@civ-clone/base-civilizations/Finnish/Leaders/UrhoKekkonen"));
const ValdemarI_1 = __importDefault(require("@civ-clone/base-civilizations/Danish/Leaders/ValdemarI"));
const Vercingetorix_1 = __importDefault(require("@civ-clone/base-civilizations/ExtraLeaders/Celtic/Vercingetorix"));
const Viesturs_1 = __importDefault(require("@civ-clone/base-civilizations/Latvian/Leaders/Viesturs"));
const VolodymyrTheGreat_1 = __importDefault(require("@civ-clone/base-civilizations/Ukrainian/Leaders/VolodymyrTheGreat"));
const VytautasTheGreat_1 = __importDefault(require("@civ-clone/base-civilizations/Lithuanian/Leaders/VytautasTheGreat"));
const WilfridLaurier_1 = __importDefault(require("@civ-clone/base-civilizations/Canadian/Leaders/WilfridLaurier"));
const Wilhelmina_1 = __importDefault(require("@civ-clone/base-civilizations/Dutch/Leaders/Wilhelmina"));
const YaroslavTheWise_1 = __importDefault(require("@civ-clone/base-civilizations/Ukrainian/Leaders/YaroslavTheWise"));
const Yoruba_1 = __importDefault(require("@civ-clone/base-civilizations/Yoruba/Yoruba"));
const YusufIbnTashfin_1 = __importDefault(require("@civ-clone/base-civilizations/Moroccan/Leaders/YusufIbnTashfin"));
const YusufMahamudIbrahim_1 = __importDefault(require("@civ-clone/base-civilizations/Somali/Leaders/YusufMahamudIbrahim"));
const ZigfridsAnnaMeierovics_1 = __importDefault(require("@civ-clone/base-civilizations/Latvian/Leaders/ZigfridsAnnaMeierovics"));
/** What each civilization the add-on brings knows from the start, by its name in Civilization IV's own table. None has a unit or a building of its own. */
exports.startingAdvances = [
    [Civilizations_1.Brazilian, ['Agriculture', 'Fishing']],
    [Civilizations_1.Kongo, ['Mining', 'Agriculture']],
    [Civilizations_1.Indonesian, ['Fishing', 'Mysticism']],
    [Civilizations_1.Australian, ['Fishing', 'Hunting']],
    [Civilizations_1.Chukchi, ['Hunting', 'Fishing']],
    [Serbian_1.default, ['Mining', 'Mysticism']],
    [Colombian_1.default, ['Agriculture', 'Mining']],
    [Slovak_1.default, ['Mining', 'Agriculture']],
    [Belgian_1.default, ['Mining', 'TheWheel']],
    [Romanian_1.default, ['Agriculture', 'Mysticism']],
    [Argentine_1.default, ['Hunting', 'Agriculture']],
    [Afghan_1.default, ['Hunting', 'Mining']],
    [Ukrainian_1.default, ['Agriculture', 'TheWheel']],
    [Tuvan_1.default, ['Hunting', 'Mysticism']],
    [Czech_1.default, ['Mining', 'TheWheel']],
    [Polish_1.default, ['Agriculture', 'TheWheel']],
    [SouthAfrican_1.default, ['Mining', 'Hunting']],
    [Somali_1.default, ['Fishing', 'TheWheel']],
    [Panamanian_1.default, ['Fishing', 'TheWheel']],
    [Latvian_1.default, ['Fishing', 'Agriculture']],
    [Canadian_1.default, ['Hunting', 'Fishing']],
    [Maori_1.default, ['Fishing', 'Mysticism']],
    [Malagasy_1.default, ['Fishing', 'Agriculture']],
    [Malay_1.default, ['Fishing', 'Mining']],
    [Timurid_1.default, ['TheWheel', 'Hunting']],
    [Lithuanian_1.default, ['Hunting', 'Agriculture']],
    [Moroccan_1.default, ['TheWheel', 'Mysticism']],
    [Kazakh_1.default, ['Hunting', 'TheWheel']],
    [Hungarian_1.default, ['Hunting', 'TheWheel']],
    [Bulgarian_1.default, ['TheWheel', 'Agriculture']],
    [Scottish_1.default, ['Fishing', 'Mining']],
    [Yoruba_1.default, ['Mysticism', 'Mining']],
    [Nepalese_1.default, ['Mysticism', 'Agriculture']],
    [Tibetan_1.default, ['Mysticism', 'Hunting']],
    [Danish_1.default, ['Fishing', 'Agriculture']],
    [Irish_1.default, ['Mysticism', 'Agriculture']],
    [Finnish_1.default, ['Hunting', 'Mining']],
    [Hittite_1.default, ['TheWheel', 'Mining']],
    [Iroquois_1.default, ['Agriculture', 'Hunting']],
];
/** What each leader the rules haven't got is good at: of civilizations from the add-on, and of the rules' own. */
exports.leaderTraits = [
    // Arabian.
    [AbdAlMalik_1.default, ['Organized', 'Creative']],
    [HarunAlRashid_1.default, ['Philosophical', 'Financial']],
    [ArwaAlSulayhi_1.default, ['Spiritual', 'Creative']],
    // Byzantine.
    [BasilII_1.default, ['Aggressive', 'Organized']],
    [IreneOfAthens_1.default, ['Spiritual', 'Philosophical']],
    [Theodora_1.default, ['Charismatic', 'Creative']],
    // Carthaginian.
    [Dido_1.default, ['Financial', 'Creative']],
    // Celtic.
    [Cartimandua_1.default, ['Financial', 'Protective']],
    [Vercingetorix_1.default, ['Charismatic', 'Protective']],
    // Egyptian.
    [Cleopatra_1.default, ['Creative', 'Financial']],
    // Ethiopian.
    [Leaders_1.MenelikII, ['Protective', 'Industrious']],
    [Leaders_1.HaileSelassie, ['Charismatic', 'Spiritual']],
    // French.
    [JoanOfArc_1.default, ['Spiritual', 'Aggressive']],
    // HolyRoman.
    [OttoTheGreat_1.default, ['Imperialistic', 'Organized']],
    [Theophanu_1.default, ['Creative', 'Organized']],
    [FrederickBarbarossa_1.default, ['Aggressive', 'Charismatic']],
    // Inca.
    [Leaders_1.Pachacuti, ['Imperialistic', 'Organized']],
    // Japanese.
    [Leaders_1.OdaNobunaga, ['Aggressive', 'Industrious']],
    // Khmer.
    [Leaders_1.JayavarmanVII, ['Spiritual', 'Industrious']],
    // Korean.
    [SejongTheGreat_1.default, ['Philosophical', 'Creative']],
    [Seondeok_1.default, ['Spiritual', 'Protective']],
    // Malian.
    [Leaders_1.SundiataKeita, ['Imperialistic', 'Charismatic']],
    // Mayan.
    [SmokeJaguar_1.default, ['Aggressive', 'Imperialistic']],
    [LadySixSky_1.default, ['Aggressive', 'Creative']],
    // Sioux.
    [RedCloud_1.default, ['Aggressive', 'Protective']],
    [SpottedTail_1.default, ['Organized', 'Protective']],
    // Dutch.
    [MauriceOfNassau_1.default, ['Protective', 'Organized']],
    [Wilhelmina_1.default, ['Charismatic', 'Financial']],
    // Ottoman.
    [OsmanI_1.default, ['Aggressive', 'Spiritual']],
    [KosemSultan_1.default, ['Organized', 'Financial']],
    // Persian.
    [Leaders_1.XerxesI, ['Imperialistic', 'Creative']],
    [Boran_1.default, ['Organized', 'Philosophical']],
    // Portuguese.
    [AfonsoI_1.default, ['Imperialistic', 'Protective']],
    [ManuelI_1.default, ['Financial', 'Expansive']],
    [MariaI_1.default, ['Spiritual', 'Creative']],
    [MariaII_1.default, ['Organized', 'Philosophical']],
    [HenryTheNavigator_1.default, ['Philosophical', 'Financial']],
    // Spanish.
    [Leaders_1.PhilipII, ['Spiritual', 'Imperialistic']],
    // Sumerian.
    [UrNammu_1.default, ['Organized', 'Industrious']],
    [Shulgi_1.default, ['Imperialistic', 'Philosophical']],
    [Gudea_1.default, ['Spiritual', 'Creative']],
    [Kubaba_1.default, ['Financial', 'Charismatic']],
    // Viking.
    [Leaders_1.HaraldHardrada, ['Aggressive', 'Imperialistic']],
    // Brazilian.
    [Leaders_1.PedroII, ['Philosophical', 'Industrious']],
    [IsabelPrincessImperial_1.default, ['Charismatic', 'Spiritual']],
    [GetulioVargas_1.default, ['Industrious', 'Organized']],
    // Kongo.
    [Leaders_1.MvembaANzinga, ['Spiritual', 'Financial']],
    [Leaders_1.NzingaMbande, ['Aggressive', 'Charismatic']],
    // Indonesian.
    [Leaders_1.GajahMada, ['Imperialistic', 'Organized']],
    [Leaders_1.Gitarja, ['Expansive', 'Charismatic']],
    // Australian.
    [Leaders_1.JohnCurtin, ['Protective', 'Industrious']],
    [RobertMenzies_1.default, ['Financial', 'Organized']],
    [EdmundBarton_1.default, ['Organized', 'Expansive']],
    // Chukchi.
    [Leaders_1.AmulyatKhergyntov, ['Aggressive', 'Protective']],
    // Serbian.
    [StefanDusan_1.default, ['Imperialistic', 'Organized']],
    [StefanNemanja_1.default, ['Spiritual', 'Expansive']],
    [PrincessMilica_1.default, ['Spiritual', 'Charismatic']],
    // Colombian.
    [FranciscoDePaulaSantander_1.default, ['Organized', 'Philosophical']],
    [SimonBolivar_1.default, ['Charismatic', 'Imperialistic']],
    [RafaelNunez_1.default, ['Organized', 'Financial']],
    // Slovak.
    [SvatoplukI_1.default, ['Aggressive', 'Imperialistic']],
    [Pribina_1.default, ['Spiritual', 'Expansive']],
    [MatusCakTrenciansky_1.default, ['Aggressive', 'Protective']],
    // Belgian.
    [AlbertI_1.default, ['Protective', 'Charismatic']],
    [LeopoldI_1.default, ['Financial', 'Industrious']],
    [IsabellaClaraEugenia_1.default, ['Spiritual', 'Creative']],
    // Romanian.
    [StephenTheGreat_1.default, ['Protective', 'Spiritual']],
    [MichaelTheBrave_1.default, ['Aggressive', 'Charismatic']],
    [AlexandruIoanCuza_1.default, ['Organized', 'Philosophical']],
    [CarolI_1.default, ['Industrious', 'Organized']],
    [DoamnaChiajna_1.default, ['Financial', 'Protective']],
    // Argentine.
    [DomingoFaustinoSarmiento_1.default, ['Philosophical', 'Expansive']],
    [BernardinoRivadavia_1.default, ['Creative', 'Financial']],
    [BartolomeMitre_1.default, ['Organized', 'Philosophical']],
    [JuanPeron_1.default, ['Charismatic', 'Industrious']],
    // Afghan.
    [AhmadShahDurrani_1.default, ['Imperialistic', 'Charismatic']],
    [DostMohammadKhan_1.default, ['Protective', 'Organized']],
    [AmanullahKhan_1.default, ['Creative', 'Philosophical']],
    // Ukrainian.
    [YaroslavTheWise_1.default, ['Philosophical', 'Organized']],
    [OlgaOfKyiv_1.default, ['Aggressive', 'Spiritual']],
    [IvanMazepa_1.default, ['Creative', 'Financial']],
    [VolodymyrTheGreat_1.default, ['Imperialistic', 'Spiritual']],
    // Tuvan.
    [KhertekAnchimaaToka_1.default, ['Organized', 'Philosophical']],
    [DondukKuular_1.default, ['Spiritual', 'Protective']],
    [MongushBuyanBadyrgy_1.default, ['Organized', 'Protective']],
    // Czech.
    [CharlesIV_1.default, ['Creative', 'Philosophical']],
    [OttokarII_1.default, ['Imperialistic', 'Financial']],
    [TomasGarrigueMasaryk_1.default, ['Philosophical', 'Charismatic']],
    [Libuse_1.default, ['Spiritual', 'Creative']],
    // Polish.
    [BolesawITheBrave_1.default, ['Aggressive', 'Imperialistic']],
    [CasimirIIITheGreat_1.default, ['Industrious', 'Organized']],
    [Jadwiga_1.default, ['Spiritual', 'Philosophical']],
    [JanIIISobieski_1.default, ['Charismatic', 'Protective']],
    // SouthAfrican.
    [NelsonMandela_1.default, ['Charismatic', 'Philosophical']],
    [LouisBotha_1.default, ['Organized', 'Imperialistic']],
    [JanSmuts_1.default, ['Philosophical', 'Protective']],
    // Somali.
    [AdenAbdullahOsman_1.default, ['Organized', 'Charismatic']],
    [MohammedAbdullahHassan_1.default, ['Spiritual', 'Aggressive']],
    [YusufMahamudIbrahim_1.default, ['Imperialistic', 'Financial']],
    [Araweelo_1.default, ['Charismatic', 'Aggressive']],
    // Panamanian.
    [ManuelAmadorGuerrero_1.default, ['Financial', 'Organized']],
    [BelisarioPorras_1.default, ['Industrious', 'Philosophical']],
    [ArnulfoArias_1.default, ['Charismatic', 'Protective']],
    // Latvian.
    [JanisCakste_1.default, ['Organized', 'Philosophical']],
    [KarlisUlmanis_1.default, ['Industrious', 'Protective']],
    [ZigfridsAnnaMeierovics_1.default, ['Charismatic', 'Financial']],
    [Viesturs_1.default, ['Aggressive', 'Protective']],
    // Canadian.
    [JohnAMacdonald_1.default, ['Industrious', 'Expansive']],
    [WilfridLaurier_1.default, ['Charismatic', 'Financial']],
    [LesterBPearson_1.default, ['Philosophical', 'Organized']],
    // Maori.
    [PotatauTeWherowhero_1.default, ['Aggressive', 'Charismatic']],
    [Tawhiao_1.default, ['Spiritual', 'Protective']],
    [TeAtairangikaahu_1.default, ['Creative', 'Spiritual']],
    // Malagasy.
    [Andrianampoinimerina_1.default, ['Organized', 'Imperialistic']],
    [RadamaI_1.default, ['Imperialistic', 'Expansive']],
    [RanavalonaIII_1.default, ['Creative', 'Charismatic']],
    [Rasoherina_1.default, ['Creative', 'Financial']],
    [RanavalonaI_1.default, ['Aggressive', 'Protective']],
    // Malay.
    [Parameswara_1.default, ['Financial', 'Expansive']],
    [MansurShah_1.default, ['Financial', 'Imperialistic']],
    [MahmudShah_1.default, ['Financial', 'Protective']],
    [RatuHijau_1.default, ['Financial', 'Creative']],
    // Timurid.
    [Timur_1.default, ['Aggressive', 'Imperialistic']],
    [ShahRukh_1.default, ['Creative', 'Organized']],
    [UlughBeg_1.default, ['Philosophical', 'Creative']],
    [HusaynBayqara_1.default, ['Creative', 'Financial']],
    // Lithuanian.
    [VytautasTheGreat_1.default, ['Imperialistic', 'Charismatic']],
    [Gediminas_1.default, ['Expansive', 'Organized']],
    [Mindaugas_1.default, ['Aggressive', 'Organized']],
    [Algirdas_1.default, ['Imperialistic', 'Protective']],
    // Moroccan.
    [YusufIbnTashfin_1.default, ['Spiritual', 'Imperialistic']],
    [AhmadAlMansur_1.default, ['Financial', 'Protective']],
    [MoulayIsmail_1.default, ['Aggressive', 'Industrious']],
    [SayyidaAlHurra_1.default, ['Aggressive', 'Financial']],
    [MohammedV_1.default, ['Charismatic', 'Spiritual']],
    // Kazakh.
    [KereiKhan_1.default, ['Expansive', 'Organized']],
    [JanibekKhan_1.default, ['Expansive', 'Financial']],
    [KasymKhan_1.default, ['Imperialistic', 'Expansive']],
    [TaukeKhan_1.default, ['Organized', 'Philosophical']],
    [AblaiKhan_1.default, ['Charismatic', 'Protective']],
    // Hungarian.
    [StephenI_1.default, ['Spiritual', 'Organized']],
    [MatthiasCorvinus_1.default, ['Aggressive', 'Philosophical']],
    [MaryOfHungary_1.default, ['Creative', 'Charismatic']],
    [MariaTheresa_1.default, ['Organized', 'Industrious']],
    [LajosKossuth_1.default, ['Charismatic', 'Philosophical']],
    // Bulgarian.
    [SimeonITheGreat_1.default, ['Imperialistic', 'Philosophical']],
    [Asparuh_1.default, ['Aggressive', 'Expansive']],
    [IvanAsenII_1.default, ['Financial', 'Expansive']],
    [Kaloyan_1.default, ['Aggressive', 'Charismatic']],
    [BorisI_1.default, ['Spiritual', 'Philosophical']],
    // Scottish.
    [RobertTheBruce_1.default, ['Charismatic', 'Protective']],
    [MaryQueenOfScots_1.default, ['Creative', 'Charismatic']],
    [KennethMacAlpin_1.default, ['Imperialistic', 'Organized']],
    [DavidI_1.default, ['Spiritual', 'Organized']],
    // Yoruba.
    [Oduduwa_1.default, ['Spiritual', 'Imperialistic']],
    [Abiodun_1.default, ['Financial', 'Organized']],
    [Orompoto_1.default, ['Aggressive', 'Organized']],
    [Oranmiyan_1.default, ['Aggressive', 'Imperialistic']],
    // Nepalese.
    [PrithviNarayanShah_1.default, ['Imperialistic', 'Organized']],
    [RajendraLaxmi_1.default, ['Organized', 'Protective']],
    [LalitTripuraSundari_1.default, ['Spiritual', 'Creative']],
    [JungBahadurRana_1.default, ['Aggressive', 'Organized']],
    [JayasthitiMalla_1.default, ['Organized', 'Philosophical']],
    // Tibetan.
    [SongtsenGampo_1.default, ['Imperialistic', 'Spiritual']],
    [TrisongDetsen_1.default, ['Spiritual', 'Aggressive']],
    [Thrimalo_1.default, ['Spiritual', 'Organized']],
    [FifthDalaiLama_1.default, ['Spiritual', 'Industrious']],
    [ThirteenthDalaiLama_1.default, ['Spiritual', 'Protective']],
    // Danish.
    [MargaretI_1.default, ['Organized', 'Charismatic']],
    [ValdemarI_1.default, ['Aggressive', 'Imperialistic']],
    [ChristianIV_1.default, ['Industrious', 'Creative']],
    // Irish.
    [BrianBoru_1.default, ['Aggressive', 'Charismatic']],
    [GrainneNiMhaille_1.default, ['Aggressive', 'Financial']],
    [EamonDeValera_1.default, ['Philosophical', 'Protective']],
    [MichaelCollins_1.default, ['Charismatic', 'Organized']],
    // Finnish.
    [CGEMannerheim_1.default, ['Protective', 'Charismatic']],
    [KJStahlberg_1.default, ['Organized', 'Philosophical']],
    [UrhoKekkonen_1.default, ['Organized', 'Industrious']],
    // Hittite.
    [HattusiliI_1.default, ['Imperialistic', 'Expansive']],
    [MursiliI_1.default, ['Aggressive', 'Imperialistic']],
    [SuppiluliumaI_1.default, ['Imperialistic', 'Organized']],
    [Puduhepa_1.default, ['Spiritual', 'Philosophical']],
    // Iroquois.
    [Hiawatha_1.default, ['Charismatic', 'Organized']],
    [Jigonhsasee_1.default, ['Spiritual', 'Charismatic']],
    [Canasatego_1.default, ['Philosophical', 'Protective']],
];
//# sourceMappingURL=profiles.js.map