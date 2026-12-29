import type { Content } from './types'

export const zh: Content = {
  ui: {
    skip: '跳到正文',
    menu: '主导航',
    otherLang: 'EN',
    services: '服务',
    work: '案例',
    about: '关于我们',
    contact: '联系我们',
    features: '功能',
    steps: '合作方式',
    readCase: '看案例',
    allWork: '全部案例',
    seeAll: '查看全部案例',
    seeServices: '看详细服务',
    goodFit: '适合这些情况',
    example: '看实例',
    nextCase: '下一个案例',
    home: '首页',
    siteLinks: '全站链接',
    forManagers: '物业管理'
  },
  home: {
    meta: {
      title: '温哥华软件开发、网站制作、企业系统 | Agape Consulting',
      description: '温哥华本地软件公司，为企业做中英文网站、业务系统和 AI 功能，也接现有系统的维护和升级。'
    },
    heading: '按您的做事方式，做好用的软件',
    lead: '我们在温哥华为企业做网站和业务系统，中英文都能做。',
    button: '聊聊您的项目',
    screen: {
      image: 'stayproDashboard',
      alt: 'StayPro 后台首页，上方是房源数、当天对话、自动回复率和待处理问题，下方列出近期客人问题和处理状态，右侧是常用入口'
    },
    caption: '图中为我们的物业管理演示系统 StayPro 的后台首页（示例数据），以及为 BB World Care 制作的网站。',
    phone: {
      image: 'bbPhone',
      alt: 'BB World Care 手机版中文首页'
    },
    workHeading: '近期作品',
    services: {
      heading: '我们做什么',
      intro: '说说遇到的问题就行，不用懂技术名词。',
      items: [
        {
          title: '网站制作',
          text: '中英双语，打开快，您的团队自己也能更新。'
        },
        {
          title: '业务系统',
          text: '把散在表格、邮件和微信里的工作放到一处。'
        },
        {
          title: 'AI 功能',
          text: '自动整理消息、起草回复、准备报表，由您的团队确认后再发。'
        },
        {
          title: '维护和升级',
          text: '已经有系统的，我们帮您修、帮您加功能，也能和其他软件打通。'
        }
      ]
    },
    about: {
      heading: '小公司，直接对接',
      text: [
        'Agape Consulting 是温哥华本地的软件公司，创始人有九年网页软件开发经验，前端后台都做。',
        '我们先看您现在怎么做事，再做一个小版本给您试用。做不了的，我们会直接告诉您。'
      ]
    },
    contact: {
      heading: [
        '想做什么，',
        '或者想修什么？'
      ],
      text: '打电话或者发邮件说一句就行，中英文都可以。'
    }
  },
  property: {
    meta: {
      title: '温哥华物业管理系统：报修、租客消息、业主报表 | Agape Consulting',
      description: '为大温物业管理公司开发报修、租客沟通和业主报表系统，支持中英文，也接现有系统的维护和升级。'
    },
    heading: [
      '报修、',
      '租客消息、',
      '业主报表，',
      '一个系统管好'
    ],
    lead: '为大温的物业管理公司开发系统，也接现有系统的维护和升级。',
    button: '预约看演示',
    screen: {
      image: 'stayproStatement',
      alt: 'StayPro 生成的业主月报：一套房源当月的租金收入，佣金、清洁费等各项支出，以及最后归业主的净收入，旁边是入住晚数和入住率'
    },
    caption: '图中为我们的演示系统 StayPro 生成的业主月报，房源、业主和金额都是示例数据。',
    features: {
      heading: '能帮您省哪些事',
      intro: '可以只做其中一样，也可以说说别的问题。',
      items: [
        {
          title: '在线报修',
          text: '租客拍照上传，每个问题都有记录，不用翻聊天记录。'
        },
        {
          title: '进度通知',
          text: '师傅约好了、修完了，租客和业主自动收到消息。'
        },
        {
          title: '租客咨询',
          text: 'AI 按您的楼规起草中英文回复，您的团队确认后再发。'
        },
        {
          title: '业主月报',
          text: '每月收支自动汇总成初稿，您核对一下就能发。'
        },
        {
          title: '现有系统',
          text: '不用换。我们帮您维护、加功能，或者和其他软件打通。'
        }
      ]
    },
    steps: {
      heading: '先从一件事做起',
      intro: '不用一下子全改。',
      items: [
        {
          title: '看看您现在怎么做',
          text: '打个电话，或者发几条消息就行。'
        },
        {
          title: '试用一个小版本',
          text: '先拿几套房实际用一用。'
        },
        {
          title: '好用再继续',
          text: '真能省时间，我们再往下做。'
        }
      ]
    },
    contact: {
      heading: '哪件事最费时间？',
      text: '打电话或者发邮件说一句就行，中英文都可以。'
    }
  },
  services: {
    meta: {
      title: '网站制作、业务系统、AI 功能、软件维护 | 温哥华 Agape Consulting',
      description: 'Agape Consulting 的服务：中英文网站、定制业务系统、AI 功能，以及现有软件的维护和升级。'
    },
    heading: '我们能帮您做什么',
    lead: '一共四类。可以先做一样，以后再慢慢加。',
    list: [
      {
        id: 'websites',
        title: '网站制作',
        lead: '把您的业务讲清楚，手机上好看好用，让客户找得到您。',
        when: ['网站旧了、打开慢，手机上不好用', '客户里中文、英文都有', '改一句话都要等别人'],
        includes: [
          { title: '设计和开发', text: '公司官网、服务介绍、活动页面、作品展示，按您的业务来做，不套现成模板。' },
          { title: '中英双语', text: '两种语言都读得顺，一键切换。' },
          { title: '方便客户联系', text: '留言、预约、询价、电话和微信都可以放。' },
          { title: 'Google 搜索', text: '页面标题、描述、站点地图和打开速度都会处理，也可以帮您设置 Google 商家资料。' },
          { title: '自己能更新', text: '需要的话，配一个简单的后台，文字和图片您的团队自己改。' }
        ],
        example: 'bb-world-care'
      },
      {
        id: 'systems',
        title: '业务系统',
        lead: '把散在表格、邮件和微信里的工作，放到一处管。',
        when: ['同样的资料要重复录好几遍', '进度只有一个人清楚', '每次做报表都要花几个小时'],
        includes: [
          { title: '资料和进度', text: '客户、工单、订单、房源、案件，都有状态和记录可查。' },
          { title: '在线提交', text: '报修、询价、申请一次填完整，照片和文件一起上传。' },
          { title: '客户和员工登录', text: '每个人只看到自己该看的内容。' },
          { title: '自动提醒', text: '约好了、快到期了、做完了，自动发邮件或短信。' },
          { title: '报表', text: '月报和汇总直接从现有记录里生成。' }
        ],
        example: 'staypro'
      },
      {
        id: 'ai',
        title: 'AI 功能',
        lead: '让 AI 帮忙看、帮忙分、帮忙起草，最后由您的团队决定。',
        when: ['每天都在回答一样的问题', '重要的消息常常被淹没', '还在手工从文件里抄资料'],
        includes: [
          { title: '起草回复', text: '按您的规定和资料写好中英文回复，确认后再发。' },
          { title: '消息分类', text: '急的、普通的、垃圾信息分开，再转给负责的人。' },
          { title: '读取文件', text: '从表格、发票和 PDF 里找出姓名、日期和金额，由您的团队核对。' },
          { title: '整理重点', text: '长对话、长报告，只留下需要您做决定的部分。' }
        ],
        example: 'staypro'
      },
      {
        id: 'maintenance',
        title: '维护和升级',
        lead: '现有的软件不用换，我们让它更好用。',
        when: ['原来的开发者找不到了', '经常出错，或者越来越慢', '两个软件之间资料不通'],
        includes: [
          { title: '先做检查', text: '看代码、服务器和账号，告诉您哪些要马上处理，哪些可以等。' },
          { title: '修复问题', text: '程序错误、表单失灵、页面太慢、安全更新。' },
          { title: '加新功能', text: '缺什么补什么，不用推倒重来。' },
          { title: '软件打通', text: '网站、会计、邮件等软件之间互传资料，前提是对方软件支持。' },
          { title: '每月维护', text: '定期更新、备份，处理小改动。' }
        ]
      }
    ],
    steps: {
      heading: '怎么合作',
      intro: '早点看到东西，最后就不会有意外。',
      items: [
        { title: '先聊聊', text: '说说遇到的问题，给我们看看您现在怎么做。' },
        { title: '定好方案', text: '做什么、多少钱、什么时候交，动工前都写清楚。' },
        { title: '早点试用', text: '先用一个小版本，哪里要改直接说。' },
        { title: '上线和售后', text: '正式上线，教会您的团队，之后有问题也找得到人。' }
      ]
    },
    questions: {
      heading: '常见问题',
      intro: '没有您想问的，直接问我们就好。',
      items: [
        { title: '大概要多少钱？', text: '看项目大小。您先说需要什么，我们报好价再开始。' },
        { title: '现在的系统一定要换吗？', text: '多数情况不用。我们先看看现有的，好用的部分都留下。' },
        { title: '我不懂技术，有关系吗？', text: '没关系。用自己的话说就行，我们会用大白话解释有哪些做法。' },
        { title: '你们用什么技术？', text: '主要是 React、Next.js 和 TypeScript，后台用 Node.js 或 Python。现有的软件，我们先看它用的是什么，再告诉您能不能接。' }
      ]
    },
    contact: {
      heading: ['不确定', '需要哪一种？'],
      text: '说说哪件事最费时间就行。打电话或者发邮件，中英文都可以。'
    }
  },
  work: {
    meta: {
      title: '案例：网站制作和业务系统 | Agape Consulting',
      description: '温哥华 Agape Consulting 的作品，包括物业管理演示系统和中英文客户网站。'
    },
    heading: '案例',
    lead: '两个客户网站，加上我们自己开发的一套系统。点进去看给谁用、做了什么。',
    contact: {
      heading: '也想做一个？',
      text: '打电话或者发邮件说一句就行，中英文都可以。'
    }
  },
  caseContact: {
    heading: '您也有类似的想法？',
    text: '打电话或者发邮件说一句就行，中英文都可以。'
  },
  cases: [
    {
      slug: 'staypro',
      name: 'StayPro',
      meta: {
        title: 'StayPro 物业管理演示系统 | Agape Consulting',
        description: 'StayPro 是我们自己开发的演示系统，管理房源、客人问题、账单、业主月报和销售跟进。'
      },
      summary: '我们自己开发的演示系统，房源、客人问题、账单和销售跟进都在一处。图中为示例数据。',
      card: {
        image: 'stayproStatement',
        alt: 'StayPro 业主月报，列出当月收入、支出和归业主的净收入'
      },
      lead: '我们自己开发的演示系统，给代管短住房源的公司用。',
      facts: [
        {
          label: '类型',
          value: '演示产品，不是客户项目'
        },
        {
          label: '适合',
          value: '物业和短住管理公司'
        },
        {
          label: '项目',
          value: '业务系统，带 AI 回复'
        },
        {
          label: '图中数据',
          value: '示例数据'
        }
      ],
      main: {
        image: 'stayproDashboard',
        alt: 'StayPro 后台首页，上方是房源数、当天对话、自动回复率和待处理问题，下方列出近期客人问题和处理状态，右侧是常用入口'
      },
      blocks: [
        {
          heading: '为什么做',
          intro: '想让大家看到，日常管理的事可以放在一个系统里。',
          items: [
            {
              title: '工作太分散',
              text: '客人消息、维修、账单、业主报表，常常各在各的地方。'
            },
            {
              title: '问题要有人跟',
              text: '门禁卡坏了、网速慢，处理到哪一步，大家都应该看得到。'
            }
          ]
        },
        {
          heading: '能做什么',
          intro: '这些页面都能实际操作，可以找我们演示。',
          items: [
            {
              title: '客人问题',
              text: '每个问题都标明待处理、处理中或已解决。'
            },
            {
              title: '客人消息',
              text: '对话集中在收件箱，另有页面测试 AI 回复。'
            },
            {
              title: '账务',
              text: '哪些预订还没收款，每月给业主的报表，都在里面。'
            },
            {
              title: '销售跟进',
              text: '新业主和合作方，从第一次联系到签约都有记录。'
            }
          ]
        }
      ],
      second: {
        image: 'stayproInbox',
        alt: 'StayPro 收件箱里打开的一段客人对话：客人用中文问停车位在哪里，StayPro AI 用中文回复了车位号和门禁卡放在哪里',
        heading: '客人消息和 AI 回复',
        text: '客人的消息都进同一个收件箱。像停车位在哪这类常见问题，StayPro AI 会用客人自己的语言回答；拿不准的，就转给团队处理。'
      }
    },
    {
      slug: 'ctoc',
      name: 'CTOC Enterprises',
      meta: {
        title: 'CTOC Enterprises 网站案例 | Agape Consulting',
        description: '为温哥华一家数据中心和高端物流公司制作单页网站。'
      },
      summary: '数据中心和贵重物品运输，两种完全不同的业务，用一页讲明白。',
      card: {
        image: 'ctoc',
        alt: 'CTOC Enterprises 首页'
      },
      lead: '为温哥华一家公司制作的单页网站，把两种完全不同的业务讲清楚。',
      facts: [
        {
          label: '客户',
          value: '物流与科技公司'
        },
        {
          label: '地点',
          value: '温哥华'
        },
        {
          label: '项目',
          value: '网站制作'
        },
        {
          label: '网址',
          value: 'ctocenterprises.com',
          href: 'https://ctocenterprises.com/'
        }
      ],
      main: {
        image: 'ctoc',
        alt: 'CTOC Enterprises 首页'
      },
      blocks: [
        {
          heading: '给谁看',
          intro: '两类客户，关心的事情很不一样。',
          items: [
            {
              title: '找数据中心的企业',
              text: '需要机房和算力，用来跑云服务和 AI。'
            },
            {
              title: '有贵重物品要运的客户',
              text: '收藏家、画廊和品牌，运送艺术品、珠宝和名表。'
            }
          ]
        },
        {
          heading: '我们做了什么',
          intro: '一开始就把两项业务都摆出来，再分开细讲。',
          items: [
            {
              title: '首屏讲清两项业务',
              text: '数据中心和物流并排列出，客户马上知道来对了地方。'
            },
            {
              title: '分段清楚',
              text: '能力、客户价值、全球网络依次展开，菜单一点就到。'
            },
            {
              title: '联系简单',
              text: '表单只有姓名、邮箱和留言。'
            }
          ]
        }
      ]
    },
    {
      slug: 'bb-world-care',
      name: 'BB World Care',
      meta: {
        title: 'BB World Care 网站案例 | Agape Consulting',
        description: '为温哥华和列治文的产后护理公司制作中英双语网站。'
      },
      summary: '温哥华和列治文的产后护理公司，很多客户人在国外就开始准备。网站中英双语，套餐、费用、医院和证件办理都讲得清楚。',
      card: {
        image: 'bbDesktop',
        alt: 'BB World Care 英文首页，一位母亲抱着新生儿'
      },
      lead: '为温哥华和列治文的产后护理公司制作的中英双语网站。',
      facts: [
        {
          label: '客户',
          value: '产后护理公司'
        },
        {
          label: '地点',
          value: '温哥华、列治文'
        },
        {
          label: '项目',
          value: '网站制作'
        },
        {
          label: '语言',
          value: '中文、英文'
        }
      ],
      main: {
        image: 'bbDesktop',
        alt: 'BB World Care 英文首页，一位母亲抱着新生儿'
      },
      blocks: [
        {
          heading: '给谁看',
          intro: '正在挑选月子服务的家庭，很多人还在国外。',
          items: [
            {
              title: '中英文都要有',
              text: '父母、长辈和本地家人，习惯看的语言不一定一样。'
            },
            {
              title: '问题特别多',
              text: '费用、医院、证件、月子餐、住哪里，联系之前都想先弄清楚。'
            }
          ]
        },
        {
          heading: '我们做了什么',
          intro: '先把这些问题一样样讲清楚，再让客户方便地找到人。',
          items: [
            {
              title: '四种套餐',
              text: '分开介绍，包含什么一看就明白，方便比较。'
            },
            {
              title: '准备指南',
              text: '费用、生产流程、证件办理和常见问题。'
            },
            {
              title: '细节各有页面',
              text: '中心环境、月子餐、客户故事和博客，都有单独的位置。'
            },
            {
              title: '直接联系',
              text: '微信、电话、免费咨询，不用填一张大表格。'
            }
          ]
        }
      ],
      phone: {
        image: 'bbPhone',
        alt: 'BB World Care 手机版中文首页',
        heading: '手机上随时能联系',
        text: '在手机上看，微信、电话和免费咨询按钮一直固定在屏幕底部，看到哪一页都能马上联系。'
      }
    }
  ]
}
