import { ADDRESS, EMAIL, EMAIL_LINK, PHONE_LINK, PHONE_NUMBER } from '@/constants/contact';
import { formatPercent, formatPrice } from '@/lib/format';
import { FREQUENCY_DISCOUNTS, PRICES, SECOND_BED_BUG_TREATMENT, SEVERITY_MULTIPLIERS } from '@/lib/quote';
import type { PackageId, PropertyType, ServiceId } from '@/lib/quote';
import { LANDLORD_LETTER } from '../guides/who-pays-exterminator';
import type { Translation } from './types';

const PHONE = `[${PHONE_NUMBER}](${PHONE_LINK})`;
const DESCRIPTION_PHONE = '电话514-582-4400。';
const WHO_PAYS = '[灭虫谁付钱](guide/who-pays-exterminator)';
const POISON_CENTRE = '魁北克毒物控制中心（Centre antipoison）1 800 463-5060';
const COMPANY_IMAGE = 'SN Pest Control，蒙特利尔灭虫公司';

const price = (amount: number) => formatPrice('en', amount);
const percent = (ratio: number) => formatPercent('en', ratio);
const startingAt = (service: ServiceId, property: PropertyType = 'apartment') => `${price(PRICES[property][service])}起`;
const pricesOf = (id: ServiceId | PackageId, properties: PropertyType[]) => properties.map((property) => price(PRICES[property][id]));

const PRICED_PESTS: [ServiceId, string][] = [
  ['bed-bugs', '[臭虫](pest/bed-bugs)'],
  ['cockroaches', '[蟑螂](pest/cockroaches)'],
  ['mice', '[老鼠](pest/mice)'],
  ['rats', '[大老鼠](pest/rats)'],
  ['ants', '[蚂蚁](pest/ants)'],
  ['carpenter-ants', '木匠蚁'],
  ['wasps', '黄蜂'],
  ['fleas', '跳蚤'],
  ['spiders', '蜘蛛'],
  ['silverfish', '衣鱼'],
  ['centipedes', '蚰蜒'],
  ['earwigs', '蠼螋（夹板虫）'],
  ['fruit-flies', '果蝇'],
];

const PRICED_PACKAGES: [PackageId, string][] = [
  ['rodent-family', '老鼠和大老鼠'],
  ['crawling-defense', '蚂蚁、蜘蛛和蟑螂'],
  ['general-guard', '蚂蚁、蜘蛛和老鼠'],
];

