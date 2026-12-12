// Translations of representative points for the paired readings. Match both
// identity and wording so a revised location cannot inherit an obsolete label.
const places = new Map([
  ['jomon-northern-japan', ['Northern Japan; regional reference point near Aomori', '日本北部，区域参照点位于青森附近']],
  ['gobekli-tepe', ['Göbekli Tepe, southeastern Anatolia', '安纳托利亚东南部的哥贝克力石阵']],
  ['catalhoyuk', ['Çatalhöyük, Anatolia', '安纳托利亚的加泰土丘']],
  ['kuk', ['Kuk wetland archaeological area', '库克湿地考古区']],
  ['uruk-writing', ['Uruk, southern Mesopotamia', '美索不达米亚南部的乌鲁克']],
  ['liangzhu', ['Liangzhu archaeological area', '良渚遗址区']],
  ['caral', ['Caral, Supe Valley', '苏佩河谷的卡拉尔']],
  ['meroe-kush', ['Meroë, middle Nile valley', '尼罗河中游的麦罗埃']],
  ['teotihuacan', ['Teotihuacan, central Mexican highlands', '墨西哥中部高原的特奥蒂瓦坎']],
  ['nalanda', ['Nalanda Mahavihara', '那烂陀大寺']],
  ['borobudur', ['Borobudur, central Java', '爪哇中部的婆罗浮屠']],
  ['person-murasaki', ['Heian-kyō / Kyoto', '平安京（京都）']],
  ['person-ibn-sina', ['Bukhara; scholarly formation', '布哈拉，早年求学之地']],
  ['great-zimbabwe', ['Great Zimbabwe, southern Africa', '非洲南部的大津巴布韦']],
  ['angkor', ['Angkor archaeological area', '吴哥遗址区']],
  ['china-song-urban-markets', ['Hangzhou; representative southern Song cultural center', '杭州，南宋文化中心的代表地点']],
  ['cahokia', ['Cahokia, Mississippi valley', '密西西比河谷的卡霍基亚']],
  ['kilwa', ['Kilwa Kisiwani, East African coast', '东非海岸的基尔瓦基斯瓦尼']],
  ['timbuktu', ['Timbuktu, near the Niger bend', '尼日尔河大弯附近的廷巴克图']],
  ['china-ming-porcelain-workshops', ['Jingdezhen; representative porcelain production center', '景德镇，代表性的制瓷中心']],
  ['person-mary-wollstonecraft', ['London; representative writing and publishing setting', '伦敦，写作与出版活动的代表地点']],
  ['person-toussaint', ['Cap-Français / Cap-Haïtien', '法兰西角（海地角）']],
  ['person-harriet-tubman', ['Dorchester County, Maryland', '马里兰州多切斯特县']],
  ['person-mary-ann-shadd', ['Chatham, Ontario; representative Canadian publishing and community context', '安大略省查塔姆，代表她在加拿大的出版与社区活动']],
  ['person-martin-luther-king-jr', ['Atlanta, Georgia; Ebenezer Baptist Church and organizing context', '佐治亚州亚特兰大，埃比尼泽浸信会教堂及相关组织活动所在地']],
  ['person-miriam-makeba', ['Johannesburg; representative political and cultural setting', '约翰内斯堡，政治与文化活动的代表地点']],
  ['german-reunification', ['Berlin, Reichstag; representative reunification ceremony marker', '柏林国会大厦，德国统一庆典的代表地点']],
  ['person-nelson-mandela', ['Johannesburg', '约翰内斯堡']]
]);

export function locationCaption(record, lang) {
  const location = record?.location;
  const labels = location?.labelI18n;
  if (lang === 'zh') {
    if (labels?.zh) return labels.zh;
    const translation = places.get(record?.id);
    if (translation && location?.label === translation[0]) return translation[1];
  }
  return labels?.en || location?.label || '';
}
