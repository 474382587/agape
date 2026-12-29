import type { Content } from './types'

export const en: Content = {
  ui: {
    skip: 'Skip to content',
    menu: 'Main',
    otherLang: '中文',
    services: 'Services',
    work: 'Case studies',
    about: 'About',
    contact: 'Contact us',
    features: 'What it can do',
    steps: 'How it works',
    readCase: 'Read the case study',
    allWork: 'All case studies',
    seeAll: 'See all case studies',
    seeServices: 'See each service in detail',
    goodFit: 'A good fit when',
    example: 'See an example',
    nextCase: 'Next case study',
    home: 'Home',
    siteLinks: 'Site',
    forManagers: 'For property managers'
  },
  home: {
    meta: {
      title: 'Custom Software and Web Development in Vancouver | Agape Consulting',
      description: 'Vancouver software company building websites, business systems and AI features in English and Chinese, and maintaining the software you already have.'
    },
    heading: 'Software that fits the way you already work',
    lead: 'We design and build websites and business systems for companies in Vancouver, in English and Chinese.',
    button: 'Start a project',
    screen: {
      image: 'stayproDashboard',
      alt: 'StayPro dashboard with counts of properties, conversations, auto-replies and open escalations, a list of recent guest issues with their status, and quick links'
    },
    caption: 'The dashboard of StayPro, our property management demo with sample data, and a website we built for BB World Care.',
    phone: {
      image: 'bbPhone',
      alt: 'BB World Care home page in Chinese on a phone'
    },
    workHeading: 'Recent work',
    services: {
      heading: 'What we do',
      intro: "Start with the problem. You don't need to know the technical name for it.",
      items: [
        {
          title: 'Websites',
          text: 'Clear, fast sites in English and Chinese that your team can keep up to date.'
        },
        {
          title: 'Business systems',
          text: 'One place for the work that now lives in spreadsheets, email and chat.'
        },
        {
          title: 'AI features',
          text: 'Sort messages, draft replies and prepare reports, with your team approving the result.'
        },
        {
          title: 'Maintenance and upgrades',
          text: 'Already have a system? We can fix it, add to it and connect it to your other tools.'
        }
      ]
    },
    about: {
      heading: 'Small on purpose',
      text: [
        'Agape Consulting is a small software company in Vancouver. Our founder has spent nine years building web software, from the screens people use to the systems behind them.',
        "We start by looking at how you work today, then build a small version for you to try. If we don't think we can help, we'll tell you."
      ]
    },
    contact: {
      heading: 'What would you like built or fixed?',
      text: 'Call, or send us one line about it. English, Mandarin or a mix of both is fine.'
    }
  },
  property: {
    meta: {
      title: 'Property Management Software in Vancouver | Agape Consulting',
      description: 'Repair requests, tenant messages and owner reports in one place. Custom tools and system maintenance for Metro Vancouver property managers.'
    },
    heading: 'Repairs, tenant messages and owner reports in one place',
    lead: 'We build tools for property managers in Metro Vancouver, and maintain the systems they already have.',
    button: 'Ask for a demo',
    screen: {
      image: 'stayproStatement',
      alt: "StayPro monthly owner statement for one property, listing rent income, expenses such as commission and cleaning, and the net income for the owner, next to the month's nights booked and occupancy"
    },
    caption: 'An owner statement from StayPro, our working demo. The property, owner and amounts shown are sample data.',
    features: {
      heading: 'What it can do for your team',
      intro: 'Take one of these, or tell us about something else.',
      items: [
        {
          title: 'Repair requests',
          text: "Tenants report a problem with photos, and every request stays in one list until it's done."
        },
        {
          title: 'Updates',
          text: "Tenants and owners hear when a repair is booked and when it's finished."
        },
        {
          title: 'Tenant questions',
          text: 'AI drafts replies in English or Chinese from your own building rules. Your team approves them.'
        },
        {
          title: 'Owner reports',
          text: 'Monthly figures pulled together in a draft you can check and send.'
        },
        {
          title: 'Your current system',
          text: "Keep it. We can maintain it, add what's missing or connect it to your other tools."
        }
      ]
    },
    steps: {
      heading: 'Start with one task',
      intro: 'No need to change everything at once.',
      items: [
        {
          title: 'Show us how you do it today',
          text: 'A short call or a few messages.'
        },
        {
          title: 'Try a small working version',
          text: 'Use it on real work with a few units.'
        },
        {
          title: "Decide if it's worth keeping",
          text: 'If it saves your team time, we carry on.'
        }
      ]
    },
    contact: {
      heading: 'Which task takes longer than it should?',
      text: 'Call, or send us one line about it. English, Mandarin or a mix of both is fine.'
    }
  },
  services: {
    meta: {
      title: 'Web Development, Business Systems and AI Services in Vancouver | Agape Consulting',
      description: 'What Agape Consulting does: websites in English and Chinese, custom business systems, AI features, and maintenance for software you already have.'
    },
    heading: 'What we can do for you',
    lead: 'Four kinds of work. You can start with one and add to it later.',
    list: [
      {
        id: 'websites',
        title: 'Websites',
        lead: 'A site that explains what you do, looks right on a phone and brings people to you.',
        when: ['Your site is old, slow or hard to use on a phone', 'You serve clients in both English and Chinese', 'Small changes mean waiting for someone else'],
        includes: [
          { title: 'Design and build', text: 'Company sites, service pages, landing pages and portfolios, made for your business instead of from a stock template.' },
          { title: 'English and Chinese', text: 'Both versions written to read naturally, with an easy switch between them.' },
          { title: 'Ways to reach you', text: 'Contact forms, booking requests, quote requests, phone and WeChat.' },
          { title: 'Being found on Google', text: 'Page titles, descriptions, sitemap, speed and help with your Google Business Profile.' },
          { title: 'Easy updates', text: 'A simple way for your team to change text and pictures, if you want one.' }
        ],
        example: 'bb-world-care'
      },
      {
        id: 'systems',
        title: 'Business systems',
        lead: 'One place for the work that now lives in spreadsheets, email and chat.',
        when: ['The same details get typed in more than once', 'Only one person knows where things stand', 'Reports take hours to put together'],
        includes: [
          { title: 'Records and tracking', text: 'Clients, jobs, orders, properties or cases, each with a clear status and history.' },
          { title: 'Request forms', text: 'Repairs, quotes or applications come in complete, with photos and files attached.' },
          { title: 'Client and staff logins', text: 'People see what they need, and nothing they shouldn\'t.' },
          { title: 'Reminders and updates', text: 'Emails or texts sent when something is booked, due or finished.' },
          { title: 'Reports', text: 'Monthly statements and summaries prepared from the records you already keep.' }
        ],
        example: 'staypro'
      },
      {
        id: 'ai',
        title: 'AI features',
        lead: 'Help with reading, sorting and drafting, while your team keeps the final say.',
        when: ['Your team answers the same questions every day', 'Important messages get buried', 'Someone copies details out of documents by hand'],
        includes: [
          { title: 'Draft replies', text: 'Answers in English or Chinese, based on your own rules and past information, ready for someone to approve.' },
          { title: 'Message sorting', text: 'Urgent, routine and spam separated, and each one sent to the right person.' },
          { title: 'Reading documents', text: 'Names, dates and amounts pulled from forms, invoices and PDFs for your team to check.' },
          { title: 'Summaries', text: 'Long conversations and reports cut down to what needs a decision.' }
        ],
        example: 'staypro'
      },
      {
        id: 'maintenance',
        title: 'Maintenance and upgrades',
        lead: 'Keep the software you have, and make it work better.',
        when: ['The person who built it is no longer around', 'It breaks, runs slowly or shows errors', 'Two of your programs don\'t talk to each other'],
        includes: [
          { title: 'Check-up', text: 'We look at the code, hosting and accounts, then tell you what\'s urgent and what can wait.' },
          { title: 'Fixes', text: 'Bugs, broken forms, slow pages and security updates.' },
          { title: 'New features', text: 'Add what\'s missing without starting over.' },
          { title: 'Connecting tools', text: 'Move information between your website, accounting, email and other software, where they allow it.' },
          { title: 'Monthly care', text: 'Updates, backups and small changes on a regular schedule.' }
        ]
      }
    ],
    steps: {
      heading: 'How a project runs',
      intro: 'You see progress early, so there are no surprises at the end.',
      items: [
        { title: 'Talk', text: 'Tell us the problem and show us how you handle it today.' },
        { title: 'Agree on the plan', text: 'We write down what will be built, what it costs and when you\'ll have it, before any work starts.' },
        { title: 'Try it early', text: 'You use a small working version and tell us what to change.' },
        { title: 'Launch and look after it', text: 'We put it live, show your team how it works and stay available for fixes.' }
      ]
    },
    questions: {
      heading: 'Common questions',
      intro: 'If yours isn\'t here, just ask.',
      items: [
        { title: 'How much does it cost?', text: 'It depends on the size of the work. Tell us what you need and we\'ll give you a price before anything starts.' },
        { title: 'Do we have to replace our current system?', text: 'Usually not. We look at what you have first, and keep what works.' },
        { title: 'We\'re not technical. Is that a problem?', text: 'No. Describe the problem in your own words and we\'ll explain the options in plain language.' },
        { title: 'What do you build with?', text: 'Mostly React, Next.js and TypeScript, with Node.js or Python behind them. For existing software, we check what it uses before we promise anything.' }
      ]
    },
    contact: {
      heading: 'Not sure which one you need?',
      text: 'Tell us what\'s taking too long. Call or email, in English, Mandarin or a mix of both.'
    }
  },
  work: {
    meta: {
      title: 'Case Studies: Websites and Business Systems | Agape Consulting',
      description: 'Websites and business systems by Agape Consulting in Vancouver, including a property management demo and client sites in English and Chinese.'
    },
    heading: 'Case studies',
    lead: 'Two client websites and a system of our own. Open one to see who it is for and what we built.',
    contact: {
      heading: 'Could yours be next?',
      text: 'Call, or send us one line about it. English, Mandarin or a mix of both is fine.'
    }
  },
  caseContact: {
    heading: 'Have something similar in mind?',
    text: 'Call, or send us one line about it. English, Mandarin or a mix of both is fine.'
  },
  cases: [
    {
      slug: 'staypro',
      name: 'StayPro',
      meta: {
        title: 'StayPro Property Management Demo | Agape Consulting',
        description: 'StayPro is our demo system for companies that manage guest stays: properties, guest issues, invoices, owner statements and sales.'
      },
      summary: 'Our own demo for companies that manage guest stays: properties, guest issues, invoices and sales in one place. Shown with sample data.',
      card: {
        image: 'stayproStatement',
        alt: 'StayPro monthly owner statement showing income, expenses and the net income for the owner'
      },
      lead: "Our own demo system for companies that look after guest stays in other people's properties.",
      facts: [
        {
          label: 'Type',
          value: 'Demo product, not client work'
        },
        {
          label: 'For',
          value: 'Property and short-stay managers'
        },
        {
          label: 'Work',
          value: 'Business system with AI replies'
        },
        {
          label: 'Data shown',
          value: 'Sample data'
        }
      ],
      main: {
        image: 'stayproDashboard',
        alt: 'StayPro dashboard with counts of properties, conversations, auto-replies and open escalations, a list of recent guest issues with their status, and quick links'
      },
      blocks: [
        {
          heading: 'Why we made it',
          intro: 'To show how the everyday work of managing stays can sit in one system.',
          items: [
            {
              title: 'Work is scattered',
              text: 'Guest messages, repairs, invoices and owner reports often live in different places.'
            },
            {
              title: 'Issues need an owner',
              text: 'A broken fob or slow WiFi should have a status everyone can see.'
            }
          ]
        },
        {
          heading: 'What it does',
          intro: 'These are working screens you can ask us to walk you through.',
          items: [
            {
              title: 'Guest issues',
              text: 'Each problem is listed as open, in progress or resolved.'
            },
            {
              title: 'Guest messages',
              text: 'An inbox for conversations, and a test screen for AI replies.'
            },
            {
              title: 'Money',
              text: 'Reservations that still need to be billed, and monthly statements for owners.'
            },
            {
              title: 'Sales',
              text: 'New owners and partners tracked from first contact to signed client.'
            }
          ]
        }
      ],
      second: {
        image: 'stayproInbox',
        alt: 'StayPro inbox with a guest conversation open: the guest asks in Chinese where to park, and StayPro AI replies in Chinese with the parking spot and where to find the access card',
        heading: 'Guest messages and AI replies',
        text: "Guest messages arrive in one inbox. StayPro AI answers common questions, like where to park, in the language the guest wrote in. When it isn't sure, it passes the conversation to the team."
      }
    },
    {
      slug: 'ctoc',
      name: 'CTOC Enterprises',
      meta: {
        title: 'CTOC Enterprises Website Case Study | Agape Consulting',
        description: 'How we built a one-page website for a Vancouver company offering data centres and secure logistics.'
      },
      summary: 'One page that explains two very different services: data centres and secure transport for valuables.',
      card: {
        image: 'ctoc',
        alt: 'CTOC Enterprises home page with the headline Smart Logistics, A More Connected World'
      },
      lead: 'One page for a Vancouver company with two very different services.',
      facts: [
        {
          label: 'Client',
          value: 'Logistics and technology company'
        },
        {
          label: 'Location',
          value: 'Vancouver, BC'
        },
        {
          label: 'Work',
          value: 'Website'
        },
        {
          label: 'Live site',
          value: 'ctocenterprises.com',
          href: 'https://ctocenterprises.com/'
        }
      ],
      main: {
        image: 'ctoc',
        alt: 'CTOC Enterprises home page with the headline Smart Logistics, A More Connected World'
      },
      blocks: [
        {
          heading: "Who it's for",
          intro: 'Two groups of clients who may have little in common.',
          items: [
            {
              title: 'Technology buyers',
              text: 'Companies looking for data centre space for cloud, AI and other heavy computing.'
            },
            {
              title: 'Owners of valuables',
              text: 'Collectors, galleries and brands moving art, jewellery and watches.'
            }
          ]
        },
        {
          heading: 'What we built',
          intro: 'A single page that shows both services early, then gives each its own space.',
          items: [
            {
              title: 'Both services up front',
              text: 'The first screen names data centres and logistics side by side.'
            },
            {
              title: 'Clear sections',
              text: 'Capabilities, client value and global reach follow in order, with a menu that jumps to each.'
            },
            {
              title: 'One way to get in touch',
              text: 'A short contact form with name, email and message.'
            }
          ]
        }
      ]
    },
    {
      slug: 'bb-world-care',
      name: 'BB World Care',
      meta: {
        title: 'BB World Care Website Case Study | Agape Consulting',
        description: 'How we built a website in English and Chinese for a postpartum care company in Vancouver and Richmond.'
      },
      summary: 'A postpartum care company whose families often plan from overseas. The site runs in English and Chinese, with care packages and guides to costs, hospitals and documents.',
      card: {
        image: 'bbDesktop',
        alt: 'BB World Care home page in English, with a mother holding her newborn'
      },
      lead: 'A website in English and Chinese for a postpartum care company in Vancouver and Richmond.',
      facts: [
        {
          label: 'Client',
          value: 'Postpartum care company'
        },
        {
          label: 'Location',
          value: 'Vancouver and Richmond, BC'
        },
        {
          label: 'Work',
          value: 'Website'
        },
        {
          label: 'Languages',
          value: 'English and Chinese'
        }
      ],
      main: {
        image: 'bbDesktop',
        alt: 'BB World Care home page in English, with a mother holding her newborn'
      },
      blocks: [
        {
          heading: "Who it's for",
          intro: "Families choosing care for a mother and newborn, often while they're still overseas.",
          items: [
            {
              title: 'Two languages',
              text: 'Parents, grandparents and local partners may each prefer a different one.'
            },
            {
              title: 'A lot of questions',
              text: "Cost, hospitals, documents, meals and where they'll stay, all before they make contact."
            }
          ]
        },
        {
          heading: 'What we built',
          intro: 'A site that answers those questions in order, then makes it easy to talk to someone.',
          items: [
            {
              title: 'Four care packages',
              text: "Each one is set out separately, so families can compare what's included."
            },
            {
              title: 'A planning guide',
              text: 'Costs, the steps around the birth, documents and common questions.'
            },
            {
              title: 'Pages for the details',
              text: 'The centre, meals, family stories and a blog each have their own place.'
            },
            {
              title: 'Direct contact',
              text: 'WeChat, phone and a free consultation, instead of one general form.'
            }
          ]
        }
      ],
      phone: {
        image: 'bbPhone',
        alt: 'BB World Care home page in Chinese on a phone',
        heading: 'One tap to get in touch',
        text: "On a phone, the WeChat, call and consultation buttons stay at the bottom of the screen, so a family can get in touch from any page they're reading."
      }
    }
  ]
}