const translation: Translation = {
  updated: '2026-12-25',
  topics: '中文页面',
  ui: {
    skipToContent: '跳到正文',
    mainNavigation: '主导航',
    breadcrumbs: '当前位置',
    menu: '菜单',
    languages: '其他语言',
    home: '首页',
    quote: '免费报价（英文）',
    call: '打电话',
    whatsapp: 'WhatsApp',
    whatsappMessages: {
      general: '您好，我看了你们的中文网页，家里有虫子或老鼠。我看到的情况： / Hi, I read your page in Chinese and I have a pest problem. Here is what I saw: ',
      photo: '您好，我看了你们的中文网页。这是照片，请问这是什么？ / Hi, I read your page in Chinese. Here is a photo. Can you tell me what this is? ',
      about: (page, pageInEnglish) => `您好，我看了你们的中文网页《${page}》。我看到的情况： / Hi, I read your page in Chinese (${pageInEnglish}). Here is what I saw: `,
    },
    emergency: '24小时紧急电话：',
    emergencyLabel: '紧急电话',
    quickContact: '快速联系',
    googleRating: (rating, reviewCount) => `Google评分${rating}（${reviewCount}条评价）`,
    faq: '常见问题',
    onThisPage: '本页内容',
    photo: '照片（经裁剪）：',
    publicDomain: '公有领域',
    footerCta: { general: { title: '家里有虫子或老鼠？', text: '告诉我们您看到了什么。上门检查免费，我们会说明怎么处理、要多少钱。' } },
    footerText: '2020年起在LaSalle做灭虫，为大蒙特利尔地区的公寓、独立屋和商铺上门处理虫害和鼠害。',
    privacy: '隐私政策（英文）',
    terms: '服务条款（英文）',
    accessibility: '无障碍说明（英文）',
    rights: '版权所有。',
    backToTop: '回到顶部',
    print: '打印本页',
    copyText: '复制全文',
    copied: '已复制。',
    copyFailed: '复制失败，请手动选中文字再复制。',
  },
  pages: {
    home: {
      title: '蒙特利尔灭虫公司：臭虫、蟑螂、老鼠、蚂蚁',
      description: `我们在蒙特利尔LaSalle，上门灭臭虫、蟑螂、老鼠和蚂蚁。蟑螂和老鼠${startingAt('mice')}，臭虫${startingAt('bed-bugs')}，都含税，检查和报价免费。${DESCRIPTION_PHONE}`,
      name: '首页',
      cardText: '服务内容、上门流程、服务范围和联系方式。',
      heading: '蒙特利尔上门灭虫灭鼠',
      summary: 'SN Pest Control是LaSalle的一家小型灭虫公司，2020年开业，服务大蒙特利尔地区。您告诉我们看到了什么，我们免费上门检查，先报价，再处理。电话和上门服务使用法语或英语，您也可以在[WhatsApp](whatsapp)上发照片。',
      imageAlt: COMPANY_IMAGE,
      sections: [
        {
          heading: '我们处理哪些虫害和鼠害',
          blocks: [
            {
              list: [
                '有[臭虫](pest/bed-bugs)时，我们先检查床、家具和踢脚线，再决定怎么处理。虫卵可能在第一次处理之后孵化，需要的话会安排第二次。',
                '[蟑螂](pest/cockroaches)白天躲在缝隙里、水槽下面和电器后面，我们就把胶饵点在这些地方。',
                '有[老鼠](pest/mice)或[大老鼠](pest/rats)时，我们找它们进来的口子，放老鼠夹或上锁的毒饵盒，然后把洞堵上。',
                '处理[蚂蚁](pest/ants)，要顺着它们走的路线找到蚁巢。',
              ],
            },
            '黄蜂、跳蚤和蜘蛛我们也处理。认不出是什么虫，就拍张照片[发到WhatsApp](whatsapp)，我们告诉您。',
          ],
        },
        {
          heading: '从联系到上门的流程',
          blocks: [
            {
              steps: [
                '打电话或发WhatsApp给我们，有照片会方便很多。拍照时在虫子或粪便旁边放一枚硬币，好看出大小。',
                '我们上门检查，确认是什么虫、从哪里来，然后报价。检查和报价免费，您可以不接受。',
                '您接受报价后，我们告诉您要准备什么、要离开多久，再开始处理。',
                '质保期一般是30到90天，看是哪种虫害或鼠害。这段时间里虫子或老鼠又出现，我们免费再来，条件是您按要求做了准备。',
              ],
            },
          ],
        },
        {
          heading: '大概要多少钱',
          blocks: [
            `在公寓里处理老鼠、大老鼠、蟑螂或蚂蚁，${startingAt('mice')}。臭虫${startingAt('bed-bugs')}。价格都含税，虫害重的会贵一些。独立屋和商铺的起步价在[价格页](prices)。`,
          ],
        },
        {
          heading: '服务范围和到达时间',
          blocks: [
            '我们在整个蒙特利尔岛、Laval和南岸（Rive-Sud）上门，最远到离市中心50公里的地方。遇到紧急情况，在大蒙特利尔地区一般2到4小时能到。',
            `家里有活的臭虫、屋里有大老鼠，或者门边有黄蜂窝，请直接打${PHONE}，不要只发消息。`,
          ],
        },
        {
          heading: '联系方式和服务语言',
          blocks: [
            '我们用法语和英语服务，接电话和上门都是这两种语言，不能保证有人会说中文。您可以在WhatsApp上发照片和文字，也可以请会法语或英语的亲友帮忙打电话。',
            {
              list: [
                `24小时紧急电话：${PHONE}`,
                'WhatsApp：[给我们发消息](whatsapp)',
                `电子邮件：[${EMAIL}](${EMAIL_LINK})`,
                `地址：${ADDRESS.street}, LaSalle, ${ADDRESS.city}, ${ADDRESS.province} ${ADDRESS.postalCode}`,
              ],
            },
          ],
        },
      ],
      faqs: [
        {
          question: '你们有人会说中文吗？',
          answer: '不能保证。电话和上门服务用法语或英语。您可以先在[WhatsApp](whatsapp)上发照片，写明在哪个房间看到、有多久了，通话时再请亲友帮忙。',
        },
        {
          question: '灭虫费由房东付还是租客付？',
          answer: `在魁北克，一般由房东负责。如果房东能证明问题是租客造成的，租客可能要付钱。规定和给房东的通知信见${WHO_PAYS}。`,
        },
        {
          question: '处理的时候要离开家吗？',
          answer: '如果施用杀虫剂，就要离开。魁北克规定，施药时人和宠物都要在外面，我们会告诉您几点可以回来。只放老鼠夹或堵洞，不用出门。',
        },
        {
          question: '怎么付款？',
          answer: '现金、信用卡、借记卡或电子转账都可以，服务完成后付款。',
        },
      ],
    },
    'pest/bed-bugs': {
      title: '蒙特利尔灭臭虫（床虱）：怎么确认，怎么处理',
      description: `床垫缝里的黑点、空虫壳和活虫，都是臭虫（床虱）的痕迹。公寓处理${startingAt('bed-bugs')}，含税，上门检查免费。${DESCRIPTION_PHONE}`,
      name: '臭虫',
      cardText: '床上有黑点或虫壳时，今晚该做什么，怎么准备处理。',
      heading: '家里有臭虫（bed bugs）怎么办',
      summary: '在床垫缝里看到活虫、空虫壳或小黑点，就说明有臭虫，也有人叫它床虱。请继续睡在原来的卧室，什么药都不要喷，抓一只装进透明袋子。然后联系我们，上门检查免费。',
      imageAlt: '皮肤上的一只棕色椭圆形臭虫，从侧面拍摄',
      sections: [
        {
          heading: '今晚先做这几件事',
          blocks: [
            {
              list: [
                '拿手电筒照床垫的缝线和背面，再看弹簧床座（box spring）、床头板和踢脚线。',
                '找到虫子，装进密封袋，拍照[发到WhatsApp](whatsapp)。',
                '租房的话，今天就书面通知房东。[蒙特利尔市政府](https://montreal.ca/en/topics/bed-bugs)要求租客不要自己处理。',
                '床单和衣服先装袋封好，再拿出卧室。用烘干机最热的一档烘至少30分钟。',
                '床垫和沙发不要搬，也不要改到客厅睡，不然臭虫可能跟到别的房间。',
              ],
            },
          ],
        },
        {
          heading: '怎么认出臭虫',
          blocks: [
            '臭虫长4到7毫米，像一粒苹果籽，身子扁平，棕色。吸血以后身子变长，颜色变成暗红。它爬得和蚂蚁差不多快，不会跳，也不会飞。',
            '床垫缝线和床单上的黑点是它的粪便，像记号笔点的印子。床垫褶皱里可能还有浅色的空虫壳，缝里粘着约1毫米长的白色虫卵。',
            '臭虫咬的包和蚊子包很像，光看包不能确定，大约10个人里有3个完全没反应。[加拿大卫生部](https://www.canada.ca/en/health-canada/services/pest-control-tips/bedbugs-what-are-they.html)说，目前没有发现臭虫传播疾病。皮肤感染或肿得厉害，请打811（Info-Santé）。',
          ],
        },
        {
          heading: '我们怎么处理',
          blocks: [
            '我们检查床、沙发、踢脚线和插座，看臭虫扩散到了哪里。公寓楼里，我们还建议检查左右和楼上楼下的单元。看完再说明处理办法和价格。',
            '我们用的药都在加拿大卫生部注册，按标签施用。施药时人和宠物都要离开。[蒙特利尔公共卫生部门](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/punaises-de-lit)（法文网页）建议至少等6小时再回家。儿童、有过敏或呼吸问题的人最长要等12小时，婴儿和孕妇最长24小时。师傅会按所用的药，告诉您具体几点能回来。',
            '回家后先开窗通风，48小时内不要光脚。虫卵最长要17天才孵化，所以可能需要第二次处理。',
          ],
        },
        {
          heading: '上门前要准备什么',
          blocks: [
            {
              list: [
                '床上用品、衣服和窗帘用烘干机烘过，再装进封好的袋子。',
                '清空卧室的抽屉和衣柜，把家具从墙边拉开。',
                '给床垫、弹簧床座和踢脚线吸尘，吸尘袋再套一个袋子，封好扔掉。',
                '家里有宠物、鱼缸或行动不便的人，请告诉我们。',
              ],
            },
          ],
        },
        {
          heading: '价格和质保',
          blocks: [
            `公寓${startingAt('bed-bugs')}，联排屋${startingAt('bed-bugs', 'townhouse')}，独立屋${startingAt('bed-bugs', 'detached-small')}，都含税。如果需要第二次处理，费用是${price(SECOND_BED_BUG_TREATMENT)}。房间多、虫害重，价格会高一些。检查完我们就报价，您同意了才开始。质保期一般是30到90天。`,
          ],
        },
        {
          heading: '租客怎么找房东处理',
          blocks: [
            `灭虫费一般由房东付。在蒙特利尔，房东接到臭虫通知后，必须马上请灭虫公司，并让他们检查整栋楼。房东不管，就打311。通知怎么写，见${WHO_PAYS}。`,
            '灭虫公司每处理一次臭虫，都要在5天内[向市政府申报](https://montreal.ca/en/declare-bedbug-extermination-work)。租客不用填表。',
          ],
        },
      ],
      faqs: [
        {
          question: '床垫要扔掉吗？',
          answer: '不一定。床垫可以吸尘、用蒸汽处理，再套上防臭虫的床垫套。如果已经破了要扔，请包好、划破，写上punaises或bed bugs，免得别人捡回家。',
        },
        {
          question: '烘干机能杀死臭虫吗？',
          answer: '能。衣服和床单用这个办法最好：调到最热的一档，50°C以上，至少烘30分钟。只用水洗，可能还有活的。',
        },
        {
          question: '可以自己买药喷吗？',
          answer: `最好不要。蒙特利尔公共卫生部门不建议用商店里卖的杀虫剂，它可能刺激皮肤和肺，还可能把臭虫赶到楼里别的地方。有人接触到杀虫剂，请打${POISON_CENTRE}。`,
        },
        {
          question: '处理完又看到臭虫，正常吗？',
          answer: `头几天有可能。虫卵也许刚孵化，有些药也要过一阵才起效。记下日期和地点，把虫子装进袋子，打${PHONE}告诉我们。`,
        },
      ],
    },
    'pest/cockroaches': {
      title: '蒙特利尔灭蟑螂：厨房有小蟑螂怎么办',
      description: `浅棕色、头后有两条深色纹的小蟑螂是德国小蠊。今晚先放粘板，不要喷药。公寓灭蟑螂${startingAt('cockroaches')}，含税，${DESCRIPTION_PHONE}`,
      name: '蟑螂',
      cardText: '认出德国小蠊，先放粘板，再用胶饵处理。',
      heading: '厨房和浴室里的蟑螂怎么灭',
      summary: '个头小、浅棕色、头后面有两条深色纹的蟑螂叫德国小蠊，它在室内生活和繁殖。先拍张照片，在冰箱后面和水槽下面放粘板，不要喷药。接下来由我们把胶饵点在它们藏身的地方。',
      imageAlt: '地板上的一只棕色德国小蠊，触角很长，从上方拍摄',
      sections: [
        {
          heading: '师傅来之前您可以做什么',
          blocks: [
            {
              list: [
                '用瓶子抓一只，或者拍清楚它的背部。处理方法要看种类。',
                '把蟑螂粘板贴着墙放在冰箱后面、水槽下面和炉灶旁边。编上号，第二天看哪块粘得最多。',
                '今晚洗好碗，擦掉炉灶周围的油，倒掉垃圾，收起宠物的食盆。',
                '水龙头或水管漏水，要修好或者报修。',
                '租房的话，书面通知房东。这期间不要用喷雾，也不要用杀虫烟雾罐（bug bomb）。',
              ],
            },
          ],
        },
        {
          heading: '是哪一种蟑螂',
          blocks: [
            '城里的住宅几乎都是德国小蠊。另外两种个头大，多半从地下室或下水道上来，只在厨房点胶饵不够。',
            {
              table: {
                caption: '三种蟑螂的区别',
                head: ['看什么', '德国小蠊', '美洲大蠊', '东方蜚蠊'],
                rows: [
                  ['体长', '13到16毫米', '约5厘米', '约3厘米'],
                  ['颜色', '浅棕色，头后两条深色纹', '红棕色，头后有浅色边', '接近黑色'],
                  ['住在哪里', '温暖的厨房和浴室', '下水道、又暖又潮的一楼', '地下室、车库、阴凉的排水口'],
                ],
              },
            },
            '白天也看得到蟑螂，多半是数量太多，缝里躲不下了。3毫米长的是刚孵出来的，说明它们就在您家或隔壁繁殖。',
            '它们的粪便和残骸会混进灰尘，可能引起或加重哮喘和过敏性鼻炎（[蒙特利尔公共卫生部门](https://santepubliquemontreal.ca/conseils-et-prevention/conseils/coquerelles-blattes)，法文）。',
          ],
        },
        {
          heading: '我们怎么处理',
          blocks: [
            '我们先确认种类，再检查厨房、浴室和水管穿墙的地方。对德国小蠊，我们把胶饵一小滴一小滴点在缝隙里、柜门铰链上、水槽下面和电器后面。蟑螂夜里出来吃胶饵，然后中毒死亡。',
            '胶饵起效要时间。[加拿大卫生部](https://www.canada.ca/en/health-canada/services/pest-control-tips/cockroaches.html)说吃下后48到96小时死亡，[加州大学](https://ipm.ucanr.edu/home-and-landscape/cockroaches/)说要7天或更久才看得出明显变化。母蟑螂带着卵20到30天，小蟑螂会在第一次处理之后孵出来，所以可能要再来一次。',
            '之后台面和地板照常擦洗，但不要碰胶饵，也不要在旁边喷东西。魁北克规定施药时人和宠物都要离开，师傅会告诉您几点回来。',
          ],
        },
        {
          heading: '上门前要准备什么',
          blocks: [
            {
              list: [
                '清空水槽下面的柜子和炉灶旁边的抽屉。',
                '擦掉炉灶周围和后面的油，有油在，蟑螂就不理胶饵。',
                '食物放进盖得紧的容器。',
                '粘板留在原处，编号也留着。',
                '告诉我们您喷过什么药、喷在哪里。',
              ],
            },
          ],
        },
        {
          heading: '价格和质保',
          blocks: [
            `公寓灭蟑螂${startingAt('cockroaches')}，含税。虫害重，或者要处理好几户，价格会高一些。质保期一般是30到90天。其他价格见[价格页](prices)。`,
          ],
        },
        {
          heading: '邻居家也有蟑螂，租客怎么办',
          blocks: [
            '蟑螂会顺着水管和墙缝走，只处理一户，它们还会回来。蒙特利尔公共卫生部门要求房东处理整栋楼。',
            `哪怕只看到一只，也要书面通知房东，并写明邻居家有。没有动静，就用挂号信再寄一次，留好收据。过了10个工作日还是没变化，打311投诉。灭虫公司来的时候，租客要配合，拦着不让处理可能要自己付钱，见${WHO_PAYS}。`,
          ],
        },
      ],
      faqs: [
        {
          question: '只看到一只蟑螂，严重吗？',
          answer: '看种类。德国小蠊住在室内，看到一只，往往还有别的躲着。放上粘板，第二天检查。拿不准种类，就[发照片给我们](whatsapp)。',
        },
        {
          question: '家里很干净，为什么还有蟑螂？',
          answer: '它们会从墙里或隔壁爬过来，也会跟着二手电器和装杂货的纸箱进门。加拿大卫生部也说，有蟑螂不能证明家里脏。打扫拦不住它们进来，但对灭蟑螂很有帮助，因为没有别的可吃，它们才会吃胶饵。',
        },
        {
          question: '处理后还看到蟑螂，正常吗？',
          answer: `头几天正常，它们要先吃到胶饵，之后还可能有卵孵化。两周后粘板上还是一样多，请打${PHONE}。`,
        },
        {
          question: '杀虫烟雾罐有用吗？',
          answer: '[北卡罗来纳州立大学](https://news.ncsu.edu/2019/01/27/bug-bombs-are-ineffective)在20套有蟑螂的公寓里试了4种，一个月后蟑螂没有减少。药雾落在地板中间和台面上，蟑螂躲在缝里。',
        },
      ],
    },
    'pest/mice': {
      title: '蒙特利尔灭鼠：公寓里有老鼠怎么办',
      description: `水槽下、炉灶后有米粒大小的粪便，说明家里有老鼠。今晚贴着墙放老鼠夹，再把洞堵上。公寓灭鼠${startingAt('mice')}，含税，${DESCRIPTION_PHONE}`,
      name: '老鼠',
      cardText: '粪便怎么认，老鼠夹怎么放，哪些洞要堵。',
      heading: '家里有老鼠：先放夹子，再堵洞',
      summary: '看到一只老鼠，先去水槽下面和炉灶后面找粪便，长3到6毫米，像米粒。找到了，今晚就贴着墙放老鼠夹。之后要把6毫米以上的洞都堵上，不然还会有老鼠进来。',
      imageAlt: '一只灰色小家鼠在吃种子，耳朵又大又圆',
      sections: [
        {
          heading: '今晚怎么放老鼠夹',
          blocks: [
            {
              list: [
                '拉开炉灶和冰箱，打开水槽下面的柜子，找到有粪便的地方，夹子就放在那里。',
                '沿着有粪便的墙，每隔1米放一个，放饵的一头贴着墙。',
                '每个夹子抹一点点花生酱。棉花球也行，母鼠会拿去做窝。',
                '麦片、大米和宠物粮换到金属或玻璃容器里。',
                '租房的话，今天就写信息告诉房东。灭鼠[一般由房东负责](guide/who-pays-exterminator)。',
              ],
            },
          ],
        },
        {
          heading: '怎么知道是老鼠',
          blocks: [
            '城里几乎都是小家鼠，身长6到9.5厘米，尾巴和身子差不多长。13毫米以上的粪便，更像是[大老鼠](pest/rats)的。',
            '晚上厨房安静下来，墙里会有抓挠声。老鼠很会爬，声音也可能从天花板传来。米袋或麦片盒被咬掉一角，抽屉里或箱子后面有一团碎纸，也是它们留下的。',
          ],
        },
        {
          heading: '老鼠从哪里进来',
          blocks: [
            '6毫米的洞，老鼠就钻得进来。在duplex、triplex这类多户小楼里，水管周围常有洞，老鼠顺着水管上下楼。我们先查这几处：',
            {
              list: [
                '水槽下面、马桶后面和进水管周围',
                '炉灶后面的燃气管和插座',
                '烘干机的排气口',
                '阳台门和地下室门的门槛',
                '地基和外墙板之间的缝',
              ],
            },
            '洞也可能在邻居家或共用的地下室，所以自己家堵好了，还可能看到老鼠。蒙特利尔公共卫生部门要求房东处理整栋楼。',
          ],
        },
        {
          heading: '我们怎么处理',
          blocks: [
            '我们从厨房查起，顺着水管一直看到地下室。夹子贴着墙，放在粪便附近。需要用毒饵的话，用固体的，锁在毒饵盒里。够得着的洞我们会堵上，小洞用钢丝绒和密封胶，大洞用金属或水泥。',
            '窝里的小老鼠要等第一批被抓之后才出来，所以可能要再来一次。[加拿大卫生部](https://www.canada.ca/en/health-canada/services/pest-control-tips/rats-mice.html)建议2到3周后重新放一次夹子。',
            '上门前，请清空水槽下的柜子和炉灶下的抽屉，把宠物关到别的房间。夹子留在原处，告诉我们抓到几只、哪个房间几点有声音。',
          ],
        },
        {
          heading: '老鼠粪便怎么清理',
          blocks: [
            '干的粪便不要扫，也不要吸尘（[加拿大公共卫生局的建议](https://www.canada.ca/en/public-health/services/diseases/hantaviruses/prevention-hantavirus-infection.html)）。按这些步骤清理：',
            {
              steps: [
                '打开窗户，离开房间30分钟。',
                '戴上橡胶或塑料手套，在封闭的地方还要戴N95口罩。',
                '用消毒剂浸湿粪便，或者用1份漂白水兑9份清水，现配现用。等10分钟。漂白水不能和别的清洁剂混用。',
                '用纸巾捡起来，扔进有盖的垃圾桶，再给周围消毒。',
                '先洗手套，再脱手套，最后洗手。',
              ],
            },
          ],
        },
        {
          heading: '价格和质保',
          blocks: [
            `公寓灭鼠${startingAt('mice')}，含税，具体看房子大小、老鼠多少和要堵几个洞。检查和报价免费，电话${PHONE}。质保期一般是30到90天，这期间老鼠又出现，我们免费再来。`,
          ],
        },
      ],
      faqs: [
        {
          question: '只看到一只，家里还有别的吗？',
          answer: '往往还有。把看到的粪便清理掉，第二天再看同一个地方。有新的，就至少还剩一只。',
        },
        {
          question: '多久才算抓干净？',
          answer: '看老鼠有多少，更要看还有没有洞开着。一周没抓到，也没有新粪便，是好迹象。过了两三周还在抓到，请联系我们，多半还有口子没堵。',
        },
        {
          question: '超声波驱鼠器有用吗？',
          answer: '没用。声音穿不过家具，老鼠很快也习惯了。[加州大学](https://ipm.ucanr.edu/home-and-landscape/house-mouse/)说，没有多少证据表明它能赶走已经住下的老鼠。还是把洞堵上。',
        },
        {
          question: '毒饵对孩子和宠物有危险吗？',
          answer: '有，毒饵对他们也有毒。所以魁北克规定要用固体毒饵，放在人和宠物打不开的盒子里。家里有小孩或宠物，请告诉我们，可以改用老鼠夹。',
        },
      ],
    },
    'pest/rats': {
      title: '蒙特利尔灭大老鼠：地下室、墙里、院子',
      description: `粪便长13到20毫米，像橄榄核，是大老鼠留下的。我们找到入口，放老鼠夹，再把洞堵上。公寓${startingAt('rats')}，含税，${DESCRIPTION_PHONE}`,
      name: '大老鼠',
      cardText: '先关上房门，找到入口，再放夹子和堵洞。',
      heading: '家里出现大老鼠（褐家鼠）怎么办',
      summary: `大老鼠能进屋，是因为有口子，比如破了的下水管、管道边的空隙，或者12毫米以上的裂缝。先关上那个房间的门，拍张照片，打${PHONE}。我们会找到入口，放老鼠夹，再把洞堵上。`,
      imageAlt: '一只棕色的褐家鼠走过院子，周围是枯叶和高草',
      sections: [
        {
          heading: '看到大老鼠，马上做什么',
          blocks: [
            {
              list: [
                '关上房门，用毛巾塞住门底的缝。别让孩子和宠物进去，也不要自己抓。',
                '给大老鼠拍张照片，或者在粪便旁边放一枚硬币再拍，[发到WhatsApp](whatsapp)。',
                '找12毫米以上的洞，看水槽下面、地漏周围、地基和门底，找到了指给师傅看。',
                '盖好垃圾桶，宠物粮放进金属或玻璃容器。剩饭不要倒进马桶或厨余粉碎机。',
                '租房的话，今天就书面通知房东，消息留一份底。',
              ],
            },
          ],
        },
        {
          heading: '大老鼠还是小老鼠',
          blocks: [
            {
              table: {
                caption: '大老鼠和小老鼠的区别',
                head: ['看什么', '大老鼠（褐家鼠）', '小老鼠（小家鼠）'],
                rows: [
                  ['粪便', '13到20毫米', '3到6毫米'],
                  ['身长，不算尾巴', '最长28厘米', '6到9.5厘米'],
                  ['耳朵', '小', '大'],
                  ['鼻子', '圆钝', '尖'],
                  ['能钻进的洞', '约12毫米', '6毫米'],
                ],
              },
            },
            '大老鼠总走同一条路，毛会在水管和墙脚蹭出深色油印。夜里墙内有跑动声，地基旁边有洞，也是它们的痕迹。如果粪便像米粒，请看[老鼠](pest/mice)那一页。',
          ],
        },
        {
          heading: '大老鼠从哪里来',
          blocks: [
            {
              list: [
                '在地下室的地漏或马桶附近看到，可能是下水管破了，或者有不用的接口没封。',
                '在院子的棚子或门廊下看到，多半有鼠洞。',
                '在多户小楼的墙里或天花板里，可能是管道周围有空隙，有时在邻居家那边。',
              ],
            },
            '[蒙特利尔市政府](https://montreal.ca/en/topics/rodent-control)说，下水道损坏或者开挖施工时，大老鼠会跑到地面上来。',
          ],
        },
        {
          heading: '我们怎么处理',
          blocks: [
            '屋里有大老鼠算紧急情况，在大蒙特利尔地区一般2到4小时能到。检查免费，开始之前您就知道价格。',
            '我们把地下室、管道、排水口、门和外墙都看一遍，夹子贴着墙，放在有粪便或油印的地方。需要用毒饵的话，用固体的，放在上锁的盒子里。大老鼠怕新东西，夹子可能空好几天，所以有时要再来一次。',
            '然后用金属、铁丝网或水泥封住入口。下水管破了还要请水管工，没修好之前，大老鼠会一直来。',
            '上门前，请清出地下室墙脚和水槽下面的空间，把猫狗关在房间里，记下在哪里、几点看到或听到。附近有人在挖地，也请告诉我们。',
          ],
        },
        {
          heading: '房东、市政府还是自己管',
          blocks: [
            {
              table: {
                caption: '大老鼠在哪里，由谁处理',
                head: ['地点', '谁处理', '第一步'],
                rows: [
                  ['租的房子', '房东', '书面通知房东，没有动静就打311'],
                  ['自己的房子', '您自己', '请灭虫公司，需要的话修下水管接口'],
                  ['公园或后巷', '市政府', '打311'],
                ],
              },
            },
            `租客在什么情况下可能要付钱，见${WHO_PAYS}。`,
          ],
        },
        {
          heading: '价格和质保',
          blocks: [
            `公寓${startingAt('rats')}，含税。独立屋、鼠害重，或者地基上有洞，价格会高一些。质保期一般是30到90天，这期间大老鼠又出现，我们免费再来。`,
          ],
        },
      ],
      faqs: [
        {
          question: '可以自己买老鼠药吗？',
          answer: '要看成分。2022年起，蒙特利尔居民不能买，也不能用含有[这六种成分](https://montreal.ca/en/topics/using-pesticides)的产品：brodifacoum、bromadiolone、bromethalin、chlorophacinone、difethialone和phosphine。药也堵不上洞，加拿大卫生部说不能只靠毒饵。',
        },
        {
          question: '大老鼠会从马桶里钻出来吗？',
          answer: '会。褐家鼠很会游泳，能顺着下水道或破了的管子上来。盖上马桶盖，关上门，给我们打电话。之后要检查下水管接口，这归业主负责。',
        },
        {
          question: '被大老鼠咬了怎么办？',
          answer: '打811（Info-Santé）。[美国CDC](https://www.cdc.gov/healthy-pets/rodent-control/index.html)说，啮齿动物会传播钩端螺旋体病、沙门氏菌病和鼠咬热，被咬、吃了弄脏的食物或接触粪便和尿都可能感染。干粪便不要扫，也不要吸尘。',
        },
        {
          question: '要多久才能解决？',
          answer: '主要看它们怎么进来的。大老鼠可能好几天甚至几周都不碰夹子，破管子不修，别的还会进来。一周没抓到，也没有新痕迹，我们才算处理完。',
        },
      ],
    },
    'pest/ants': {
      title: '蒙特利尔灭蚂蚁：厨房有蚂蚁怎么办',
      description: `厨房里有一队蚂蚁，先跟着它们找到出来的那条缝，不要喷药。公寓灭蚂蚁${startingAt('ants')}，含税，也可以发照片让我们认种类。${DESCRIPTION_PHONE}`,
      name: '蚂蚁',
      cardText: '跟着蚂蚁找到缝隙，用饵剂，不要喷药。',
      heading: '家里有蚂蚁：先找蚁巢，不要喷药',
      summary: '蚂蚁排成一队，一头是吃的，另一头通到蚁巢。跟着它们找到出来的缝，把食物收好。不要喷药，杀虫剂可能让一窝蚂蚁分成好几窝。',
      imageAlt: '蒲公英花上的一只深棕色铺道蚁',
      sections: [
        {
          heading: '擦掉之前，先跟着蚂蚁走',
          blocks: [
            {
              list: [
                '找到蚂蚁消失的地方，拍张照片，然后再擦。',
                '糖、蜂蜜、麦片和干的宠物粮放进密封容器。猫碗放在一个装了水的浅盘里。',
                '收起杀虫喷雾。它只杀得到您看见的蚂蚁，杀不到蚁后，还会影响之后要放的饵剂。',
                '今晚擦台面，倒垃圾，冲一冲要回收的瓶罐。',
                '在一只蚂蚁旁边放枚硬币，拍照[发给我们](whatsapp)，看大小有助于认出种类。',
              ],
            },
          ],
        },
        {
          heading: '铺道蚁还是木匠蚁',
          blocks: [
            '我们这里最常见的是这两种。先看大小，再看颜色。',
            {
              table: {
                caption: '铺道蚁和木匠蚁的区别',
                head: ['看什么', '铺道蚁（pavement ant）', '木匠蚁（carpenter ant）'],
                rows: [
                  ['大小', '小', '工蚁6到16毫米'],
                  ['颜色', '棕色或黑色', '黑色，有时带红色或棕色'],
                  ['蚁巢', '石板和沥青下面，地基附近', '潮湿的木头、墙里、阁楼、保温层'],
                  ['留下什么', '像小火山口的沙堆', '一小堆木屑'],
                  ['对木头', '没有损害', '在里面挖通道'],
                ],
              },
            },
            '有木匠蚁，往往说明房子某处的木头受潮了。大冬天屋里有蚂蚁，或者很多带翅膀的蚂蚁从室内出来，蚁巢多半就在房子里。',
          ],
        },
        {
          heading: '我们怎么处理',
          blocks: [
            '我们先认出种类，再顺着路线找蚁巢，屋里屋外都看。院子石板下的巢和厨房墙里的巢，做法不一样。',
            '屋里主要用饵剂。工蚁要把它搬回巢里分着吃，所以药效必须慢一些。我们的产品在加拿大卫生部注册，按标签使用。施用杀虫剂时人和宠物都要离开，我们会告诉您几点回来。',
            '我们走后，就算饵剂旁边还有蚂蚁，也不要动它。[加拿大卫生部](https://www.canada.ca/en/health-canada/services/pest-control-tips/ants.html)建议至少放两周。',
          ],
        },
        {
          heading: '上门前要准备什么',
          blocks: [
            {
              list: [
                '清空水槽下面的柜子，把有蚂蚁的踢脚线前面腾空。',
                '它们走的路上不要喷药，喷过药的地方再放饵剂，蚂蚁会躲开。',
                '记下在哪个房间、什么时候看到。',
                '家里漏过水或泡过水，哪怕是以前的事，也请告诉我们。',
              ],
            },
          ],
        },
        {
          heading: '已经喷过药怎么办',
          blocks: [
            '在屋里喷药，可能逼一部分蚂蚁另外做窝，结果第二个房间也有蚂蚁。先停下来，记下喷过哪些地方，罐子留着，把产品名称告诉我们。等蚂蚁又走出一条固定的路线，再把饵剂放在没喷过药的地方。',
          ],
        },
        {
          heading: '价格，还有租客该做什么',
          blocks: [
            `公寓灭蚂蚁${startingAt('ants')}，含税，要看蚂蚁多少和蚁巢的位置。质保期内蚂蚁又出现，我们免费再处理。想问价格，打${PHONE}，或者看[价格页](prices)。`,
            `蚁巢可能在邻居的阳台下面或共用的墙里，可以问问邻居有没有看到。租客请书面通知房东，附上照片和日期。在魁北克一般由房东负责，见${WHO_PAYS}。`,
          ],
        },
      ],
      faqs: [
        {
          question: '可以自己用硼砂配蚂蚁药吗？',
          answer: `不要自己配，硼砂有毒。[加拿大卫生部](https://www.canada.ca/en/health-canada/services/chemicals-product-safety/boric-acid.html)说不要用硼酸自制杀虫剂，而硼砂可能变成硼酸。可以买注册过的饵剂，剂量已经配好，装在封闭的盒子里。有人误食，请打${POISON_CENTRE}。`,
        },
        {
          question: '冬天家里为什么有蚂蚁？',
          answer: '蚁巢多半就在楼里暖和的地方。又大又黑的，几乎可以肯定是木匠蚁，最好在开春前请人检查房子。',
        },
        {
          question: '春天只看到一只，要紧吗？',
          answer: '它可能是出来找食物的侦察蚁。擦干净台面，那个地方多留意几天。',
        },
        {
          question: '开水能浇掉蚁巢吗？',
          answer: '加拿大卫生部说，开水能让蚁群暂时变小，之后蚁巢可能恢复。这个办法只能用在室外。墙里的巢要用饵剂，或者直接处理蚁巢。',
        },
      ],
    },
    prices: {
      title: '蒙特利尔灭虫价格：臭虫、蟑螂、老鼠多少钱',
      description: `公寓灭老鼠、蟑螂、蚂蚁${startingAt('mice')}，臭虫${startingAt('bed-bugs')}，都含税。公寓、独立屋和商铺的价格分开列出，虫子多或有洞要堵会贵一些。${DESCRIPTION_PHONE}`,
      name: '价格',
      cardText: '公寓、独立屋和商铺的起步价，都含税。',
      heading: '灭虫要花多少钱',
      summary: `公寓里的多数虫害${startingAt('spiders')}或${startingAt('mice')}，臭虫和黄蜂${startingAt('bed-bugs')}，都已含税。上门检查和报价免费。看过房子以后我们才定价，您同意了才开始处理。`,
      imageAlt: COMPANY_IMAGE,
      sections: [
        {
          heading: '各种虫害的起步价',
          blocks: [
            {
              table: {
                caption: '起步价，已含税',
                head: ['虫害或鼠害', '公寓或condo', '独立屋', '商铺'],
                rows: PRICED_PESTS.map(([service, label]) => [label, ...pricesOf(service, ['apartment', 'detached-small', 'commercial'])]),
              },
            },
            `臭虫在联排屋${startingAt('bed-bugs', 'townhouse')}。如果需要第二次处理，费用是${price(SECOND_BED_BUG_TREATMENT)}。`,
            `表里没有的虫子，请打${PHONE}，或者[发张照片](whatsapp)，我们给您报价。`,
          ],
        },
        {
          heading: '几种虫害一起处理的套餐',
          blocks: [
            {
              table: {
                caption: '套餐价，已含税',
                head: ['套餐包含', '住宅', '商铺'],
                rows: PRICED_PACKAGES.map(([id, label]) => [label, ...pricesOf(id, ['apartment', 'commercial'])]),
              },
            },
            `定期上门，每次也便宜一些。每季来一次，每次减${percent(FREQUENCY_DISCOUNTS.seasonal)}。每月来一次，每次减${percent(FREQUENCY_DISCOUNTS.monthly)}。`,
          ],
        },
        {
          heading: '哪些情况会加价',
          blocks: [
            {
              list: [
                `虫子多。我们的[网上报价工具](quote)（英文）里，看到好几只大约加${percent(SEVERITY_MULTIPLIERS.medium - 1)}，天天看到大约加${percent(SEVERITY_MULTIPLIERS.high - 1)}。套餐价不变。`,
                '房子大。这主要影响臭虫的价格，因为每个有人睡的房间都要处理。',
                '位置不好够。三楼的黄蜂窝或房子底下的架空层，要花更多时间。',
                '有洞要堵。堵水管边的缝很快，地基开裂是另外一项工程，我们会在报价里写明。',
              ],
            },
          ],
        },
        {
          heading: '付款方式和比较报价',
          blocks: [
            '现金、信用卡、借记卡或电子转账都可以，服务完成后付款。',
            '比较两家报价时，问清楚价格包含几次上门、含不含税、质保管哪些情况、有多久，也问一下许可证号。有的报价很低，但只含一次上门，最后可能花得更多。',
          ],
        },
        {
          heading: '租客付钱之前先通知房东',
          blocks: [
            `在魁北克，灭虫费多数情况由房东付。自己掏钱之前，请先看${WHO_PAYS}，并书面通知房东。那一页有一封法文信，可以复制后寄给房东。`,
          ],
        },
      ],
      faqs: [
        {
          question: '上门检查收费吗？',
          answer: '不收费，报价也免费。您可以不接受报价。',
        },
        {
          question: '网上算出来的就是最后的价格吗？',
          answer: '那是按您的回答估算的。我们看过房子才确认价格，您接受了才开始处理。[报价工具](quote)只有英文和法文。',
        },
        {
          question: '臭虫要处理几次？',
          answer: `看有几个房间受影响、准备得怎样，还有邻居家的情况。虫卵可能在第一次之后孵化，所以有时需要第二次，费用是${price(SECOND_BED_BUG_TREATMENT)}。检查之后，我们会按您家的情况说明。`,
        },
        {
          question: '有质保吗？',
          answer: '有，一般是30到90天，看是哪种虫害或鼠害。这段时间里虫子或老鼠又出现，我们免费再来，条件是您按要求做了准备。',
        },
      ],
    },
    'guide/who-pays-exterminator': {
      title: '魁北克租房有虫：灭虫费房东付还是租客付',
      description: '在魁北克，灭虫费多数情况由房东付，证明是租客的错时例外。在蒙特利尔，房东收到通知却不处理，可以打311。附一封可以复制的法文信。',
      name: '灭虫谁付钱',
      cardText: '魁北克的规定和例外，附一封写给房东的法文信。',
      heading: '家里有虫，房东付钱还是租客付钱？',
      summary: '在魁北克一般由房东付，因为房东必须让房子适合居住。租客看到虫子或老鼠要马上告诉房东，并在处理前整理好房间。如果证明是租客的错，比如拖了太久才说，租客可能要付灭虫费。',
      imageAlt: COMPANY_IMAGE,
      sections: [
        {
          heading: '基本规定',
          blocks: [
            '租约期间，房东要让房子一直适合居住。处理租房纠纷的是住房行政法庭（Tribunal administratif du logement，简称TAL）。它把蟑螂、臭虫、蚂蚁、老鼠和大老鼠列为[不卫生状况](https://www.tal.gouv.qc.ca/en/the-dwelling/unsanitary-conditions)的例子。法律信息网站[Éducaloi](https://educaloi.qc.ca/en/legal-news/of-mice-and-men-whos-responsible-when-a-home-is-infested-with-pests-or-rodents/)也告诉房东，灭虫是他们的责任。',
            '租客要保持房子干净，发现严重问题就说，还要让灭虫公司进门。',
            '这里是一般信息，不能代替法律意见。您自己的情况，请问TAL或查Éducaloi。蒙特利尔公共卫生部门另有一份[中文传单](https://ccsmtlpro.ca/sites/mtlpro/files/media/document/DRSP_BlattesRongeurs_DepliantPesticides_CHINOIS.pdf)，讲商店杀虫剂的风险，还有租客和房东各自的责任。传单举的例子是给房东一周时间，下面的步骤和法文信按市政府网页写的10个工作日。',
          ],
        },
        {
          heading: 'TAL判过的三个案子',
          blocks: [
            {
              list: [
                'Savard c. Clerveau，2023年：租客没有在合理时间内报告蟑螂，要还给房东$605的灭虫费。',
                'Dhayne c. Ratto，2024年：房东说虫害怪租客，但证明不了租客有疏忽。TAL没有接受，也不同意终止租约。',
                'Royer c. Groupe immobilier Eddy Savoie inc.，2022年：租约写着，入住6个月内发现臭虫由租客付钱。TAL认为这一条无效。',
              ],
            },
            '更多案例见[TAL的摘要](https://www.tal.gouv.qc.ca/en/summary-decisions-condition-dwelling)。结果要看证据，照片和消息都要留着。',
          ],
        },
        {
          heading: '怎么通知房东',
          blocks: [
            {
              steps: [
                '拍照，记下日期、房间和看到的东西。',
                '当天打电话或发短信告诉房东。',
                '再寄书面通知。在LaSalle、Lachine和Plateau，[市政府网页](https://montreal.ca/en/request-dwelling-inspection)要求用挂号信（courrier recommandé），给房东10个工作日。',
                '留好副本、加拿大邮政的收据和照片。市政府提醒，没有通知过的证据，您在TAL的案子可能被驳回。',
                '不要自己处理，这是市政府对租客的要求。',
                '房东不管，就打311。您可以同时或之后去找TAL。',
              ],
            },
            '信写不出来，可以打211，他们会介绍能帮您写信的机构。',
          ],
        },
        {
          heading: '可以复制的法文信',
          blocks: [
            '下面是一封正式催告函（mise en demeure），用法文写，方便房东看懂。信的开头写明用挂号信寄出。信里说您从哪天起在哪些房间看到什么，哪天已经告诉过房东。它要求房东在收信后10个工作日内，请有许可证的公司来检查和处理。您答应在房东提前24小时通知后开门，并按要求做准备。到期没有处理，您可以向市政府投诉，也可以找TAL，不再另外通知。信里写着随信附上照片，寄的时候别忘了放进去。',
            '方括号里的字要换成您自己的，按顺序是：',
            {
              list: [
                '[Ville et date]，城市和日期',
                '[nom et adresse du propriétaire]，房东的姓名和地址',
                '[parasite]，虫害种类：punaises de lit（臭虫）、coquerelles（蟑螂）、souris（老鼠）、rats（大老鼠）或fourmis（蚂蚁）',
                '[adresse et numéro du logement]，您的地址和单元号',
                '[date]，第一处写开始看到的日期，第二处写告诉房东的日期',
                '[souris, coquerelles ou punaises de lit]，写您看到的那一种',
                '[pièces]，房间：la cuisine（厨房）、la salle de bain（浴室）、la chambre（卧室）',
                '[téléphone ou texto]，电话写téléphone，短信写texto',
                '[Nom, adresse, téléphone, courriel et signature]，您的姓名、地址、电话、电邮和签名',
              ],
            },
            { letter: LANDLORD_LETTER.fr, writtenIn: 'fr' },
            'TAL认为，[催告函](https://www.tal.gouv.qc.ca/en/the-dwelling/formal-notice)给10天是合理的。',
          ],
        },
        {
          heading: '房东进门和处理当天',
          blocks: [
            '房东要进来检查或施工，得提前24小时通知，口头或书面都行，施工时间是早上7点到晚上7点。紧急维修不用通知（[TAL的规定](https://www.tal.gouv.qc.ca/en/the-dwelling/access-to-the-dwelling-and-visiting-rights)）。租客不让进门或不做准备，TAL可以命令租客配合。',
            '施药时，只有施药的人能留在屋里，宠物也要出去。几点回来，按灭虫公司给的时间。',
          ],
        },
      ],
      faqs: [
        {
          question: '可以自己请灭虫公司，再从房租里扣吗？',
          answer: '先问TAL。房东接到通知却不管时，租客可以先自己付钱做[紧急且必要的维修](https://www.tal.gouv.qc.ca/en/the-dwelling/urgent-and-necessary-repairs)，房东不肯还钱再从房租里扣。TAL举的例子有漏水、电线故障和暖气坏了，里面没有虫害。',
        },
        {
          question: '因为臭虫，可以搬走或者不交房租吗？',
          answer: '有风险。2019年的Chabot-Fournier c. Gagné一案，TAL认为臭虫没有让那套房子变得不能住，房东也认真处理了，搬走的租客要付三个月房租。房子真的不适合居住时可以搬走，但要在搬走前或搬走后10天内通知房东。比较稳妥的办法是向TAL申请减租。',
        },
        {
          question: '签租约前，房东要说楼里有虫吗？',
          answer: '要。2019年的Lumande c. Raamco International Properties Canadian Ltd.一案，楼里有蟑螂和臭虫，TAL认为房东在签约时就该告诉租客。签之前先问，让对方书面回答。',
        },
        {
          question: 'Laval和Longueuil也一样吗？',
          answer: '不完全一样。在Laval，租客发现臭虫要马上告诉房东，房东要书面通知市政府，并在7天内请有认证的公司，投诉打311或450 978-8000（[L-12519号法规](https://www.laval.ca/wp-content/uploads/2024/12/reglement-l-12519.pdf)，法文）。在Longueuil，房东没有回应就寄书面通知，给10天，再打311（[Santé Montérégie的传单](https://extranet.santemonteregie.qc.ca/app/uploads/2024/02/depliant-trajectoire-logement-insalubre.pdf)，法文）。',
        },
      ],
    },
  },
};

export default translation;
