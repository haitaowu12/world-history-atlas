// Reader corrections after V19. Keep the frozen imports and release builder
// unchanged. The donor commits and passage checks are in the dated review.
import {applyChinaReviews} from './china-review.mjs';

const reviewedAt='2026-12-12';
const source=(title,page,evidenceNote,evidenceNoteZh,publisher='Wikisource · 维基文库')=>({
  title,url:page.startsWith('https://')?page:'https://zh.wikisource.org/wiki/'+page,publisher,
  checkedAt:reviewedAt,retrieval:'opened-page',evidenceNote,evidenceNoteZh
});
const reviews=[
  {
    id:'china-event-sui-006',year:608,
    note:{
      en:'Both histories describe an order to mobilize workers. They give different totals for the workforce.',
      zh:'两部史书都记载了征调民众的诏令，记载的人数却有出入。'
    },
    patch:{
      title:{en:'Emperor Yang orders the Yongji Canal',zh:'隋炀帝下诏开凿永济渠'},
      summary:{
        en:'In the first lunar month of 608, Emperor Yang ordered workers to dig a canal drawing on the Qin River. The waterway was to reach the Yellow River to the south and Zhuo Commandery to the north. Both the Book of Sui and the Comprehensive Mirror record the recruitment of women as well as men. Their accounts differ on the number of people called up.',
        zh:'608年正月，隋炀帝下诏征发民众开凿永济渠。诏令要求引沁水，南达黄河，北通涿郡。《隋书》和《资治通鉴》都记载男女被征调修渠，但两书所列人数不同。'
      },
      dateNote:{
        en:'608 dates the order. The passages give no completion date. The map pin represents the project, whose route extended beyond a single place.',
        zh:'608年是下诏之年。两处记载均未给出竣工日期。地图以一点标示跨地区工程。'
      },
      relatedIds:['china-event-sui-005','china-event-sui-008','china-person-yangguang']
    },
    sources:[
      source('Book of Sui · 隋书卷三','隋書/卷03',
        'Daye 4, first month. The annals record an order for more than a million men and women and specify the river connections.',
        '大业四年正月，帝纪记载诏发男女百余万开渠，并列出相连水系。'),
      source('Comprehensive Mirror · 资治通鉴卷一八一','資治通鑑/卷181',
        'Daye 4, first month. This account reports more than five million and describes the recruitment of women when men were in short supply. The figures cannot be reconciled from these passages alone.',
        '大业四年正月，此处记为五百余万，并称因男丁不足而征用妇人。仅凭这两段记载无法核定人数。')
    ]
  },
  {
    id:'china-landmark-375',year:832,
    note:{
      en:'Bai Juyi dates the temple account himself. The biography places the name “Layman of Xiangshan” in a later part of his life.',
      zh:'白居易亲自为修寺记署年。传记在叙述他后来致仕的经历时才提到“香山居士”这一自号。'
    },
    patch:{
      title:{en:'Bai Juyi helps restore Xiangshan Temple',zh:'白居易捐资修缮香山寺'},
      summary:{
        en:'What could a poet do with a gift he felt unable to accept? Bai Juyi says his friend’s family offered him gifts for writing an epitaph. After trying to return them, he gave them to Xiangshan Temple in Luoyang. His account lists repairs to the approach bridge, covered walkways and stone pavilion.',
        zh:'朋友家人送来谢礼，诗人不愿收，该怎么办？白居易在《修香山寺记》中写道，他为好友撰写墓志，几次推辞谢礼未果，便将财物转赠洛阳香山寺。他逐一记下了登寺桥、连廊、石楼等处的修缮工程。'
      },
      dateNote:{
        en:'Bai dated his account to the eighth lunar month of 832. The Old Book of Tang discusses his use of “Layman of Xiangshan” after retirement in the later Huichang era. It gives no exact date for his first use of the name.',
        zh:'《修香山寺记》落款为太和六年（832年）八月。《旧唐书》在记述白居易后来于会昌年间致仕后，提到他自号“香山居士”，未说明初用此号的确切日期。'
      },
      relatedIds:['china-person-baijuyi']
    },
    sources:[
      source('Bai Juyi · 修香山寺记','修香山寺記',
        'Bai describes the gifts, their donation and the buildings repaired. He signs the account on the first day of the eighth month of Taihe 6.',
        '白居易叙述所获谢礼、转赠寺院的经过与修缮项目，文末署太和六年八月一日。'),
      source('Old Book of Tang · 旧唐书卷一六六','舊唐書/卷166',
        'The biography of Bai Juyi mentions the name in its account of his retirement during Huichang. This passage does not date the name to 832.',
        '《白居易传》在会昌年间致仕一段中提及“香山居士”，并未将此号系于832年。')
    ]
  },
  {
    id:'china-landmark-467',year:1642,
    note:{
      en:'The sources distinguish what happened to Hong Chengchou at Songshan from Zu Dashou’s later surrender at Jinzhou.',
      zh:'史料区分了洪承畴在松山的遭遇与随后祖大寿在锦州的投降。'
    },
    patch:{
      title:{en:'Songshan falls before Jinzhou surrenders',zh:'松锦之战：松山先陷，锦州后降'},
      summary:{
        en:'Qing forces captured Hong Chengchou when Songshan fell. The History of Ming records his submission in its account of that month. Zu Dashou, still holding Jinzhou, surrendered the city the following lunar month.',
        zh:'清军攻克松山时，洪承畴被俘。《明史》在当月条下记载洪承畴归降。此时祖大寿仍在守锦州，次月才以锦州降清。'
      },
      dateNote:{
        en:'The annals place the fall of Songshan in the second lunar month of 1642 and the surrender of Jinzhou in the third. The map uses one regional point for both places.',
        zh:'《明史》记松山陷于崇祯十五年（1642年）二月，锦州降于三月。月份依农历。地图以一个区域参考点标示两地。'
      },
      relatedIds:['china-person-huangtaiji','china-event-ming-040']
    },
    sources:[
      source('History of Ming · 明史卷二十四','明史/卷24',
        'Chongzhen 15. The annals record the fall of Songshan and Hong’s submission under the second month, then Zu’s surrender of Jinzhou under the third.',
        '崇祯十五年二月条记清军克松山、洪承畴降，三月条另记祖大寿以锦州降。'),
      source('葉高樹 · 明清之際遼東的軍事家族——李、毛、祖三家的比較',
        'https://www.his.ntnu.edu.tw/publish01/downloadfile.php?issue_id=27&locale=zh&paper_id=157&periodicalsPage=4#page=65',
        'Pages 185–186 and notes 419–420 describe Hong’s capture at Songshan and distinguish Zu Dashou at Jinzhou from his brother Zu Dale.',
        '第185至186页及注419至420记述洪承畴在松山被俘，区分守锦州的祖大寿和弟弟祖大乐。',
        '臺灣師大歷史學報 42 (2009)')
    ]
  }
];

export function applyReaderCorrections(events){
  const eventReviews=reviews.map(({id,year,patch,...review})=>{
    const previous=events.find(row=>row.id===id);
    if(previous?.provenance?.dataset!=='jiangshan'||previous.provenance.status!=='inherited'||
       previous.start!==year||previous.end!==year)throw Error('Review target changed: '+id);
    return {...review,id,patch:{...patch,relatedIds:[...new Set([...patch.relatedIds,...(previous.relatedIds||[])])]}};
  });
  return applyChinaReviews(events,{}, {schemaVersion:1,reviewedAt,eventReviews}).events;
}
