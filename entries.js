/* The polls, shared by every page that draws them. Lifted out of index.html
   so the About page can build the fleet from the same list rather than
   carrying a second copy that would drift. Loaded before the page scripts. */
const ENTRIES = [
  {
    id: 'voting-intention-mid-dec-2026',
    cat: 'votingintention', catLabel: 'Voting Intention', date: 'Dec 2026',
    question: 'If there were an election tomorrow?',
    groups: [
      {label:'Labour', pct:27, color:'#DC241F'},
      {label:'Conservative', pct:21, color:'#0087DC'},
      {label:'Reform UK', pct:21, color:'#12B6CF'},
      {label:'Liberal Democrat', pct:12, color:'#FAA61A'},
      {label:'Green', pct:10, color:'#6AB023'},
      {label:'Other parties', pct:9, color:'#A9A69E'},
    ],
    analysis: "Labour has 24 seats, the Conservatives and Reform 18 each, the Lib Dems 10, the Greens 9, and 8 passengers have gone to parties too small to list one by one here. Labour's lead over the Conservatives widened from four points to six this week: Labour and Reform each gained a point while the Conservatives and Lib Dems each lost one. The more interesting row is behind the leader. The Conservatives and Reform are level on 21%, so the order of second and third is a tie, not a result, and a move of a point either way in a single weekly poll sits inside the margin of error. The published figures add to exactly 100 and no don't-know is given, so these 87 are decided voters.",
    source: 'YouGov for The Times and Sky News, 13\u201314 December 2026 (n=2,262 GB adults). SNP 3%, Restore Britain 3%, Plaid Cymru 1% and Others 2% are combined here as \u2018Other parties\u2019. No don\u2019t-know figure is published.',
    url: 'https://yougov.com/en-gb/articles/56161-voting-intention-13-14-december-2026-lab-27-ref-21-con-21-ld-12-grn-10'
  },
  {
    id: 'london-mayor-first-preferences-dec-2026',
    cat: 'politics', catLabel: 'Politics', date: 'Dec 2026',
    question: 'Who would you give your first preference to for Mayor of London in 2028?',
    groups: [
      {label:'Khan (Labour)', pct:35, color:'#DC241F'},
      {label:'Cleverly (Conservative)', pct:24, color:'#0087DC'},
      {label:'Cunningham (Reform UK)', pct:19, color:'#12B6CF'},
      {label:'Green', pct:11, color:'#6AB023'},
      {label:'Liberal Democrat', pct:7, color:'#FAA61A'},
      {label:'Other / independent', pct:4, color:'#A9A69E'},
    ],
    analysis: "Sadiq Khan is in front and that is the least interesting thing on this bus. He has 30 passengers out of 87, and a first-preference winner needs 44. Being the most popular candidate in London leaves him fourteen people short of a majority, which is the entire reason the 2028 election goes to a second round. Look behind him and you can see why he is still favourite anyway. Cleverly has 21 seats and Cunningham has 17, so the two candidates of the right are carrying 38 passengers between them, eight more than Khan, and split almost in half. Labour is down nine points on the 2024 mayoral election, which is about eight passengers who sat with Khan last time and have got off. He is winning a race he is also losing support in, because the people who might beat him have not agreed on which of them it should be.",
    source: 'City AM / Freshwater Strategy, published 15 December 2026: first preferences for the 2028 London mayoral election. City AM prints Labour 35%, Conservative 24%, Reform UK 19%, Green 11% and Liberal Democrat 7%; the remaining 4% is shown here as other and independent candidates. The write-up gives no sample size, fieldwork dates or don\u2019t-know figure.',
    url: 'https://www.cityam.com/majority-of-london-voters-say-khan-shouldnt-seek-a-fourth-term-in-city-hall/'
  },
  {
    id: 'voting-intention-late-nov-2026',
    cat: 'votingintention', catLabel: 'Voting Intention', date: 'Nov 2026',
    question: 'If there were an election tomorrow?',
    groups: [
      {label:'Labour', pct:25, color:'#DC241F'},
      {label:'Conservative', pct:22, color:'#0087DC'},
      {label:'Reform UK', pct:22, color:'#12B6CF'},
      {label:'Liberal Democrat', pct:12, color:'#FAA61A'},
      {label:'Green', pct:10, color:'#6AB023'},
      {label:'Other parties', pct:9, color:'#A9A69E'},
    ],
    analysis: "Three weeks ago YouGov called Labour's lead the biggest since its tracker restarted. It was six points, then four, and now three. Labour is down two to 22 seats while Reform gains one and draws level with the Conservatives, 19 seats each. Nobody has overtaken anyone, which is the point: the front of this bus is now a dead heat between second and third, with the leader drifting back towards them. Restore Britain reaches 4%, its highest here. The published figures add to exactly 100 and no don't-know is given, so these 87 are decided voters.",
    source: 'YouGov for The Times and Sky News, 22\u201323 November 2026 (n=2,246 GB adults). Restore Britain 4%, SNP 2%, Plaid Cymru 1% and Others 2% are combined here as \u2018Other parties\u2019.',
    url: 'https://yougov.com/en-gb/articles/56028-voting-intention-22-23-november-2026-lab-25-con-22-ref-22-ld-12-grn-10'
  },
  {
    id: 'brexit-success-failure-2026',
    cat: 'politics', catLabel: 'Politics', date: 'Nov 2026',
    question: 'Which comes closest to your view on Brexit?',
    tags: 'brexit eu europe referendum leave remain rejoin',
    groups: [
      {label:'A failure, and always was going to be', pct:42, color:'#C93B32'},
      {label:'A failure, but could have been a success', pct:22, color:'#E28A2B'},
      {label:'A success, and always was going to be', pct:9, color:'#4C9A3F'},
      {label:'A success, but could have been a failure', pct:8, color:'#2AA198'},
      {label:'Something else', pct:4, color:'#6B4FA0'},
      {label:"Don't know", pct:15, color:'#A9A69E'},
    ],
    analysis: "Fifty-six of the 87 call Brexit a failure, but they are not one group. Thirty-seven say it was never going to work. Nineteen say it could have worked and was handled badly. That second group is the interesting one, because it is the only part of the bus that a different Brexit might have satisfied. Fifteen passengers call it a success, split the same way. Thirteen still do not know, a decade on from the vote. Drawn from 5,377 respondents, one of the largest samples on this site, and the percentages add to exactly 100 with don't know printed as a real answer rather than left as a remainder.",
    source: 'YouGov daily question, 20 November 2026 (n=5,377 GB adults).',
    url: 'https://yougov.com/en-gb/daily-results/20261120-2072a-1'
  },
  {
    id: 'burnham-favourability-2026',
    cat: 'politics', catLabel: 'Politics', date: 'Nov 2026',
    question: 'Do you have a favourable or unfavourable opinion of Andy Burnham?',
    tags: 'burnham prime minister favourability approval leaders',
    groups: [
      {label:'Favourable', pct:49, color:'#2AA198'},
      {label:'Unfavourable', pct:41, color:'#C93B32'},
      {label:'Neither or no view', pct:10, color:'#A9A69E'},
    ],
    analysis: "Forty-two passengers favourable against 36 unfavourable is a thin margin, and it is still the best a sitting prime minister has managed since May 2020. The comparison is what carries it: every other leader YouGov tested is underwater, Badenoch on net minus 13, Davey minus 12, Polanski minus 37 and Farage minus 45, with 56% viewing Farage very unfavourably. Burnham's plus 8 is less a mandate than the only positive number on the board. The 9 remaining seats are a remainder, since YouGov published the two headline figures without a don't-know.",
    source: 'YouGov, 11\u201312 November 2026 (n=2,301 GB adults). Favourable and unfavourable are as published; the 10% is the unprinted remainder.',
    url: 'https://yougov.com/en-gb/articles/55981-political-favourability-ratings-november-2026'
  },
  {
    id: 'economic-outlook-nov-2026',
    cat: 'economy', catLabel: 'Economy', date: 'Nov 2026',
    question: 'Will the economy improve over the next 12 months? (November)',
    tags: 'economy optimism recession inflation prices outlook',
    groups: [
      {label:'Get worse', pct:67, color:'#C93B32'},
      {label:'Stay the same', pct:16, color:'#E28A2B'},
      {label:'Improve', pct:13, color:'#2AA198'},
      {label:"Don't know", pct:4, color:'#A9A69E'},
    ],
    analysis: "This is the October bus on this site, one month on, and it has got worse. Fifty-eight passengers now expect the economy to decline, up from 56, and 11 expect it to improve, down from 12. Ipsos puts its net optimism at minus 54 against minus 50 a month earlier, and its long-run average at minus 19, so this is roughly three times the usual gloom. The same survey found inflation up seven points as a named concern, now level with immigration as the biggest issue in the country at 37% each.",
    source: 'Ipsos Issues Index, 4\u201310 November 2026 (n=1,025 GB adults, telephone). The three options are as published; the 4% don\u2019t know is the unprinted remainder.',
    url: 'https://www.ipsos.com/en-uk/inflation-concern-rises-join-immigration-biggest-issue-facing-britain'
  },
  {
    id: 'voting-intention-mid-nov-2026',
    cat: 'votingintention', catLabel: 'Voting Intention', date: 'Nov 2026',
    question: 'If there were an election tomorrow?',
    groups: [
      {label:'Labour', pct:27, color:'#DC241F'},
      {label:'Conservative', pct:23, color:'#0087DC'},
      {label:'Reform UK', pct:21, color:'#12B6CF'},
      {label:'Liberal Democrat', pct:11, color:'#FAA61A'},
      {label:'Green', pct:9, color:'#6AB023'},
      {label:'Other parties', pct:9, color:'#A9A69E'},
    ],
    analysis: "A week earlier YouGov called this Labour's biggest lead since its tracker restarted. It has already halved. Labour has not moved, still 27% and 23 seats, but the Conservatives are up two and Reform up one, cutting six points to four. Labour's lead tracks other parties' bad weeks more closely than its own good ones. The Greens are down a point to 9% and 8 seats after a run in the low teens, and the Lib Dems slip to 11%.",
    source: 'YouGov for The Times and Sky News, 15\u201316 November 2026 (n=2,252 GB adults). YouGov\u2019s methodology line misprints the fieldwork as February; the headline and results file both say November. SNP 3%, Restore Britain 3%, Plaid Cymru 1% and Others 2% are combined here as \u2018Other parties\u2019. No don\u2019t-know figure is published.',
    url: 'https://yougov.com/en-gb/articles/55985-voting-intention-15-16-november-2026-lab-27-con-23-ref-21-ld-11-grn-9'
  },
  {
    id: 'class-identity-2026',
    cat: 'society', catLabel: 'Society', date: 'Oct 2026',
    question: 'Is social class important to how you think about your own identity?',
    tags: 'class social class identity working class middle class generations mobility',
    groups: [
      {label:'Very or fairly important', pct:36, share:783, color:'#2AA198'},
      {label:'Not that or not at all important', pct:58, share:1272, color:'#C93B32'},
      {label:"Don't know / prefer not to say", pct:6, share:136, color:'#A9A69E'},
    ],
    breakdowns: [
      {
        label: 'Everyone',
        base: 'Everyone: all 2,190 respondents, aged 16\u201375 in Great Britain.',
        groups: [
          {label:'Very or fairly important', pct:36, share:783, color:'#2AA198'},
          {label:'Not that or not at all important', pct:58, share:1272, color:'#C93B32'},
          {label:"Don't know / prefer not to say", pct:6, share:136, color:'#A9A69E'},
        ]
      },
      {
        label: '16\u201334',
        base: 'Aged 16\u201334: 693 respondents. Class matters to 48% of them.',
        groups: [
          {label:'Very or fairly important', pct:48, share:341, color:'#2AA198'},
          {label:'Not that or not at all important', pct:45, share:323, color:'#C93B32'},
          {label:"Don't know / prefer not to say", pct:7, share:48, color:'#A9A69E'},
        ]
      },
      {
        label: '35\u201354',
        base: 'Aged 35\u201354: 778 respondents. Class matters to 31% of them.',
        groups: [
          {label:'Very or fairly important', pct:31, share:241, color:'#2AA198'},
          {label:'Not that or not at all important', pct:62, share:476, color:'#C93B32'},
          {label:"Don't know / prefer not to say", pct:7, share:52, color:'#A9A69E'},
        ]
      },
      {
        label: '55\u201375',
        base: 'Aged 55\u201375: 719 respondents. Class matters to 28% of them.',
        groups: [
          {label:'Very or fairly important', pct:28, share:201, color:'#2AA198'},
          {label:'Not that or not at all important', pct:67, share:473, color:'#C93B32'},
          {label:"Don't know / prefer not to say", pct:5, share:35, color:'#A9A69E'},
        ]
      },
      {
        label: 'Working class',
        base: 'The 988 respondents who call themselves working class.',
        groups: [
          {label:'Very or fairly important', pct:35, share:377, color:'#2AA198'},
          {label:'Not that or not at all important', pct:61, share:664, color:'#C93B32'},
          {label:"Don't know / prefer not to say", pct:4, share:48, color:'#A9A69E'},
        ]
      },
      {
        label: 'Middle/upper class',
        base: 'The 909 respondents who call themselves middle or upper class.',
        groups: [
          {label:'Very or fairly important', pct:42, share:329, color:'#2AA198'},
          {label:'Not that or not at all important', pct:55, share:437, color:'#C93B32'},
          {label:"Don't know / prefer not to say", pct:3, share:21, color:'#A9A69E'},
        ]
      },
    ],
    analysis: "Fifty-one of the 87 say class is not that or not at all important to who they are, against 31 who say it matters. Class finishes seventh of the eight characteristics Ipsos tested, ahead only of religion (30%) and behind gender (57%), nationality (56%), regional background (51%), age (49%), sexual orientation (46%) and race or ethnicity (43%). Press the age buttons and the same 87 people re-sort: 42 of the under-35s put class somewhere in their sense of self, against 25 of the over-55s. The class buttons go the same way, 37 of those who call themselves middle or upper class against 30 of those who call themselves working class. Same survey: 61% grew up in a working-class household and 50% call themselves working class now.",
    source: 'Ipsos with Politics JOE, 9\u201314 October 2026 (n=2,190 adults aged 16\u201375 in Great Britain). NET figures as published. The 6% combines don\u2019t know (5%) and prefer not to say (2%), which Ipsos publishes as separate rows: it is rounded once from the underlying weighted counts (101 + 35 of 2,190 = 6.2%) rather than twice from the printed parts.',
    url: 'https://www.ipsos.com/en-uk/young-britons-place-significantly-higher-importance-social-class-older-generations-new-ipsos-and'
  },
  {
    id: 'self-driving-cars-gb-2026',
    cat: 'tech', catLabel: 'Technology & AI', date: 'Jun 2026',
    question: 'Would you be comfortable riding in a self-driving car?',
    tags: 'autonomous vehicles driverless robotaxi cars transport ai',
    groups: [
      {label:'Uncomfortable', pct:73, color:'#C93B32'},
      {label:'Comfortable', pct:20, color:'#2AA198'},
      {label:"Don't know", pct:7, color:'#A9A69E'},
    ],
    analysis: "Sixty-four of the 87 would not get in, 17 would, and 6 are undecided. Britain is among the most sceptical of the eight countries YouGov tested. The fieldwork was May and June 2026, before this autumn's trials made the news, so this reads as a baseline rather than a reaction to them. The companion London bus on this site finds Londoners warmer.",
    source: 'YouGov eight-country survey, 6 May \u2013 7 June 2026 (GB n=2,107). Comfortable and uncomfortable are as published; the 7% don\u2019t know is the unprinted remainder.',
    url: 'https://yougov.com/en-gb/articles/55949-how-do-people-in-eight-countries-feel-about-self-driving-cars-buses-trains-and-metros'
  },
  {
    id: 'self-driving-london-2026',
    cat: 'tech', catLabel: 'Technology & AI', date: 'Jul 2026',
    question: 'Londoners: would you be comfortable riding in a self-driving car?',
    tags: 'autonomous vehicles driverless london tube underground buses transport ai',
    groups: [
      {label:'Uncomfortable', pct:59, color:'#C93B32'},
      {label:'Comfortable', pct:29, color:'#2AA198'},
      {label:"Don't know", pct:12, color:'#A9A69E'},
    ],
    analysis: "The one bus here carrying only Londoners. Fifty-one are uncomfortable against 25 comfortable, still a clear no, but fourteen points warmer than Britain as a whole. Asked about driverless buses specifically, 67% of Londoners were uncomfortable, and only 39% thought a self-driving bus would ever be as safe as a driven one, against 41% who thought it would not. The same city puts the Underground version at 64%.",
    source: 'YouGov, 17\u201324 July 2026 (n=1,005 adults in London, a London sample rather than GB). Comfortable and uncomfortable are as published; the 12% don\u2019t know is the unprinted remainder.',
    url: 'https://yougov.com/en-gb/articles/55954-how-do-londoners-feel-about-self-driving-cars'
  },
  {
    id: 'voting-intention-nov-2026',
    cat: 'votingintention', catLabel: 'Voting Intention', date: 'Nov 2026',
    question: 'If there were an election tomorrow?',
    groups: [
      {label:'Labour', pct:27, color:'#DC241F'},
      {label:'Conservative', pct:21, color:'#0087DC'},
      {label:'Reform UK', pct:20, color:'#12B6CF'},
      {label:'Liberal Democrat', pct:12, color:'#FAA61A'},
      {label:'Green', pct:10, color:'#6AB023'},
      {label:'Other parties', pct:9, color:'#A9A69E'},
    ],
    analysis: "YouGov called this Labour's biggest lead since the tracker restarted in January 2025. Labour is up a single point, which YouGov says sits inside the margin of error, and the Conservatives are down three. Reform's 20 is its joint lowest and the Lib Dems tick up to 12. The published shares add to 99% with no don't-know figure, so these 87 are decided voters scaled to fit: Labour 24 seats, the Conservatives and Reform 18 each. A majority needs 44.",
    source: 'YouGov for The Times and Sky News, 8\u20139 November 2026 (n=2,437 GB adults). Published shares sum to 99% and no don\u2019t-know figure is given.',
    url: 'https://yougov.com/en-gb/articles/55928-voting-intention-8-9-november-2026-lab-27-con-21-ref-20-ld-12-grn-10'
  },
  {
    id: 'slavery-apology-2026',
    cat: 'society', catLabel: 'Society', date: 'Nov 2026',
    question: 'Should the UK apologise for its role in the transatlantic slave trade?',
    groups: [
      {label:'Support an apology', pct:32, color:'#2AA198'},
      {label:'Oppose an apology', pct:36, color:'#C93B32'},
      {label:'Neither support nor oppose', pct:23, color:'#E28A2B'},
      {label:"Don't know", pct:9, color:'#A9A69E'},
    ],
    analysis: "Asked in the week Andy Burnham's apology talks were in the papers, with 70% of the same sample having heard about them. This is the most evenly split bus on the site: 28 for, 31 against, and 28 who sit in the explicit middle or do not know. YouGov asked a differently worded version two days earlier and got 52% support, so the wording is doing a lot of the work.",
    source: 'Opinium/The Observer, 4\u20136 November 2026 (n=2,050 UK adults). Support, oppose and \u2018neither\u2019 are as published; the 9% don\u2019t know is the unprinted remainder.',
    url: 'https://www.opinium.com/resource-center/voting-intention-4th-november-2026/'
  },
  {
    id: 'royal-income-tax-2026',
    cat: 'politics', catLabel: 'Politics', date: 'Nov 2026',
    question: 'Should the Prince of Wales be legally required to pay income tax?',
    groups: [
      {label:'Legally required to pay', pct:56, color:'#2AA198'},
      {label:'Voluntary arrangement is fine', pct:31, color:'#E28A2B'},
      {label:"Don't know", pct:13, color:'#A9A69E'},
    ],
    analysis: "Prince William pays income tax by choice rather than by law, and 49 of the 87 would like that gap closed. Twenty-seven are content with the handshake. Set this beside the monarchy bus and the pattern holds: Britons are keener on reforming the institution's plumbing than on removing it. The same poll found 66 per cent think the Duchy of Cornwall should pay capital gains tax.",
    source: 'Opinium/The Observer, 4\u20136 November 2026 (n=2,050 UK adults). The two options are as published; the 13% don\u2019t know is the unprinted remainder.',
    url: 'https://www.opinium.com/resource-center/voting-intention-4th-november-2026/'
  },
  {
    id: 'economic-outlook-oct-2026',
    cat: 'economy', catLabel: 'Economy', date: 'Oct 2026',
    question: 'Will the country\u2019s economic condition improve over the next 12 months?',
    groups: [
      {label:'Get worse', pct:64, color:'#C93B32'},
      {label:'Stay the same', pct:18, color:'#E28A2B'},
      {label:'Improve', pct:14, color:'#2AA198'},
      {label:"Don't know", pct:4, color:'#A9A69E'},
    ],
    analysis: "Fifty-six of the 87 expect the economy to get worse and 12 expect it to improve, a net optimism score of minus 50. The same survey found 70% expect Labour to put their personal taxes up within the year. Only 3 seats are undecided.",
    source: 'Ipsos, 14\u201322 October 2026 (n=1,007 British adults). The three options are as published; the 4% don\u2019t know is the unprinted remainder.',
    url: 'https://www.ipsos.com/en-uk/seven-ten-70-britons-expect-labour-increase-personal-taxes-amid-deep-economic-pessimism'
  },
  {
    id: 'us-midterms-party',
    cat: 'politics', catLabel: 'Politics', date: 'Nov 2026',
    question: 'If you could vote in the US midterm elections, which party would you back?',
    groups: [
      {label:'Democratic Party', pct:42, color:'#2E5FB7'},
      {label:'Republican Party', pct:10, color:'#C93B32'},
      {label:'Neither', pct:17, color:'#E28A2B'},
      {label:'Not sure', pct:31, color:'#A9A69E'},
    ],
    analysis: "Given an American ballot, the bus breaks four to one: 36 would back the Democrats against 9 for the Republicans. The larger group is the 42 who decline the choice, 27 not sure and 15 who would back neither, very nearly half the bus.",
    source: 'YouGov, 1\u20132 November 2026 (n=2,355)',
    url: 'https://yougov.com/en-gb/articles/55889-what-do-britons-make-of-the-us-midterm-elections'
  },
  {
    id: 'midterms-impact-uk',
    cat: 'politics', catLabel: 'Politics', date: 'Nov 2026',
    question: 'How much impact will the US midterm results have on the UK?',
    groups: [
      {label:'At least a fair amount', pct:41, color:'#C93B32'},
      {label:'Little or none', pct:36, color:'#2AA198'},
      {label:"Don't know", pct:23, color:'#A9A69E'},
    ],
    analysis: "Set this beside the bus asking which US party Britons would vote for: people will pick a side, and are less sure it changes anything here. Thirty-six expect the midterms to land on Britain in some real way, 31 think barely or not at all, and 20 do not know.",
    source: 'YouGov daily question, 3 November 2026 (n=4,869; \u2018a lot\u2019/\u2018a fair amount\u2019 and \u2018not very much\u2019/\u2018none at all\u2019 combined as YouGov published them)',
    url: 'https://yougov.com/en-gb/daily-results/20261103-00903-1'
  },
  {
    id: 'white-poppy-acceptability',
    cat: 'society', catLabel: 'Society', date: 'Nov 2026',
    question: 'Is wearing a white poppy during remembrance season acceptable?',
    groups: [
      {label:'Completely acceptable', pct:44, color:'#4C9A3F'},
      {label:'Somewhat acceptable', pct:20, color:'#2AA198'},
      {label:'Unacceptable', pct:15, color:'#C93B32'},
      {label:"Don't know", pct:22, color:'#A9A69E'},
    ],
    analysis: "Thirteen passengers think wearing a white poppy is unacceptable, against 55 who are fine with it. The seats worth looking at are the 19 marked don't know: on a symbol that reappears every November, more than one in five of the bus has not landed on a view. Drawn from 8,024 respondents, one of the largest samples on this site.",
    source: 'YouGov daily question, 4 November 2026 (n=8,024; published figures sum to 101 from rounding)',
    url: 'https://yougov.com/en-gb/daily-results/20261104-57214-5'
  },
  {
    id: 'graduate-employment',
    cat: 'economy', catLabel: 'Economy', date: '2024',
    question: 'What jobs do UK graduates actually end up in?',
    tags: 'jobs university students graduates careers work',
    groups: [
      {label:'In a graduate-level job', pct:68, color:'#2E5FB7'},
      {label:'Employed, non-graduate-level job', pct:20, color:'#E28A2B'},
      {label:'Unemployed or economically inactive', pct:12, color:'#8C8A80'},
    ],
    analysis: "Against this week's talk of collapsing graduate vacancies, the government's own figures are steadier: 59 of 87 working-age graduates are in a graduate-level job, a share that inched up on the year before. Seventeen took a degree and ended up somewhere that never needed one, and 11 are not working at all. This bus is every working-age graduate in England, not just this year's leavers, so recent graduates are a handful of these passengers rather than the whole load.",
    source: 'Department for Education: Graduate Labour Market Statistics, 2024',
    url: 'https://explore-education-statistics.service.gov.uk/find-statistics/graduate-labour-markets/2024'
  },
  {
    id: 'digital-id-cards-2026',
    cat: 'tech', catLabel: 'Technology & AI', date: 'Jan 2026',
    question: 'Do you support or oppose introducing a national identity card scheme?',
    tags: 'privacy identity cards id cards surveillance',
    groups: [
      {label:'Oppose', pct:40, color:'#C93B32'},
      {label:'Support', pct:32, color:'#2E5FB7'},
      {label:'Undecided', pct:28, color:'#A9A69E'},
    ],
    analysis: "Thirty-five of the 87 oppose a national ID card scheme, 28 support it, and 24 have not decided. That is a sharp reversal from July 2025, when support led opposition 57% to 19%. The fall came months before Andy Burnham's government scrapped the digital ID scheme in July 2026.",
    source: 'Ipsos, 16-19 Jan 2026 (n=1,150, GB 16+)',
    url: 'https://www.ipsos.com/en-uk/opposition-id-cards-doubles-july-ipsos-poll-finds'
  },
  {
    id: 'ai-safety',
    cat: 'tech', catLabel: 'Technology & AI', date: 'Jan 2026',
    question: 'Should AI developers have to prove their systems are safe before release?',
    tags: 'artificial intelligence regulation technology',
    groups: [
      {label:'Yes — prove it first', pct:87, color:'#2E5FB7'},
      {label:'No / unsure', pct:13, color:'#A9A69E'},
    ],
    analysis: "Almost the whole bus is seated on one side. In the same polling, only around one person in ten says they would trust tech executives to regulate themselves. The trust section of the bus is close to empty.",
    source: 'YouGov / TIME, Jan 2026',
    url: 'https://time.com/7213096/uk-public-ai-law-poll/'
  },

  {
    id: 'ai-jobs-automation',
    cat: 'tech', catLabel: 'Technology & AI', date: 'May 2023',
    question: 'Will AI and automation destroy more jobs than they create?',
    tags: 'artificial intelligence jobs work technology workers',
    groups: [
      {label:'More jobs will be lost', pct:64, color:'#C93B32'},
      {label:'More jobs will be created', pct:7, color:'#4C9A3F'},
      {label:'About the same / unsure', pct:29, color:'#A9A69E'},
    ],
    analysis: "Fifty-six of the 87 think artificial intelligence will destroy more jobs than it creates, outnumbering everyone else on board put together. Six think the opposite. The verdict holds among people currently in work, where 62% expect the same net loss. The remaining 25 are unsure or think it roughly balances out.",
    source: 'YouGov, 19 May 2023',
    url: 'https://yougov.com/en-gb/articles/45730-britons-think-ai-will-cost-jobs-not-their-own'
  },
  {
    id: 'facial-recognition-vans',
    cat: 'tech', catLabel: 'Technology & AI', date: 'Feb 2026',
    question: 'Should the government fund live facial recognition vans for policing?',
    tags: 'police policing surveillance privacy crime',
    groups: [
      {label:'Support', pct:64, color:'#2E5FB7'},
      {label:'Oppose', pct:17, color:'#C93B32'},
      {label:'Undecided', pct:19, color:'#A9A69E'},
    ],
    analysis: "Fifty-six passengers back government funding for forty new live facial recognition vans, close to two-thirds of the bus, at a time when police forces are already widening deployment against sustained opposition from civil liberties campaigners. Fifteen are opposed. The other sixteen have not made up their minds.",
    source: 'Ipsos / Daily Mail, 5 Feb 2026 (n=970, England & Wales, 18-75)',
    url: 'https://www.ipsos.com/en-uk/public-back-use-facial-recognition-safer-streets-are-sceptical-about-ai-chatbots-ipsos-poll-finds'
  },
  {
    id: 'ai-tax',
    cat: 'economy', catLabel: 'Economy', date: 'May 2026',
    question: 'Should work carried out by AI be taxed differently to human labour?',
    tags: 'artificial intelligence jobs work tax technology',
    groups: [
      {label:'Support an AI tax', pct:47, color:'#4C9A3F'},
      {label:'Undecided', pct:33, color:'#A9A69E'},
      {label:'Oppose', pct:20, color:'#C93B32'},
    ],
    analysis: "Nearly half the bus backs a levy on AI work, which is a lot of support for a policy that barely exists as a mainstream proposal. Twenty-nine passengers are still undecided.",
    source: 'YouGov, May 2026',
    url: 'https://yougov.com/en-gb/articles/54709-how-do-britons-think-ai-will-impact-the-uk'
  },

  {
    id: 'wealth-tax-oneoff',
    cat: 'economy', catLabel: 'Economy', date: 'Jan 2023',
    question: 'Should the UK introduce a one-off 1% wealth tax on wealth over £500,000?',
    tags: 'rich millionaires billionaires inequality tax fairness',
    groups: [
      {label:'Support', pct:53, color:'#4C9A3F'},
      {label:'Oppose', pct:25, color:'#C93B32'},
      {label:'Undecided / don\'t know', pct:22, color:'#A9A69E'},
    ],
    analysis: "Forty-six of 87 would back a one-off 1% tax on wealth over £500,000, paid in instalments over five years rather than as a single bill. Twenty-two are opposed and nineteen undecided. Support is sensitive to scale: the same YouGov polling found well over 70% backing for a permanent tax pitched only at multi-millionaires. A £500,000 threshold is clearable by plenty of homeowners with a paid-off house.",
    source: "YouGov, 23 Jan 2023",
    url: 'https://yougov.com/en-gb/articles/45044-three-quarters-britons-support-wealth-taxes-millio'
  },
  {
    id: 'assisted-dying',
    cat: 'health', catLabel: 'Health & Ethics', date: 'Jan 2026',
    question: 'Should assisted dying be legal in the UK, in principle?',
    tags: 'dying euthanasia terminal illness right to die end of life',
    groups: [
      {label:'Support in principle', pct:76, color:'#2AA198'},
      {label:'Oppose', pct:14, color:'#C93B32'},
      {label:'Unsure', pct:10, color:'#A9A69E'},
    ],
    analysis: "The split has barely moved across years of polling and several rounds of parliamentary debate, which points to settled sentiment rather than a reaction to any one news cycle.",
    source: 'YouGov, Jan 2026',
    url: 'https://theweekinpolls.substack.com/p/assisted-dying-what-the-polls-say'
  },
  {
    id: 'business-ai-risk',
    cat: 'economy', catLabel: 'Economy', date: '2026',
    question: 'Do business leaders see AI regulation itself as a business risk?',
    tags: 'artificial intelligence regulation business',
    groups: [
      {label:'Cite future regulation as a key risk', pct:50, color:'#D9B417'},
      {label:'Did not cite it', pct:50, color:'#A9A69E'},
    ],
    analysis: "This bus splits down the middle. Job losses rank near the bottom of what decision-makers flag as a risk. Their main concern is uncertainty about which rules they will have to comply with next.",
    source: 'YouGov, UK business leaders survey 2026',
    url: 'https://yougov.com/en-gb/articles/47618-risks-and-opportunities-around-ai'
  },
  {
    id: 'assisted-dying-moreincommon',
    cat: 'health', catLabel: 'Health & Ethics', date: '2026',
    question: 'Should assisted dying be legal in the UK, in principle?',
    tags: 'dying euthanasia terminal illness right to die end of life',
    groups: [
      {label:'Support in principle', pct:65, color:'#2AA198'},
      {label:'Oppose', pct:13, color:'#C93B32'},
      {label:'Undecided', pct:22, color:'#A9A69E'},
    ],
    analysis: "A separate, much larger poll of over 17,000 people lands on the same side as the YouGov figure above, with a bigger undecided section. Nineteen of the 87 here have not settled. Two pollsters, two sample sizes, the same basic shape of opinion.",
    source: 'More in Common: Assisted Dying – Public Opinion Tracker',
    url: 'https://www.moreincommon.org.uk/'
  },
  {
    id: 'unpaid-care',
    cat: 'health', catLabel: 'Health & Ethics', date: '2023',
    question: 'How many people provide unpaid care for a family member or friend?',
    tags: 'carers social care family caring elderly disabled',
    groups: [
      {label:'Provide 50+ hrs of care a week', pct:3, color:'#C93B32'},
      {label:'Provide unpaid care, fewer hours', pct:6, color:'#E28A2B'},
      {label:'Provide no unpaid care', pct:91, color:'#A9A69E'},
    ],
    analysis: "About one in eleven on this bus is doing a second unwaged job: roughly 5 million people across England and Wales provide unpaid care for a family member or friend. A third of that group do it for 50 hours a week or more.",
    source: 'ONS: Unpaid care, England and Wales (Census 2021)',
    url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/healthandsocialcare/healthcaresystem/bulletins/unpaidcareenglandandwales/census2021'
  },
  {
    id: 'party-membership',
    cat: 'society', catLabel: 'Society', date: '2025',
    question: 'How many UK adults are members of a political party?',
    tags: 'political parties democracy membership',
    groups: [
      {label:'Member of a political party', pct:2, color:'#2E5FB7'},
      {label:'Not a member of any party', pct:98, color:'#A9A69E'},
    ],
    analysis: "One or two people on the whole bus: that is the entire membership of party politics in this country, and it barely moves regardless of who leads which party. Nearly everyone else's political opinions, including everything measured on this site, are formed outside party membership.",
    source: 'House of Commons Library: Political party membership statistics',
    url: 'https://commonslibrary.parliament.uk/research-briefings/sn05125/'
  },
  {
    id: 'fraud-victims',
    cat: 'society', catLabel: 'Society', date: '2020',
    question: 'How many adults are victims of fraud each year?',
    tags: 'crime scams victims police',
    groups: [
      {label:'Victim of fraud in the past year', pct:7, color:'#C93B32'},
      {label:'Not a victim in the past year', pct:93, color:'#A9A69E'},
    ],
    analysis: "Six people on this bus, about one in fifteen passengers, were defrauded in the last twelve months. It is one of the few crime categories still climbing while most others fall, and it spreads fairly evenly across age, income and postcode.",
    source: 'GOV.UK: Economic Crime Survey 2020',
    url: 'https://www.gov.uk/government/publications/economic-crime-survey-2020'
  },
  {
    id: 'occupation-breakdown',
    cat: 'society', catLabel: 'Society', date: '2021',
    question: 'What kind of work does Britain actually do?',
    tags: 'jobs work employment careers workers',
    groups: [
      {label:'Professional occupations', pct:26, color:'#2E5FB7'},
      {label:'Associate professional & technical', pct:15, color:'#2AA198'},
      {label:'Administrative & secretarial', pct:11, color:'#6AB023'},
      {label:'Managers, directors & senior officials', pct:10, color:'#8E7CC3'},
      {label:'Skilled trades', pct:9, color:'#D9B417'},
      {label:'Elementary occupations', pct:9, color:'#8C8A80'},
      {label:'Caring, leisure & other service', pct:8, color:'#E28A2B'},
      {label:'Sales & customer service', pct:7, color:'#C93B32'},
      {label:'Process, plant & machine operatives', pct:5, color:'#A6447A'},
    ],
    analysis: "No single occupation comes close to owning this bus. Professional occupations, including teachers, engineers, senior nurses and accountants, take the largest block at 23 of 87, which still leaves three in four passengers doing something else. Associate professional and admin roles together, 13 plus 9, cover almost as much ground as the professional block alone. The smallest group is process, plant and machine operatives, at 4 passengers.",
    source: 'GOV.UK Ethnicity facts and figures: Employment by occupation (Annual Population Survey)',
    url: 'https://www.ethnicity-facts-figures.service.gov.uk/work-pay-and-benefits/employment/employment-by-occupation/latest'
  },
  {
    id: 'farage-sleaze',
    cat: 'society', catLabel: 'Society', date: '2026',
    question: "Do Britons see Nigel Farage as 'sleazy'?",
    tags: 'trust corruption scandal standards honesty',
    groups: [
      {label:'Yes, very sleazy', pct:56, color:'#C93B32'},
      {label:'Yes, somewhat sleazy', pct:17, color:'#E28A2B'},
      {label:'No / unsure', pct:27, color:'#A9A69E'},
    ],
    analysis: "Almost three in four on the bus call Farage sleazy, and most of those say very. Even 40% of Reform UK's own voters agree with the description. Perceptions of Reform as a party have moved the same way, its sleazy rating up 18 points in two years, and the public now rates the party as dodgier than Labour.",
    source: 'YouGov',
    url: 'https://yougov.com/en-gb/topics/politics'
  },
  {
    id: 'government-sleaze',
    cat: 'society', catLabel: 'Society', date: '2026',
    question: 'Do people think British governments are generally sleazy?',
    tags: 'trust corruption scandal standards honesty',
    groups: [
      {label:'Say governments are generally sleazy', pct:77, color:'#C93B32'},
      {label:'Disagree or unsure', pct:23, color:'#A9A69E'},
    ],
    analysis: "More than three-quarters of the bus have written off the institution of government itself as sleazy, whoever is driving. Individual leaders fare a little better than the office they hold: Keir Starmer is seen as sleazy by 51%, Zack Polanski by 42%, and Kemi Badenoch and Andy Burnham both sit around 34 to 36%. All of them poll cleaner than government as a general idea.",
    source: 'YouGov',
    url: 'https://yougov.com/en-gb/topics/politics'
  },
  {
    id: 'labour-2024-voting-intention',
    cat: 'society', catLabel: 'Society', date: '2026',
    question: 'Where would 2024 Labour voters vote now?',
    tags: 'voting intention election polling',
    groups: [
      {label:'Labour', pct:59, color:'#DC241F'},
      {label:'Reform UK', pct:10, color:'#12B6CF'},
      {label:"Don't know", pct:10, color:'#A9A69E'},
      {label:'Green', pct:7, color:'#6AB023'},
      {label:'Conservative', pct:6, color:'#0087DC'},
      {label:'Liberal Democrat', pct:5, color:'#FAA61A'},
      {label:'Other / Independent', pct:1, color:'#8E7CC3'},
    ],
    analysis: "Put everyone who voted Labour in 2024 back on the bus and ask again, and most are still with the party. Reform UK and the don't-know bench are now level for second place, each drawing about one in ten former Labour voters, while the Greens alone pick up nearly as many defectors as the Conservatives and Liberal Democrats combined. The published figures total 98%, so each share is scaled up slightly to fill all 87 seats.",
    source: 'More in Common, 2024 Labour voters — current voting intention',
    url: 'https://www.moreincommon.org.uk/'
  },
  {
    id: 'us-ally',
    cat: 'society', catLabel: 'Society', date: '2026',
    question: 'Do Britons still see the United States as an ally?',
    tags: 'america trump nato foreign policy special relationship',
    groups: [
      {label:'An ally', pct:38, color:'#2E5FB7'},
      {label:'An enemy', pct:17, color:'#C93B32'},
      {label:'Neither / unsure', pct:45, color:'#A9A69E'},
    ],
    analysis: "For the first time in More in Common's tracking, fewer than four in ten passengers would call America an ally, the lowest figure the pollster has recorded. The largest single group is the 39 people who no longer know what the relationship is. Fifteen passengers go as far as calling it an enemy.",
    source: 'More in Common',
    url: 'https://www.moreincommon.org.uk/'
  },
  {
    id: 'english-identity',
    cat: 'society', catLabel: 'Society', date: '2026',
    question: 'Are expressions of English identity celebrated enough?',
    tags: 'national identity england patriotism flag culture',
    groups: [
      {label:'Not celebrated enough', pct:40, color:'#E28A2B'},
      {label:'About the right amount', pct:37, color:'#2AA198'},
      {label:'Too much / unsure', pct:23, color:'#A9A69E'},
    ],
    analysis: "The bus splits almost evenly between two readings of the same country: 35 passengers feel Englishness is under-celebrated and 32 think the current level is about right. That is a tighter divide than assisted dying or AI safety, and neither camp can claim to be the obvious majority.",
    source: 'More in Common',
    url: 'https://www.moreincommon.org.uk/'
  },
  {
    id: 'eu-rejoin',
    cat: 'politics', catLabel: 'Politics', date: 'Jun 2026',
    question: 'Would Britain vote to rejoin the EU?',
    tags: 'brexit europe european union',
    groups: [
      {label:'Rejoin', pct:55, color:'#2E5FB7'},
      {label:'Stay out', pct:34, color:'#C93B32'},
      {label:'Undecided', pct:11, color:'#A9A69E'},
    ],
    analysis: "A decade on from the referendum, 48 passengers would now vote to rejoin against 30 who would stay out, close to the mirror image of 2016. It fits the pattern More in Common has tracked, with support for rejoining rising across nearly every voter segment since the vote. Before treating it as settled, read the next entry.",
    source: 'YouGov, 2–3 June 2026',
    url: 'https://yougov.com/en-gb/topics/politics'
  },
  {
    id: 'eu-optouts',
    cat: 'politics', catLabel: 'Politics', date: 'Jun 2026',
    question: 'And if rejoining meant losing our old opt-outs?',
    tags: 'brexit europe european union',
    groups: [
      {label:'Support rejoining', pct:35, color:'#2E5FB7'},
      {label:'Oppose', pct:43, color:'#C93B32'},
      {label:'Undecided', pct:22, color:'#A9A69E'},
    ],
    analysis: "Same bus, same month, one condition added, and the majority flips. Tell people that rejoining likely means the euro and Schengen rather than Britain's old opt-outs, and support drops twenty points from the entry above, from 55% to 35%, with opposition now the largest group on board. The rejoin majority holds only on terms that are no longer on offer.",
    source: 'YouGov, June 2026',
    url: 'https://yougov.com/en-gb/topics/politics'
  },
  {
    id: 'voting-intention',
    cat: 'votingintention', catLabel: 'Voting Intention', date: 'Oct 2026',
    question: 'If there were an election tomorrow?',
    groups: [
      {label:'Labour', pct:27, color:'#DC241F'},
      {label:'Conservative', pct:22, color:'#0087DC'},
      {label:'Reform UK', pct:20, color:'#12B6CF'},
      {label:'Liberal Democrat', pct:11, color:'#FAA61A'},
      {label:'Green', pct:10, color:'#6AB023'},
      {label:'Other parties', pct:9, color:'#A9A69E'},
    ],
    analysis: "Labour holds steady on 27% and keeps the front seats, 24 of the 87, with the Conservatives on 19 and Reform UK on 17. The week's movement is all at the right-hand end: Reform drops two points and the Conservatives one, while Restore Britain edges up to 4% and takes a few seats of its own. The Lib Dems (10 seats) and Greens (9) are unmoved, and the other parties together fill 8. A five-point Labour lead is still well short of the 44 seats a majority needs. YouGov published no don't-know figure and the shares add to 99%, so these 87 are decided voters scaled to fit.",
    source: 'YouGov for The Times and Sky News, 25–26 October 2026 (n=2,271)',
    url: 'https://yougov.com/en-gb/articles/55822-voting-intention-25-26-october-2026-lab-27-con-22-ref-20-ld-11-grn-10'
  },
  {
    id: 'monarchy',
    cat: 'politics', catLabel: 'Politics', date: 'Jan 2026',
    question: 'Should the UK keep the monarchy?',
    tags: 'king royal family royals head of state constitution',
    groups: [
      {label:'Keep the monarchy', pct:64, color:'#D9B417'},
      {label:'Elected head of state', pct:23, color:'#2E5FB7'},
      {label:"Don't know", pct:13, color:'#A9A69E'},
    ],
    analysis: "A comfortable majority, though the number depends on who is asking: Ipsos put keep at 55% in March 2026, nine points below YouGov's figure. Age matters too. Only 45% of 18-24s want to keep the monarchy against 84% of over-65s, so the long-term majority rests on today's young changing their minds the way earlier generations did.",
    source: 'YouGov, January 2026',
    url: 'https://yougov.com/en-gb/articles/53895-royal-family-favourability-trackers-january-2026'
  },
  {
    id: 'water-nationalisation',
    cat: 'economy', catLabel: 'Economy', date: 'May 2026',
    question: 'Who should run the water companies?',
    tags: 'sewage utilities nationalisation public ownership privatisation',
    groups: [
      {label:'Public sector', pct:82, color:'#2E5FB7'},
      {label:'Private companies', pct:8, color:'#C93B32'},
      {label:"Don't know", pct:10, color:'#A9A69E'},
    ],
    analysis: "Seventy-one of 87 passengers want water in public hands, and 7 are prepared to defend the current private model. Very few questions in British polling produce a split this wide across party lines.",
    source: 'YouGov, May 2026',
    url: 'https://yougov.com/en-gb/topics/politics'
  },
  {
    id: 'social-media-ban',
    cat: 'society', catLabel: 'Society', date: 'Jun 2026',
    question: 'Ban under-16s from social media (via age verification)?',
    tags: 'children kids teenagers online safety screen time phones age verification',
    groups: [
      {label:'Support a ban', pct:69, color:'#4C9A3F'},
      {label:'Oppose / unsure', pct:31, color:'#A9A69E'},
    ],
    analysis: "Sixty of 87 back the ban in principle, but the same Ipsos polling finds support falls to 50% once it means everyone, adults included, uploading ID to prove their age. People want children protected and are much less sure about handing over their own documents to do it. Ipsos published the headline support figure without a full oppose and unsure split, so the remainder rides here as a single grey group.",
    source: 'Ipsos, 19–22 June 2026',
    url: 'https://www.ipsos.com/en-uk/2-3-support-social-media-ban-under-16s-though-support-softens-if-it-requires-nationwide-id'
  },
  {
    id: 'net-zero',
    cat: 'society', catLabel: 'Society', date: 'Jun 2026',
    question: 'Should the UK try to meet net zero by 2050?',
    tags: 'climate climate change environment emissions energy carbon',
    groups: [
      {label:'Yes, keep the target', pct:63, color:'#4C9A3F'},
      {label:'No / scrap it', pct:29, color:'#C93B32'},
      {label:"Don't know", pct:8, color:'#A9A69E'},
    ],
    analysis: "The target itself still carries a clear majority, 55 passengers to 25. The change is in the size of the opposition: a quarter of the bus now wants the target scrapped outright. The argument has moved from whether climate action matters to what it is allowed to cost.",
    source: 'YouGov / ECIU, June 2026',
    url: 'https://yougov.com/en-gb/topics/politics'
  },
  {
    id: 'immigration-decade',
    cat: 'politics', catLabel: 'Politics', date: 'Jan 2026',
    question: 'Has immigration over the last decade been too high?',
    tags: 'migration migrants borders asylum net migration',
    groups: [
      {label:'Too high', pct:70, color:'#C93B32'},
      {label:"About right / too low / don't know", pct:30, color:'#A9A69E'},
    ],
    analysis: "Sixty-one passengers say the last decade's immigration was too high. The direction matters more than the level: the figure stood at 55% at the start of 2020, a fifteen-point rise in six years that spans every major party's voters. YouGov's tracker headline does not publish the full split of the remainder, so the other 26 passengers ride as one grey group covering about right, too low and don't know.",
    source: 'YouGov tracker, January 2026',
    url: 'https://yougov.com/en-gb/topics/politics'
  },
  {
    id: 'assisted-dying-bsa43',
    cat: 'health', catLabel: 'Health & Ethics', date: 'Feb 2026',
    question: 'Should doctors be allowed to help someone with an incurable, painful terminal illness end their life, if they ask?',
    tags: 'dying euthanasia terminal illness right to die end of life',
    groups: [
      {label:'Definitely allow', pct:47, color:'#4C9A3F'},
      {label:'Probably allow', pct:32, color:'#2AA198'},
      {label:'Would not allow', pct:17, color:'#C93B32'},
      {label:"Neither / don't know", pct:4, color:'#A9A69E'},
    ],
    analysis: "The 2026 British Social Attitudes reading, a more detailed survey than the YouGov figure already on the site (76% in Jan 2026). Sixty-nine of the 87 back it here, and 41 of those are in the definitely seats rather than leaning that way. NatCen notes that the number has barely moved across years of polling and a live parliamentary bill.",
    source: 'NatCen, British Social Attitudes 43, Feb 2026',
    url: 'https://natcen.ac.uk/news/public-support-assisted-dying-remains-high-and-stable'
  },
  {
    id: 'lgb-identity-ons-2024',
    cat: 'society', catLabel: 'Society', date: '2024 (published 2026)',
    question: 'How would you describe your sexual identity?',
    tags: 'lgbt gay lesbian bisexual sexuality census',
    groups: [
      {label:'Heterosexual or straight', pct:93.4, color:'#2E5FB7'},
      {label:'Gay or lesbian', pct:2.1, color:'#2AA198'},
      {label:'Bisexual', pct:1.6, color:'#E28A2B'},
      {label:'Other', pct:1.1, color:'#4C9A3F'},
      {label:'Not stated (residual)', pct:1.8, color:'#A9A69E'},
    ],
    analysis: "One passenger here is worth roughly 1.15%, so a national picture like this barely registers as a crowd: 2 in the gay or lesbian seats and 1 bisexual, against 81 heterosexual passengers. The grey seats are a modelling note rather than a published figure. ONS's four stated categories sum to 98.2%, and this bus shows the balance as unstated rather than folding it into heterosexual.",
    source: 'ONS, Sexual identity, UK: 2024',
    url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/sexuality/bulletins/sexualidentityuk/2024'
  },
  {
    id: 'personal-optimism-2026',
    cat: 'society', catLabel: 'Society', date: 'Dec 2025',
    question: 'Do you think 2026 will be a better year for you personally than 2025 was?',
    tags: 'mood optimism hope happiness future',
    groups: [
      {label:'Yes, optimistic', pct:58, color:'#4C9A3F'},
      {label:'Not optimistic / unsure', pct:42, color:'#A9A69E'},
    ],
    analysis: "Fifty of the 87 think next year treats them better than this one did. Set this bus beside the unrest one: most people expect their own life to improve while also expecting the country to head for trouble.",
    source: 'Ipsos, Predictions Survey 2026',
    url: 'https://www.ipsos.com/en-us/71-global-citizens-are-optimistic-2026-will-be-better'
  },
  {
    id: 'unrest-expectation-2026',
    cat: 'society', catLabel: 'Society', date: 'Dec 2025',
    question: 'Do you expect large-scale public unrest in Britain in 2026?',
    tags: 'protests riots disorder tension',
    groups: [
      {label:'Yes, expect unrest', pct:75, color:'#C93B32'},
      {label:"Don't expect it / unsure", pct:25, color:'#A9A69E'},
    ],
    analysis: "Sixty-five of the 87 expect the country to see large-scale unrest this year. Within the same survey, 59% predict protests aimed at the government itself rather than unrest in general. Read alongside the optimism bus, Britain is bracing for a bad year in public and betting on a better one at home.",
    source: 'Ipsos, Predictions for 2026 (UK)',
    url: 'https://www.ipsos.com/en-uk/predictions-2026-three-quarters-britons-expect-large-scale-public-unrest-year-ahead'
  },
  {
    id: 'voting-swing-2025',
    cat: 'votingintention', catLabel: 'Voting Intention', date: 'Dec 2025',
    question: 'Westminster voting intention: January 2025 → December 2025',
    video: '/videos/bus-voting-swing.mp4',
    statChips: [
      {label:'Labour', color:'#C93B32', before:23, after:16},
      {label:'Conservative', color:'#2E5FB7', before:19, after:15},
      {label:'Lib Dem', color:'#E28A2B', before:12, after:12},
      {label:'Green', color:'#4C9A3F', before:7, after:15},
      {label:'Reform UK', color:'#2AA198', before:22, after:24},
      {label:'Other', color:'#A9A69E', before:4, after:5},
    ],
    analysis: "Eighty-seven people ride this bus twice, eleven months apart. Between January and December 2025, seven of the Labour seats and four of the Conservative ones changed hands, mostly to Green (8% to 17%) and Reform (25% to 28%). The Liberal Democrats held at 14% at both ends of the ride, the only party with the same seat count twice. The animation shows net change in the published numbers, not tracked individuals: YouGov's tracker does not follow the same respondents twice.",
    source: 'YouGov, "How has political opinion changed over 2025?"',
    url: 'https://yougov.com/en-gb/articles/53758-how-has-political-opinion-changed-over-2025'
  },
  {
    id: 'religion-2021',
    cat: 'society', catLabel: 'Society', date: 'Census 2021',
    question: 'What is your religion?',
    tags: 'faith christian muslim census diversity minorities',
    groups: [
      {label:'Christian', pct:46.2, color:'#2E5FB7'},
      {label:'No religion', pct:37.2, color:'#4C9A3F'},
      {label:'Muslim', pct:6.5, color:'#2AA198'},
      {label:'Other religion', pct:4.1, color:'#E28A2B'},
      {label:'Not stated', pct:6.0, color:'#A9A69E'},
    ],
    analysis: "For the first time in the history of the census, Christians are a minority on this bus: 40 of the 87 identify as Christian, down from 52 a decade earlier, while 32 now report no religion at all. Six passengers are Muslim. The movement here is the drift of a third of the bus out of organised religion rather than any one faith rising.",
    source: 'ONS, Religion, England and Wales: Census 2021',
    url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/religion/bulletins/religionenglandandwales/census2021'
  },
  {
    id: 'ethnicity-2021',
    cat: 'society', catLabel: 'Society', date: 'Census 2021',
    question: 'Which ethnic group do you belong to?',
    tags: 'race diversity minorities census',
    groups: [
      {label:'White', pct:81.7, color:'#2E5FB7'},
      {label:'Asian', pct:9.3, color:'#E28A2B'},
      {label:'Black', pct:4.0, color:'#4C9A3F'},
      {label:'Mixed', pct:2.9, color:'#2AA198'},
      {label:'Other', pct:2.1, color:'#D9B417'},
    ],
    analysis: "Seventy-one of the 87 passengers are White, eight Asian, three Black, three of mixed heritage and two from another group. The fastest-moving figure between censuses is the White share, 86% in 2011 and 81.7% here.",
    source: 'ONS, Ethnic group, England and Wales: Census 2021',
    url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/ethnicity/bulletins/ethnicgroupenglandandwales/census2021'
  },
  {
    id: 'housing-tenure-2021',
    cat: 'economy', catLabel: 'Economy', date: 'Census 2021',
    question: 'Do you own or rent the home you live in?',
    tags: 'homeowners renters mortgage housing census',
    groups: [
      {label:'Owned outright', pct:33, color:'#4C9A3F'},
      {label:'Owned with a mortgage', pct:30, color:'#2AA198'},
      {label:'Private renting', pct:20, color:'#E28A2B'},
      {label:'Social renting', pct:17, color:'#C93B32'},
    ],
    analysis: "Fifty-five of the 87 passengers own the home they live in, 29 of them outright and 26 still paying the bank. Of the renters, 17 rent privately and 15 from a council or housing association. Outright owners now outnumber mortgage-holders, so Britain's homeowners are increasingly people who bought long ago.",
    source: 'ONS, Housing, England and Wales: Census 2021',
    url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/housing/bulletins/housingenglandandwales/census2021'
  },
  {
    id: 'general-health-2021',
    cat: 'health', catLabel: 'Health & Ethics', date: 'Census 2021',
    question: 'How is your health in general?',
    tags: 'health wellbeing census illness',
    groups: [
      {label:'Very good', pct:48.4, color:'#4C9A3F'},
      {label:'Good', pct:33.5, color:'#2AA198'},
      {label:'Fair', pct:12.5, color:'#D9B417'},
      {label:'Bad', pct:4.4, color:'#E28A2B'},
      {label:'Very bad', pct:1.2, color:'#C93B32'},
    ],
    analysis: "Asked to rate their own health, 42 of the 87 say very good and another 29 good, seven in ten passengers by their own account. Eleven describe it as fair, four bad and one very bad. Self-reported health runs rosier than the clinical picture, but the shape holds: most of the bus feels well and a small group does not.",
    source: 'ONS, General health, England and Wales: Census 2021',
    url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/healthandsocialcare/healthandwellbeing/bulletins/generalhealthenglandandwales/census2021'
  },
  {
    id: 'country-of-birth-2021',
    cat: 'society', catLabel: 'Society', date: 'Census 2021',
    question: 'Were you born in the United Kingdom?',
    tags: 'immigration migrants born abroad census diversity',
    groups: [
      {label:'Born in the UK', pct:83.2, color:'#2E5FB7'},
      {label:'Born abroad', pct:16.8, color:'#E28A2B'},
    ],
    analysis: "Seventy-two of the 87 passengers were born in the United Kingdom and fifteen abroad. That one-in-six figure sits under almost every immigration debate: large enough to reshape a country over a generation, small enough that five of every six people on the bus have only known Britain as home.",
    source: 'ONS, International migration, England and Wales: Census 2021',
    url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/internationalmigrationenglandandwales/census2021'
  },
  {
    id: 'nhs-satisfaction-2025',
    cat: 'health', catLabel: 'Health & Ethics', date: 'Mar 2026',
    question: 'All in all, how satisfied or dissatisfied would you say you are with the way in which the National Health Service runs nowadays?',
    tags: 'health hospital doctors waiting lists patients',
    groups: [
      {label:'Satisfied', pct:26, color:'#4C9A3F'},
      {label:'Neither / not stated', pct:23, color:'#A9A69E'},
      {label:'Dissatisfied', pct:51, color:'#C93B32'},
    ],
    analysis: "Twenty-three of the 87 now say they are satisfied with how the NHS runs, the first rise this survey has recorded since the pandemic, up from a low of 18 the year before. Forty-four are still dissatisfied. This year's Royal College of Surgeons figures show year-long waits creeping back up after ten straight months of falling. Satisfaction is recovering from a very low base rather than returning to pre-2020 levels. The twenty seats in the middle are not a published category: British Social Attitudes reports only the satisfied and dissatisfied topline, so the rest rides here as one uncategorised group.",
    source: "NatCen British Social Attitudes 2025, via The King's Fund / Nuffield Trust / Health Foundation",
    url: 'https://www.kingsfund.org.uk/insight-and-analysis/reports/public-satisfaction-nhs-social-care-2025-bsa'
  },
  {
    id: 'wealth-tax-2025',
    cat: 'economy', catLabel: 'Economy', date: 'Jul 2025',
    question: 'Would you support a 2% wealth tax on assets above £10 million?',
    tags: 'rich millionaires billionaires inequality tax fairness',
    groups: [
      {label:'Strongly support', pct:49, color:'#4C9A3F'},
      {label:'Somewhat support', pct:26, color:'#2AA198'},
      {label:'Oppose', pct:13, color:'#C93B32'},
      {label:"Don't know", pct:12, color:'#A9A69E'},
    ],
    analysis: "Sixty-six of the 87 back a 2% wealth tax on fortunes above £10 million, 43 of them strongly, against 11 opposed. Few tax rises are this popular, and almost nobody on the bus expects to pay it.",
    source: 'YouGov, July 2025',
    url: 'https://yougov.co.uk/politics'
  },
  {
    id: 'smoking-ban-2025',
    cat: 'health', catLabel: 'Health & Ethics', date: 'Mar 2025',
    question: 'Do you support a smoke-free generation — never selling tobacco to anyone born after 2009?',
    tags: 'tobacco cigarettes smoking public health',
    groups: [
      {label:'Support', pct:67, color:'#4C9A3F'},
      {label:'Oppose', pct:14, color:'#C93B32'},
      {label:"Neither / don't know", pct:19, color:'#A9A69E'},
    ],
    analysis: "Fifty-eight of the 87 support a smoke-free generation, the rolling ban that would stop tobacco ever being sold to anyone born after 2009, with 12 opposed. It is one of the rare public-health measures that unites voters of every party. Most of the people backing it will never be affected by it.",
    source: 'YouGov for Action on Smoking and Health (ASH), 2025',
    url: 'https://ash.org.uk/resources/view/public-opinion-in-gb'
  },
  {
    id: 'two-child-cap-2024',
    cat: 'economy', catLabel: 'Economy', date: 'Jul 2024',
    question: 'Should the two-child limit on benefits be kept or scrapped?',
    tags: 'poverty child poverty children families welfare benefits universal credit low income',
    groups: [
      {label:'Keep the cap', pct:60, color:'#2E5FB7'},
      {label:'Scrap it', pct:25, color:'#E28A2B'},
      {label:"Don't know", pct:15, color:'#A9A69E'},
    ],
    analysis: "Against the campaign to abolish it, 52 of the 87 want the two-child benefit cap kept and 22 want it scrapped. It is one of the sharper gaps on this site between activist energy and public opinion: a clear majority of the bus, including most Labour voters, is content to leave it in place.",
    source: 'YouGov, July 2024',
    url: 'https://yougov.co.uk/politics/articles/50140-public-support-retaining-the-two-child-benefit-limit-as-starmer-gears-up-for-first-rebellion'
  },
  {
    id: 'rail-ownership-2024',
    cat: 'economy', catLabel: 'Economy', date: '2024',
    question: 'Should the railways be run in the public sector?',
    tags: 'railways trains transport nationalisation public ownership',
    groups: [
      {label:'Run in the public sector', pct:76, color:'#4C9A3F'},
      {label:"Private / don't know", pct:24, color:'#A9A69E'},
    ],
    analysis: "Sixty-six of the 87 want the railways run in the public sector, a majority that holds across voters of every major party. Read alongside the water bus, it points to public ownership of the essentials having become a settled majority position. YouGov's headline does not publish a full oppose and don't-know split, so the remaining 21 passengers ride here as one grey group.",
    source: 'YouGov, 2024',
    url: 'https://yougov.com/en-gb/articles/54846-most-britons-think-water-and-energy-companies-should-be-nationalised'
  },
  {
    id: 'four-day-week-2024',
    cat: 'economy', catLabel: 'Economy', date: 'May 2024',
    question: 'Would you support a four-day working week on the same pay?',
    tags: 'jobs work workers employment working week',
    groups: [
      {label:'In favour', pct:67, color:'#4C9A3F'},
      {label:'Opposed', pct:7, color:'#C93B32'},
      {label:"Neither / don't know", pct:26, color:'#A9A69E'},
    ],
    analysis: "Fifty-eight of the 87 favour a four-day week on the same pay, and six are opposed. Support this lopsided usually means the question is doing some of the work, and 'same pay' is carrying real weight, though the direction holds across the political spectrum. The gap between how popular the idea is and how rare it remains in practice is the thing to watch.",
    source: 'Survation for the 4 Day Week Campaign, May 2024',
    url: 'https://autonomy.work/portfolio/new-polling-four-day-week-2024/'
  },
  {
    id: 'death-penalty-2024',
    cat: 'politics', catLabel: 'Politics', date: '2024',
    question: 'Should the death penalty be available for some crimes?',
    tags: 'crime punishment justice capital punishment prison',
    groups: [
      {label:'Support', pct:50, color:'#C93B32'},
      {label:'Oppose', pct:45, color:'#2E5FB7'},
      {label:'Not sure', pct:5, color:'#A9A69E'},
    ],
    analysis: "Britain abolished capital punishment in 1965, and the bus has never quite agreed: 44 of the 87 would support the death penalty for at least some crimes, against 39 opposed. Support climbs when the worst individual cases are named, and it splits by age, with older passengers more than twice as likely to back it as the youngest. Public opinion here sits to the right of every party in Parliament.",
    source: 'YouGov, 2024',
    url: 'https://yougov.co.uk/politics/articles/53343-do-britons-support-the-return-of-corporal-and-capital-punishment'
  },
  {
    id: 'cannabis-2025',
    cat: 'society', catLabel: 'Society', date: 'Jan 2025',
    question: 'What should the law on cannabis be?',
    tags: 'drugs legalisation marijuana',
    groups: [
      {label:'Fully legalise', pct:33, color:'#4C9A3F'},
      {label:'Decriminalise', pct:23, color:'#2AA198'},
      {label:'Keep it a crime', pct:35, color:'#C93B32'},
      {label:"Don't know", pct:9, color:'#A9A69E'},
    ],
    analysis: "Given three options rather than a straight yes or no, the bus fragments: 29 passengers want cannabis fully legalised, 20 would decriminalise it without full legalisation, and 30 want it kept a criminal offence. Add the first two together and a slim majority wants some liberalisation, though legalise and decriminalise are different policies, and the split between them is why reform has stalled for decades.",
    source: 'YouGov, January 2025',
    url: 'https://yougov.co.uk/politics/articles/51415-how-do-mps-views-on-drugs-policy-compare-to-the-british-publics'
  },
  {
    id: 'electoral-reform-2024',
    cat: 'politics', catLabel: 'Politics', date: '2024',
    question: 'Should the UK switch from first-past-the-post to proportional representation?',
    tags: 'democracy voting elections proportional representation first past the post',
    groups: [
      {label:'Switch to PR', pct:45, color:'#4C9A3F'},
      {label:'Keep first-past-the-post', pct:25, color:'#2E5FB7'},
      {label:"Don't know", pct:30, color:'#A9A69E'},
    ],
    analysis: "Thirty-nine of the 87 would switch from first-past-the-post to proportional representation, against 22 who would keep the current system. Note the 26 grey seats, one of the largest don't-know blocs on this site. Electoral systems are abstract, and most people do not think about them until an election produces a result that feels unfair. Support for PR is real but soft.",
    source: 'YouGov / Electoral Reform Society, 2024',
    url: 'https://electoral-reform.org.uk/new-polling-finds-proportional-representation-still-much-more-popular-than-first-past-the-post/'
  },
  {
    id: 'votes-at-16-2025',
    cat: 'politics', catLabel: 'Politics', date: 'Jul 2025',
    question: 'Should the voting age be lowered to 16?',
    tags: 'young people teenagers democracy voting age',
    groups: [
      {label:'Support', pct:32, color:'#4C9A3F'},
      {label:'Oppose', pct:57, color:'#C93B32'},
      {label:"Don't know", pct:11, color:'#A9A69E'},
    ],
    analysis: "Parliament has voted to lower the voting age to 16, though the bus never asked for it: 28 of the 87 support the change and 50 oppose it. Opposition runs across almost every age group and party, including, in some polls, among 16- and 17-year-olds themselves.",
    source: 'YouGov, July 2025',
    url: 'https://yougov.co.uk/politics'
  },
  {
    id: 'brexit-hindsight-2025',
    cat: 'politics', catLabel: 'Politics', date: 'Jan 2025',
    question: 'In hindsight, was Britain right or wrong to vote to leave the EU?',
    tags: 'brexit eu referendum leave remain',
    groups: [
      {label:'Wrong to leave', pct:55, color:'#2E5FB7'},
      {label:'Right to leave', pct:30, color:'#4C9A3F'},
      {label:"Don't know", pct:15, color:'#A9A69E'},
    ],
    analysis: "A decade on, 48 of the 87 say it was wrong to vote to leave the EU, against 26 who say it was right, a verdict that has held steady for years. This is a retrospective judgment rather than a fresh referendum, and it sits alongside the rejoin bus. Regret that a decision was made does not translate directly into appetite to reverse it, which is the gap British politics has spent ten years not resolving.",
    source: 'YouGov Brexit tracker, January 2025',
    url: 'https://yougov.co.uk/politics/articles/51484-how-do-britons-feel-about-brexit-five-years-on'
  },
  {
    id: 'government-approval-wording',
    cat: 'politics', catLabel: 'Politics', date: 'Aug 2026',
    question: "Do you approve of the government's record so far?",
    groups: [
      {label:'Approve', pct:22, color:'#4C9A3F'},
      {label:'Disapprove', pct:55, color:'#C93B32'},
      {label:"Neither / don't know", pct:23, color:'#A9A69E'},
    ],
    analysis: "Only 19 of the 87 approve of the government's record, against 48 who disapprove, a net minus 33. Wording accounts for much of it: ask the same people about Burnham's government rather than the government and approval flips to net plus 6, a swing of more than forty points from a single change of label. A poll measures the question as much as the mood, and the label the public dislikes is the government rather than the man running it.",
    source: 'YouGov, 28 August 2026',
    url: 'https://yougov.com/en-gb/articles/55457-why-is-government-approval-so-low-when-andy-burnhams-personal-ratings-are-so-high'
  },
  {
    id: 'prison-release-scheme',
    cat: 'politics', catLabel: 'Politics', date: 'Aug 2026',
    question: 'Do you support the early release of prisoners to ease overcrowding?',
    tags: 'crime prisoners prison justice overcrowding sentencing',
    groups: [
      {label:'Support', pct:8, color:'#4C9A3F'},
      {label:'Oppose', pct:69, color:'#C93B32'},
      {label:"Neither / don't know", pct:23, color:'#A9A69E'},
    ],
    analysis: "Just 7 of the 87 support the early-release scheme, against 60 opposed, one of the most lopsided verdicts on this site. It sits alongside public confidence in the government's handling of crime and justice, which is barely a quarter. Early release is what governments reach for when the prisons are full, and the public has not been persuaded it is anything other than a retreat.",
    source: 'Ipsos, 7–11 August 2026',
    url: 'https://www.ipsos.com/en-uk/fewer-1-10-support-early-prison-release-scheme'
  },
  {
    id: 'best-pm-burnham-farage',
    cat: 'politics', catLabel: 'Politics', date: 'Sep 2026',
    question: 'Who would make the better prime minister — Burnham or Farage?',
    groups: [
      {label:'Andy Burnham', pct:52, color:'#2E5FB7'},
      {label:'Nigel Farage', pct:22, color:'#E28A2B'},
      {label:"Neither / don't know", pct:26, color:'#A9A69E'},
    ],
    analysis: "Asked to choose head-to-head, 45 of the 87 pick Andy Burnham as the better prime minister and 19 pick Nigel Farage, better than two to one. It is the clearest read of the Burnham bounce: the same public that hands the government dismal approval scores gives its leader a commanding personal lead. Whether the gap is about Burnham or about Farage is the question his rivals are trying to answer.",
    source: 'YouGov, 4 September 2026',
    url: 'https://yougov.com/en-gb/articles/55496-who-would-make-the-best-prime-minister-august-2026'
  },
  {
    id: 'tax-cuts-vs-spending',
    cat: 'economy', catLabel: 'Economy', date: 'Jul 2026',
    question: 'Would you rather have tax cuts or more public spending?',
    tags: 'public services taxation budget',
    groups: [
      {label:'Prefer tax cuts', pct:45, color:'#E28A2B'},
      {label:'Prefer more spending', pct:32, color:'#2E5FB7'},
      {label:"Neither / don't know", pct:23, color:'#A9A69E'},
    ],
    analysis: "Thirty-nine of the 87 now want tax cuts even at the price of thinner public services, against 28 who would keep the spending, a lead that has widened sharply since the winter when the two were level. The shift is concentrated among Conservative and Reform voters. Seven in ten expect their own taxes to rise within the year, and the appetite to fund the state drains with the trust that it will spend the money well.",
    source: 'Ipsos, 23–24 July 2026',
    url: 'https://www.ipsos.com/en-uk/share-britons-backing-personal-tax-cuts-grows-particularly-among-conservative-and-reform-voters'
  },
  {
    id: 'immigration-vs-growth',
    cat: 'economy', catLabel: 'Economy', date: 'Aug 2026',
    question: 'Strictly limit immigration, even if it slows economic growth?',
    tags: 'migration migrants borders economy growth',
    groups: [
      {label:'Limit immigration regardless', pct:48, color:'#C93B32'},
      {label:'Allow growth-driven immigration', pct:32, color:'#4C9A3F'},
      {label:"Don't know", pct:20, color:'#A9A69E'},
    ],
    analysis: "Given the trade-off explicitly, 42 of the 87 would strictly limit immigration even if it costs the country growth, against 28 who would let the economy set the level. Immigration is the public's single biggest concern, and it stays the biggest even when the price is spelled out in lost prosperity.",
    source: 'Ipsos, 31 July–4 August 2026',
    url: 'https://www.ipsos.com/en-uk/nearly-half-favour-improving-economy-nationally-over-regional-development-most-brits-say-economy'
  },
  {
    id: 'social-care-funding',
    cat: 'health', catLabel: 'Health & Ethics', date: 'Aug 2026',
    question: 'How should the cost of social care be met?',
    tags: 'elderly older people care homes tax funding',
    groups: [
      {label:'Through general taxation', pct:70, color:'#2AA198'},
      {label:'Individuals pay their own', pct:15, color:'#E28A2B'},
      {label:"Don't know", pct:15, color:'#A9A69E'},
    ],
    analysis: "Sixty-one of the 87 think social care should be paid for through general taxation, against 13 who think people should meet their own costs, a rare near-consensus on one of the hardest questions in British politics. It is the ground on which Burnham has staked his social-care levy. The harder sell is the bill: support for the levy itself is far softer than support for the principle.",
    source: 'More in Common, August 2026',
    url: 'https://www.moreincommon.org.uk/research/where-britain-stands-on-burnhams-social-care-levy-proposal/'
  },
  {
    id: 'triple-lock-care-service',
    cat: 'health', catLabel: 'Health & Ethics', date: 'Sep 2026',
    question: 'Change the pensions triple lock in 2030 to help fund a National Care Service?',
    tags: 'pensioners pensions elderly older people retirement social care',
    groups: [
      {label:'Support', pct:48, color:'#2AA198'},
      {label:'Oppose', pct:28, color:'#E28A2B'},
      {label:"Don't know", pct:24, color:'#A9A69E'},
    ],
    analysis: "Burnham used his conference speech to trade one untouchable for another: drop the earnings leg of the triple lock from 2030 and put the money towards a National Care Service. The bus takes the deal, 42 passengers to 24, with 21 still staring out of the window. Ask about the care service alone and 64 of the 87 are on board, so the pension trim is what costs him riders. The 21 undecideds will hear plenty from pensioners' groups before 2030.",
    source: 'YouGov: snap poll of 4,503 GB adults, 29 Sep 2026',
    url: 'https://yougov.com/en-gb/articles/55654-britons-support-changing-triple-lock-to-fund-care-service-by-48-to-28'
  },
  {
    id: 'likely-pm-after-election',
    cat: 'politics', catLabel: 'Politics', date: 'Oct 2026',
    question: 'Who is most likely to be prime minister after the next general election?',
    groups: [
      {label:'Andy Burnham', pct:37, color:'#DC241F'},
      {label:'Nigel Farage', pct:13, color:'#12B6CF'},
      {label:'Kemi Badenoch', pct:10, color:'#0087DC'},
      {label:'Someone else / a different leader', pct:9, color:'#6B7280'},
      {label:"Don't know", pct:31, color:'#A9A69E'},
    ],
    analysis: "A bet rather than a preference: asked who will probably be in Number 10 after the next election, 32 of the 87 name Andy Burnham, 11 name Nigel Farage and 9 name Kemi Badenoch. Another 8 back someone else and 27 do not know. Burnham leads by almost three to one over his nearest rival, and more than a quarter of the bus will not commit to anyone.",
    source: 'YouGov daily question, 7 October 2026 (n=5,511)',
    url: 'https://yougov.com/en-gb/daily-results/20261007-80161-1'
  },
  {
    id: 'eu-rejoin-ten-years',
    cat: 'politics', catLabel: 'Politics', date: 'Oct 2026',
    question: 'Will the UK rejoin the EU within the next 10 years?',
    tags: 'brexit europe european union',
    groups: [
      {label:'Likely', pct:44, color:'#2E5FB7'},
      {label:'Unlikely', pct:37, color:'#C93B32'},
      {label:"Don't know", pct:19, color:'#A9A69E'},
    ],
    analysis: "Wanting to rejoin and expecting to rejoin are different questions. Asked to forecast rather than vote, 38 of the 87 think the UK will be back in the EU within a decade, 32 think it will not, and 17 cannot say. Only 10 are very likely and 10 very unlikely, so most of the bus is hedging. Set beside June's 55% who would vote to rejoin, the forecast runs cooler than the wish.",
    source: 'YouGov daily question, 2 October 2026 (n=5,367)',
    url: 'https://yougov.com/en-gb/daily-results/20261002-1e97e-1'
  },
  {
    id: 'eu-rejoin-referendum-first',
    cat: 'politics', catLabel: 'Politics', date: 'Oct 2026',
    question: 'If the government negotiated a deal to rejoin the EU, should there be a referendum first?',
    tags: 'brexit europe european union',
    groups: [
      {label:'Referendum first', pct:64, color:'#2E5FB7'},
      {label:'Government decides', pct:23, color:'#C93B32'},
      {label:"Don't know / other", pct:13, color:'#A9A69E'},
    ],
    analysis: "Rejoining may be popular, and this bus still wants to be asked. Fifty-six of the 87 want a referendum before any deal is signed, against 20 who would let the government decide alone, and the instinct is not confined to Leavers: 54% of those who would themselves vote to rejoin still want a vote first. In the same poll the hypothetical vote runs 52% rejoin to 27% stay out.",
    source: "YouGov for The Times: fieldwork 4-5 Oct 2026, 2,312 GB adults; the don't know / other seats are the remainder, as the article does not print them",
    url: 'https://yougov.com/en-gb/articles/55712-if-the-government-decides-to-rejoin-eu-britons-say-there-should-be-a-referendum'
  },
  {
    id: 'most-effective-opposition',
    cat: 'politics', catLabel: 'Politics', date: 'Oct 2026',
    question: 'Which party is the most effective opposition to the Labour government?',
    groups: [
      {label:'Conservatives', pct:27, color:'#0087DC'},
      {label:'Reform UK', pct:22, color:'#12B6CF'},
      {label:'Greens', pct:9, color:'#6AB023'},
      {label:'Liberal Democrats', pct:6, color:'#FAA61A'},
      {label:'Some other party', pct:3, color:'#6B7280'},
      {label:"Don't know", pct:32, color:'#A9A69E'},
    ],
    analysis: "Nobody owns the opposition. The Conservatives edge it with 24 of the 87 passengers, Reform UK is close behind on 19, and the Greens and Lib Dems manage 8 and 5. The largest group is the 28 who cannot name an effective opposition at all. The party polling third in voting intention is still seen as the best opposition, which suggests Reform's slide has cost it more than votes.",
    source: 'YouGov daily question, 5 October 2026 (n=5,125; figures sum to 99% as published)',
    url: 'https://yougov.com/en-gb/daily-results/20261005-6ec94-1'
  },
  {
    id: 'conservatives-ready-for-government',
    cat: 'politics', catLabel: 'Politics', date: 'Sep 2026',
    question: 'Are the Conservatives ready for government?',
    groups: [
      {label:'Ready', pct:20, color:'#0087DC'},
      {label:'Not ready', pct:59, color:'#C93B32'},
      {label:'Neither / not stated', pct:21, color:'#A9A69E'},
    ],
    analysis: "Eighteen of the 87 passengers think the Conservatives are ready to govern again and 51 do not. That is a clear thumbs-down, though nearly double the 11% who said so a year ago, one of several measures on which Kemi Badenoch's party has recovered ground. Her net favourability is still negative, at 32% favourable against 47% unfavourable, so it is a recovery from a low base. The remaining 18 are the residual, since YouGov publishes no don't-know figure here.",
    source: 'YouGov, 31 August–1 September 2026 (n=2,008); residual calculated, not published',
    url: 'https://yougov.com/en-gb/articles/55673-how-do-britons-see-the-conservatives-and-kemi-badenoch-ahead-of-the-partys-2026-conference'
  },
  {
    id: 'rent-cap-three-years',
    cat: 'economy', catLabel: 'Economy', date: 'Oct 2026',
    question: 'Cap private rent rises at the lowest of inflation, wage growth or 2% for three years?',
    tags: 'housing renters tenants landlords cost of living affordability',
    groups: [
      {label:'Support', pct:65, color:'#2AA198'},
      {label:'Oppose', pct:19, color:'#E28A2B'},
      {label:"Don't know", pct:17, color:'#A9A69E'},
    ],
    analysis: "Put a firm limit on what landlords can charge and 56 of the 87 say yes, against 16 who object. Thirty-four are strongly for it and 8 strongly against. Fifteen have no view. The groups add to 101% as published because of rounding. A rent cap is one of the least contested ideas on this bus, even if the details of any real policy would be harder to agree.",
    source: 'YouGov daily question, 2 October 2026 (n=5,367; sums to 101% from rounding)',
    url: 'https://yougov.com/en-gb/daily-results/20261002-1e97e-2'
  },
  {
    id: 'polanski-changed-greens',
    cat: 'politics', catLabel: 'Politics', date: 'Oct 2026',
    question: 'Has Zack Polanski changed the Green Party?',
    groups: [
      {label:'Changed it for the better', pct:12, color:'#2AA198'},
      {label:'Changed it for the worse', pct:25, color:'#E28A2B'},
      {label:'Not really changed it', pct:23, color:'#2E5FB7'},
      {label:"Don't know", pct:41, color:'#A9A69E'},
    ],
    analysis: "Asked whether Zack Polanski has changed the Green Party, the commonest answer is a shrug: 35 of the 87 passengers do not know. Of those with a view, 22 say he has made the party worse and 10 say better. Another 20 say not much has changed, and that group tilts negative too, with 14 viewing the party unfavourably against 6 favourably. The bus here is all GB adults rather than Green voters, so this is how the new direction looks to everyone else.",
    source: 'YouGov daily question, 9 October 2026 (n=7,459; Not really changed combines 7% still positive and 16% still negative; sums to 101% from rounding)',
    url: 'https://yougov.com/en-gb/daily-results/20261009-8e776-1'
  },
  {
    id: 'child-poverty-2025',
    cat: 'society', catLabel: 'Society', date: 'Mar 2026',
    question: 'How many children live in relative poverty?',
    tags: 'children child kids poverty low income deprivation families housing costs',
    groups: [
      {label:'In relative low income (after housing costs)', pct:27, color:'#E28A2B'},
      {label:'Not in relative low income', pct:73, color:'#2E5FB7'},
    ],
    analysis: "Fill the bus with children and 23 of the 87 are in relative poverty once housing costs are taken off, with 64 above the line. That is the government's own measure for 2024/25, income below 60% of the median, almost unchanged on the 28% of the year before, and the DWP says neither year-on-year move is statistically significant. It is a survey estimate with a published range of 23% to 31%, or about 20 to 27 passengers. Before housing costs the figure is 21%.",
    source: 'DWP: Households Below Average Income, FYE 1995 to FYE 2025 (published 26 March 2026); relative low income, children, after housing costs',
    url: 'https://www.gov.uk/government/statistics/households-below-average-income-for-financial-years-ending-1995-to-2025/households-below-average-income-an-analysis-of-the-uk-income-distribution-fye-1995-to-fye-2025'
  },
  {
    id: 'poverty-very-deep-2026',
    cat: 'society', catLabel: 'Society', date: 'Jan 2026',
    question: 'Of everyone in UK poverty, how many are in very deep poverty?',
    tags: 'poverty poor deep poverty income cost of living hardship',
    groups: [
      {label:'Very deep poverty', pct:48, color:'#C93B32'},
      {label:'In poverty, but not very deep', pct:52, color:'#E28A2B'},
    ],
    analysis: "This bus carries only people in poverty: about 14.2 million of them, scaled down to 87 seats. Of those, 42 are in very deep poverty, meaning household income after housing costs below 40% of the median, and 45 are in poverty above that line. The Joseph Rowntree Foundation says the 6.8 million in very deep poverty is the highest figure on record and close to half of everyone in poverty.",
    source: 'Joseph Rowntree Foundation: UK Poverty 2026 (published 27 January 2026; data to 2023/24); shares calculated from the published 6.8m of 14.2m',
    url: 'https://www.jrf.org.uk/news/progress-expected-to-stall-as-deep-poverty-and-child-poverty-reach-record-levels'
  },
  {
    id: 'feminist-label-2025',
    cat: 'society', catLabel: 'Society', date: 'Mar 2025',
    question: 'Are you a feminist?',
    tags: 'women womens gender equality feminism feminist sexism rights men and women',
    groups: [
      {label:'Yes', pct:35, color:'#2AA198'},
      {label:'No', pct:45, color:'#E28A2B'},
      {label:"Don't know", pct:20, color:'#A9A69E'},
    ],
    analysis: "Asked cold, only 31 of the 87 say yes, with 39 saying no and 17 unsure. YouGov then told people what the word means, men and women having equal rights and status, and asked again: this time 65% said yes, around 57 passengers. Asked about the principle on its own, 83% agreed, about 72 seats, against 11% who disagreed. The idea is popular and the word is a harder sell.",
    source: 'YouGov: Are you a feminist? It depends how you ask (published 6 March 2025); sums to 100% as published',
    url: 'https://yougov.com/en-gb/articles/51745-are-you-a-feminist-it-depends-how-you-ask'
  },
  {
    id: 'race-hate-crime-2025',
    cat: 'society', catLabel: 'Society', date: 'Oct 2025',
    question: 'How many recorded hate crimes are racially motivated?',
    tags: 'racism racist race racial hate crime discrimination ethnic minorities police prejudice',
    groups: [
      {label:'Race hate crime', pct:71, color:'#C93B32'},
      {label:'Other hate crime', pct:29, color:'#2E5FB7'},
    ],
    analysis: "Take every hate crime offence recorded by police in England and Wales in the year to March 2025 and 62 of the 87 passengers are there because of race: 82,490 offences, up 6% on the year before. The other 25 cover religion, sexual orientation, disability and transgender hate. This bus counts crimes reported and recorded, not everything that happened, so a rise can reflect more reporting as well as more offending. The figures leave out the Metropolitan Police, which changed its recording system. An offence can carry more than one motivation, about 5% do, so a crime can appear under more than one strand.",
    source: 'Home Office: Hate crime, England and Wales, year ending March 2025 (published 9 October 2025; excludes the Met Police); Other hate crime = offences with no race strand, calculated',
    url: 'https://www.gov.uk/government/statistics/hate-crime-england-and-wales-year-ending-march-2025/hate-crime-england-and-wales-year-ending-march-2025'
  },
  {
    id: 'rep-mps-women',
    cat: 'politics', catLabel: 'Politics', date: 'Jul 2024',
    question: 'How many MPs are women?',
    tags: 'who runs britain representation diversity women female gender men equality politicians mps parliament commons',
    groups: [
      {label:'Women', pct:40.5, color:'#2AA198'},
      {label:'Men', pct:59.5, color:'#2E5FB7'},
    ],
    analysis: "Thirty-five of the 87 seats belong to women and 52 to men: 263 women among the 650 MPs elected in July 2024, a record high and the first time women have made up 40% of the Commons. A bus matching the population, which is just over half women, would seat about 44. These are the figures from the election itself; by-elections and changes of MP since then move the numbers a seat or two at a time.",
    source: 'House of Commons Library, General election 2024 results (263 of 650 MPs elected in July 2024); this is a count of people, not a poll',
    url: 'https://commonslibrary.parliament.uk/research-briefings/cbp-10009/'
  },
  {
    id: 'rep-mps-ethnic-minority',
    estimate: true,
    cat: 'politics', catLabel: 'Politics', date: 'Jul 2024',
    question: 'How many MPs are from an ethnic minority background?',
    tags: 'who runs britain representation diversity ethnic minority minorities race racism black asian politicians mps parliament commons',
    groups: [
      {label:'Ethnic minority', pct:14, color:'#E28A2B'},
      {label:'White', pct:86, color:'#2E5FB7'},
    ],
    analysis: "Twelve of the 87 seats are held by MPs from an ethnic minority background and 75 by White MPs: around 90 of the 650 MPs, or 13.8%, a record and up from 66 in 2019. There is no official count, so this is British Future's tally (early counts said 87 or 89). Whether that is representative depends on the yardstick. An estimate of the electorate puts the ethnic minority share at about 14%, making this almost exactly level, while the Commons Library gives about 16% of the UK population in 2024/25 and 19% of England at the 2021 census, which would be 14 to 17 seats.",
    source: 'British Future analysis of the 2024 general election (5 July 2024); House of Commons Library, Ethnic diversity in politics and public life (October 2025); no official count exists',
    url: 'https://commonslibrary.parliament.uk/research-briefings/sn01156/'
  },
  {
    id: 'rep-mps-black',
    estimate: true,
    cat: 'politics', catLabel: 'Politics', date: 'Jul 2024',
    question: 'How many MPs are Black?',
    tags: 'who runs britain representation diversity black race racism african caribbean ethnic minority politicians mps parliament commons',
    groups: [
      {label:'Black', pct:4.3, color:'#4C9A3F'},
      {label:'All other MPs', pct:95.7, color:'#2E5FB7'},
    ],
    analysis: "Four of the 87 seats are Black MPs. British Future counted 28 Black MPs among the 650 elected in July 2024, 16 of African-Caribbean heritage (counting mixed heritage) and 12 of African heritage, up from 11 in 2019. That is about 4.3% of the Commons, against 4.0% of people in England and Wales recorded as Black at the 2021 census, so on this count Black MPs are roughly in proportion. There is no official count of MPs by ethnic group, this one comes from a press report of British Future's analysis, and where mixed-heritage MPs are placed changes the answer.",
    source: 'British Future analysis of the 2024 general election, as reported by The Gleaner (9 July 2024); no official count exists',
    url: 'https://jamaica-gleaner.com/article/news/20240709/largest-number-black-mps-elected-labours-win'
  },
  {
    id: 'rep-mps-working-class',
    estimate: true,
    cat: 'politics', catLabel: 'Politics', date: '2024',
    question: 'How many MPs worked in working-class jobs before politics?',
    tags: 'who runs britain representation class working class low income poor background social mobility manual jobs politicians mps parliament commons',
    groups: [
      {label:'Working-class job before politics', pct:5, color:'#E28A2B'},
      {label:'Other backgrounds', pct:95, color:'#2E5FB7'},
    ],
    analysis: "Four of the 87 are here because they worked in working-class jobs before politics. Nobody records MPs' family incomes, so researchers use the job someone held before entering politics as the closest measure. On that measure Britain sits mid-table, at about 5% of MPs, against around 18% in Denmark and Sweden. Across the countries studied, working-class occupations make up around 60% of the workforce, which on this bus would be about 52 seats. The estimate rests on research published in 2023, so it describes recent parliaments rather than the 2024 intake.",
    source: 'Wang Leung Ting, University of Reading / The Conversation (July 2024), drawing on Carnes and Lupu, Working-Class Officeholding in the OECD (2023); an estimate, not an official count',
    url: 'https://research.reading.ac.uk/research-blog/2024/07/26/what-a-house-of-commons-with-fewer-privately-educated-mps-could-mean-for-the-uk/'
  },
  {
    id: 'rep-mps-school',
    cat: 'politics', catLabel: 'Politics', date: 'Sep 2025',
    question: 'What type of school did MPs go to?',
    tags: 'who runs britain representation class privilege elite private school public school state school comprehensive grammar social mobility politicians mps parliament commons',
    groups: [
      {label:'Comprehensive', pct:62, color:'#2E5FB7'},
      {label:'Grammar', pct:12, color:'#2AA198'},
      {label:'Private (independent)', pct:24, color:'#C93B32'},
      {label:'Other / not recorded', pct:2, color:'#A9A69E'},
    ],
    analysis: "Twenty-one of the 87 seats are MPs who went to an independent school, in a country where about 7% of people do, which would be about six seats. Fifty-four went to a comprehensive and 10 to a grammar school. That is a large change in a short time, from 29% privately educated in 2019. Much of it is between the parties: among MPs elected in 2024 it was 46% of Conservatives and 15% of Labour. At the top the contrast is sharpest, with 7% of the Cabinet in 2025 privately schooled against 52% of the shadow cabinet.",
    source: 'Sutton Trust, Elitist Britain 2025 (published 18 September 2025); party split from Sutton Trust, Parliamentary Privilege 2024',
    url: 'https://www.suttontrust.com/our-research/elitist-britain-2025/'
  },
  {
    id: 'rep-mps-university',
    cat: 'politics', catLabel: 'Politics', date: 'Jul 2024',
    question: 'Which university did MPs go to?',
    tags: 'who runs britain representation class privilege elite oxbridge oxford cambridge russell group university universities graduates degree education politicians mps parliament commons',
    groups: [
      {label:'Oxford or Cambridge', pct:20, color:'#C93B32'},
      {label:'Another Russell Group', pct:34, color:'#E28A2B'},
      {label:'Other university', pct:36, color:'#2E5FB7'},
      {label:'No university', pct:10, color:'#A9A69E'},
    ],
    analysis: "Seventeen of the 87 seats are MPs who went to Oxford or Cambridge, 30 went to another Russell Group university, 31 to some other university and nine did not go at all. Add the first three and nine in ten MPs went to university. In England and Wales 33.8% of adults hold a degree-level qualification (2021 census), which on this bus would be about 29 people rather than 78. The Oxbridge share is uneven between the parties too: 29% of Conservative MPs and 19% of Labour. Attending a university and holding a degree-level qualification are not quite the same thing.",
    source: 'Sutton Trust, Parliamentary Privilege 2024 (July 2024); Other university = the remainder, calculated; population figure from ONS, Census 2021',
    url: 'https://www.suttontrust.com/our-research/parliamentary-privilege-2024/'
  },
  {
    id: 'rep-ceo-women',
    cat: 'society', catLabel: 'Society', date: 'Feb 2026',
    question: 'How many FTSE 350 chief executives are women?',
    tags: 'who runs britain representation diversity women female gender equality ceo ceos chief executives bosses business ftse 350 boardroom board',
    groups: [
      {label:'Women', pct:8, color:'#2AA198'},
      {label:'Men', pct:92, color:'#2E5FB7'},
    ],
    analysis: "Seven of the 87 chief executives in the FTSE 350 are women and 80 are men. The boardroom looks different: women hold 43% of FTSE 350 board seats, about 37 on this bus and up from roughly 10% in 2011, and 36% of senior leadership roles, but only 17% of chairs. The review names executive roles as the main gap, with the 40% board target largely met while the top executive jobs stay scarce.",
    source: 'FTSE Women Leaders Review 2026 (published 24 February 2026), FTSE 350 companies; figures as summarised by Freshfields',
    url: 'https://riskandcompliance.freshfields.com/post/102mkno/ftse-women-leaders-review-2026-achieving-gender-balance-five-years-on'
  },
  {
    id: 'rep-ceo-ethnic-minority',
    cat: 'society', catLabel: 'Society', date: 'Mar 2026',
    question: 'How many FTSE 100 chief executives are from an ethnic minority background?',
    tags: 'who runs britain representation diversity ethnic minority minorities race black asian ceo ceos chief executives bosses business ftse 100 boardroom board',
    groups: [
      {label:'Ethnic minority', pct:14, color:'#E28A2B'},
      {label:'Not an ethnic minority', pct:86, color:'#2E5FB7'},
    ],
    analysis: "Twelve of the 87 chief executives are from an ethnic minority background: 14 of the 100 FTSE 100 companies, the most the Parker Review has recorded. Directors from an ethnic minority background hold 20% of FTSE 100 board seats (208 of 1,063) and 16% in the FTSE 250, and 98 of the FTSE 100 have at least one, up from 47 in 2016. Among senior managers the share is 11% in the FTSE 100 against a target of 15% by 2027. About 16% of the UK population is from an ethnic minority, which on this bus would be 14 seats. Figures are as at 31 December 2025.",
    source: 'The Parker Review, March 2026 (data at 31 December 2025)',
    url: 'https://parkerreview.co.uk/wp-content/uploads/2026/03/Parker-Review-2026-Press-Release.pdf'
  },
  {
    id: 'rep-ceo-school',
    cat: 'society', catLabel: 'Society', date: 'Sep 2025',
    question: 'Where did FTSE 100 chief executives go to school?',
    tags: 'who runs britain representation class privilege elite private school public school state school ceo ceos chief executives bosses business ftse 100 social mobility',
    groups: [
      {label:'Private school', pct:37, color:'#C93B32'},
      {label:'State school', pct:63, color:'#2E5FB7'},
    ],
    analysis: "Thirty-two of the 87 chief executives went to a private school, against about six if the bus matched a country where 7% of people do. This counts only the UK-educated: 53% of FTSE 100 chief executives were schooled abroad, and a quarter of the UK-educated ones went to Oxford or Cambridge. The chairs above them are more privileged still, at 68%.",
    source: 'Sutton Trust, Elitist Britain 2025 (published 18 September 2025); UK-educated FTSE 100 chief executives only',
    url: 'https://www.suttontrust.com/our-research/elitist-britain-2025/'
  },
  {
    id: 'rep-judges-school',
    cat: 'society', catLabel: 'Society', date: 'Sep 2025',
    question: 'Where did senior judges go to school?',
    tags: 'who runs britain representation class privilege elite private school public school state school oxbridge judges judiciary courts law justice social mobility',
    groups: [
      {label:'Private school', pct:62, color:'#C93B32'},
      {label:'State school', pct:38, color:'#2E5FB7'},
    ],
    analysis: "Fifty-four of the 87 senior judges went to a private school, against about six if the bench matched a country where 7% of people do. Three in four of them, 75%, went to Oxford or Cambridge, four points more than in the Sutton Trust's last count. It is among the highest private-school shares in the survey, close to the top ranks of the armed forces (63%) and well above MPs (24%).",
    source: 'Sutton Trust, Elitist Britain 2025 (published 18 September 2025)',
    url: 'https://www.suttontrust.com/our-research/elitist-britain-2025/'
  },
  {
    id: 'rep-judges-ethnic-minority',
    cat: 'society', catLabel: 'Society', date: 'Jul 2026',
    question: 'How many judges are from an ethnic minority background?',
    tags: 'who runs britain representation diversity ethnic minority minorities race black judges judiciary courts law justice',
    groups: [
      {label:'Ethnic minority', pct:13, color:'#E28A2B'},
      {label:'Not an ethnic minority', pct:87, color:'#2E5FB7'},
    ],
    analysis: "Eleven of the 87 judges are from an ethnic minority background: 13% of all judges in post on 1 April 2026, up from 6% in 2016. The population aged 25 to 74 is 17% ethnic minority, or 15 seats, and 11% for ages 50 to 74, the age group nearer to most of the bench, or about 10 seats. Black judges are the widest gap, at 1.6% of all judges against about 4% of that population: one seat where three or four would match. On gender, 45% of all judges are female, 40% of court judges and 54% of tribunal judges. Court and tribunal judges are counted together.",
    source: 'Ministry of Justice, Diversity of the judiciary: 2026 Statistics (published 9 July 2026; judges in post at 1 April 2026)',
    url: 'https://www.gov.uk/government/statistics/diversity-of-the-judiciary-2026-statistics/diversity-of-the-judiciary-legal-professions-new-appointments-and-current-post-holders-2026-statistics'
  },
  {
    id: 'rep-oxford-intake',
    cat: 'society', catLabel: 'Society', date: 'Jun 2026',
    question: 'Which type of school did Oxford undergraduates go to?',
    tags: 'who runs britain representation class privilege elite oxford oxbridge university universities students admissions state school private school free school meals ethnic minority access social mobility',
    groups: [
      {label:'State school', pct:66.5, color:'#2E5FB7'},
      {label:'Independent school or other', pct:33.5, color:'#C93B32'},
    ],
    analysis: "Fifty-eight of the 87 places went to students from state schools, 66.5% of the UK-domiciled undergraduates admitted for 2025 entry, and 29 to students from independent schools or other backgrounds. About 93% of UK pupils go to state schools, which would be about 81 seats. Oxford's other figures for the same intake: 30.0% from an ethnic minority background, 26 seats, and 6.6% eligible for free school meals, about six, down from 8.1% for 2024 entry. Oxford is one university rather than the whole of higher education, though Oxford and Cambridge graduates fill many seats on the other buses.",
    source: 'University of Oxford, Undergraduate Admissions Report 2026 (UK-domiciled students admitted, 2025 cycle); 2024 free-school-meals figure from Oxford admissions statistics',
    url: 'https://www.ox.ac.uk/about/facts-and-figures/admissions-statistics/undergraduate-students'
  },
  {
    id: 'rep-adults-degree',
    cat: 'society', catLabel: 'Society', date: 'Census 2021',
    question: 'What is the highest qualification you hold?',
    tags: 'who runs britain representation university graduates graduate degree degrees qualifications education census',
    groups: [
      {label:'Degree level or above', pct:33.8, color:'#2E5FB7'},
      {label:'Other qualifications', pct:48, color:'#2AA198'},
      {label:'No qualifications', pct:18.2, color:'#A9A69E'},
    ],
    analysis: "Twenty-nine of the 87 adults in England and Wales hold a degree-level qualification, Level 4 or above: 33.8% of everyone aged 16 and over, or about 16.4 million people. Forty-two hold some other qualification and 16 have none at all, 18.2%. Set it beside the MPs bus, where nine in ten went to university. The 2011 and 2021 censuses asked about qualifications differently, so the change between them is not a clean comparison.",
    source: 'ONS, Education, England and Wales: Census 2021 (usual residents aged 16 and over); Other qualifications = the remainder, calculated',
    url: 'https://www.ons.gov.uk/peoplepopulationandcommunity/educationandchildcare/bulletins/educationenglandandwales/census2021'
  },
  {
    id: 'cabinet-pm',
    cat: 'cabinet', catLabel: "Burnham's Cabinet", date: 'Jun–Sep 2026',
    question: 'Prime Minister',
    groups: [
      {label:'Favourable', pct:46, color:'#4C9A3F'},
      {label:'Unfavourable', pct:39, color:'#E28A2B'},
      {label:"Don't know", pct:15, color:'#A9A69E'},
    ],
    pairing: [
      {name:'Keir Starmer', status:'outgoing', groups:[
      {label:'Favourable', pct:22, color:'#4C9A3F'},
      {label:'Unfavourable', pct:67, color:'#E28A2B'},
      {label:"Don't know", pct:11, color:'#A9A69E'},
      ]},
      {name:'Andy Burnham', status:'incoming', groups:[
      {label:'Favourable', pct:46, color:'#4C9A3F'},
      {label:'Unfavourable', pct:39, color:'#E28A2B'},
      {label:"Don't know", pct:15, color:'#A9A69E'},
      ]},
    ],
    analysis: "Burnham sits at net plus 7 in YouGov's September ratings, down from the record plus 13 of August, the highest for any prime minister in over six years, and still the only politician in that month's list with a positive score. Starmer left at minus 45, in the same territory as Rishi Sunak (minus 53) and Boris Johnson (minus 40) at theirs. Prime ministers rarely start popular, and one still above water two months in is unusual, with 13 of 87 passengers yet to make up their minds.",
    source: "YouGov: Political favourability ratings, September 2026 (published 14 September 2026; the article does not state fieldwork dates or sample size). Burnham's don't know = the remainder, calculated. Starmer: YouGov, June 2026.",
    url: 'https://yougov.com/en-gb/articles/55550-political-favourability-ratings-september-2026'
  },
  {
    id: 'cabinet-chancellor',
    cat: 'cabinet', catLabel: "Burnham's Cabinet", date: 'Jun–Sep 2026',
    question: 'Chancellor',
    groups: [
      {label:'Favourable', pct:16, color:'#4C9A3F'},
      {label:'Unfavourable', pct:24, color:'#E28A2B'},
      {label:"Don't know", pct:60, color:'#A9A69E'},
    ],
    pairing: [
      {name:'Rachel Reeves', status:'outgoing', groups:[
      {label:'Favourable', pct:14, color:'#4C9A3F'},
      {label:'Unfavourable', pct:64, color:'#E28A2B'},
      {label:"Don't know", pct:22, color:'#A9A69E'},
      ]},
      {name:'John Healey', status:'incoming', groups:[
      {label:'Favourable', pct:16, color:'#4C9A3F'},
      {label:'Unfavourable', pct:24, color:'#E28A2B'},
      {label:"Don't know", pct:60, color:'#A9A69E'},
      ]},
    ],
    analysis: "The biggest popularity jump of the reshuffle: Rachel Reeves left as the lowest-rated chancellor YouGov has recorded, at net minus 50, and John Healey is at minus 8 in September. More people dislike him than like him, 24% to 16%, and the grey section is the headline: 52 of 87 passengers still hold no view of the man running the Treasury.",
    source: "YouGov: Political favourability ratings, September 2026 (published 14 September 2026; Healey, as Chancellor); Reeves: YouGov, June 2026.",
    url: 'https://yougov.com/en-gb/articles/55550-political-favourability-ratings-september-2026'
  },
  {
    id: 'cabinet-foreign',
    cat: 'cabinet', catLabel: "Burnham's Cabinet", date: 'Jun–Sep 2026',
    question: 'Foreign Secretary',
    groups: [
      {label:'Favourable', pct:20, color:'#4C9A3F'},
      {label:'Unfavourable', pct:40, color:'#E28A2B'},
      {label:"Neither / don't know", pct:40, color:'#A9A69E'},
    ],
    pairing: [
      {name:'Yvette Cooper', status:'outgoing', groups:[
      {label:'Favourable', pct:17, color:'#4C9A3F'},
      {label:'Unfavourable', pct:38, color:'#E28A2B'},
      {label:"Neither / don't know", pct:45, color:'#A9A69E'},
      ]},
      {name:'Ed Miliband', status:'incoming', groups:[
      {label:'Favourable', pct:20, color:'#4C9A3F'},
      {label:'Unfavourable', pct:40, color:'#E28A2B'},
      {label:"Neither / don't know", pct:40, color:'#A9A69E'},
      ]},
    ],
    analysis: "A near-even swap: Cooper left the Foreign Office at net minus 21 (Ipsos, June) and Miliband, who took it, is at minus 20 in Ipsos's late-September poll. YouGov's September ratings, on their own scale, put him at 27% favourable to 52% unfavourable. Sixteen years after leading the party, he returns to one of the great offices better known than the woman he replaced, with a smaller grey section, and no better liked.",
    source: "Miliband: Ipsos Political Pulse, 18-23 September 2026 (2,284 GB adults aged 18+). Cooper: Ipsos Political Pulse, 5-9 June 2026 (2,247 adults). Neither / don't know = everyone who gave neither a favourable nor an unfavourable view, calculated.",
    url: 'https://www.ipsos.com/en-uk/public-prefer-burnham-led-labour-government-main-alternatives'
  },
  {
    id: 'cabinet-health',
    cat: 'cabinet', catLabel: "Burnham's Cabinet", date: 'Jul 2026',
    question: 'Health Secretary',
    groups: [
      {label:'Favourable', pct:18, color:'#4C9A3F'},
      {label:'Unfavourable', pct:34, color:'#E28A2B'},
      {label:"Neither / don't know", pct:48, color:'#A9A69E'},
    ],
    pairing: [
      {name:'Wes Streeting', status:'outgoing', groups:[
      {label:'Favourable', pct:17, color:'#4C9A3F'},
      {label:'Unfavourable', pct:40, color:'#E28A2B'},
      {label:"Neither / don't know", pct:43, color:'#A9A69E'},
      ]},
      {name:'Yvette Cooper', status:'incoming', groups:[
      {label:'Favourable', pct:18, color:'#4C9A3F'},
      {label:'Unfavourable', pct:34, color:'#E28A2B'},
      {label:"Neither / don't know", pct:48, color:'#A9A69E'},
      ]},
    ],
    analysis: "Both figures come from the same Ipsos poll, 17-22 July, so this swap is like-for-like: Streeting left Health at net minus 23 and Cooper arrived at minus 16, seven points better. It was taken the week Burnham took office, before either had time in the job, and Cooper's grey section is the bigger one, 42 of 87 passengers against Streeting's 37. The NHS brief moves from one of the cabinet's most unfavourably viewed ministers to one of its least examined.",
    source: "Ipsos Political Pulse, July 2026 (fieldwork 17-22 July, 2,255 GB adults aged 18+); Neither / don't know = everyone who gave neither a favourable nor an unfavourable view, calculated.",
    url: 'https://www.ipsos.com/sites/default/files/ct/news/documents/2026-08/Ipsos_July%2026_Political%20Pulse_v1d4_Int%20Use%20Only.pdf'
  },
  {
    id: 'cabinet-defence',
    cat: 'cabinet', catLabel: "Burnham's Cabinet", date: 'Jul 2026',
    question: 'Defence Secretary',
    groups: [
      {label:'Favourable', pct:17, color:'#4C9A3F'},
      {label:'Unfavourable', pct:40, color:'#E28A2B'},
      {label:"Neither / don't know", pct:43, color:'#A9A69E'},
    ],
    pairing: [
      {name:'John Healey', status:'outgoing', groups:[
      {label:'Favourable', pct:19, color:'#4C9A3F'},
      {label:'Unfavourable', pct:25, color:'#E28A2B'},
      {label:"Neither / don't know", pct:56, color:'#A9A69E'},
      ]},
      {name:'Wes Streeting', status:'incoming', groups:[
      {label:'Favourable', pct:17, color:'#4C9A3F'},
      {label:'Unfavourable', pct:40, color:'#E28A2B'},
      {label:"Neither / don't know", pct:43, color:'#A9A69E'},
      ]},
    ],
    analysis: "An inversion, measured in one poll: the least-unpopular senior minister vacated this seat and one of the most unpopular took it. Healey leaves Defence at net minus 6 for the Treasury, and Streeting arrives at minus 23, carrying a heavy red section into the ministry most insulated from day-to-day headlines.",
    source: "Ipsos Political Pulse, July 2026 (fieldwork 17-22 July, 2,255 GB adults aged 18+); Neither / don't know = everyone who gave neither a favourable nor an unfavourable view, calculated.",
    url: 'https://www.ipsos.com/sites/default/files/ct/news/documents/2026-08/Ipsos_July%2026_Political%20Pulse_v1d4_Int%20Use%20Only.pdf'
  },
  {
    id: 'cabinet-home',
    cat: 'cabinet', catLabel: "Burnham's Cabinet", date: 'Jul 2026',
    question: 'Home Secretary',
    badge: 'STAYS',
    who: 'Mahmood',
    groups: [
      {label:'Favourable', pct:17, color:'#4C9A3F'},
      {label:'Unfavourable', pct:35, color:'#E28A2B'},
      {label:"Neither / don't know", pct:48, color:'#A9A69E'},
    ],
    analysis: "The only great office of state to keep its holder across the reshuffle. Shabana Mahmood sits at net minus 18, with 42 of 87 passengers holding no view, which for the occupant of the cabinet's most reliably bruising job is its own achievement. Continuity at the Home Office while everything above it changed is one of the reshuffle's more deliberate signals.",
    source: "Ipsos Political Pulse, July 2026 (fieldwork 17-22 July, 2,255 GB adults aged 18+); Neither / don't know = everyone who gave neither a favourable nor an unfavourable view, calculated.",
    url: 'https://www.ipsos.com/sites/default/files/ct/news/documents/2026-08/Ipsos_July%2026_Political%20Pulse_v1d4_Int%20Use%20Only.pdf'
  },
  {
    id: 'cabinet-housing',
    cat: 'cabinet', catLabel: "Burnham's Cabinet", date: 'Jul 2026',
    question: 'Housing Secretary',
    badge: 'INCOMING',
    who: 'Rayner',
    groups: [
      {label:'Favourable', pct:20, color:'#4C9A3F'},
      {label:'Unfavourable', pct:46, color:'#E28A2B'},
      {label:"Neither / don't know", pct:34, color:'#A9A69E'},
    ],
    analysis: "Angela Rayner returns to the role she resigned from last year, at net minus 26, a clear lean to the unfavourable side, with the best recognition on the front bench: only 30 of 87 passengers hold no view of her. Her predecessor Steve Reed is not individually polled by the major houses, so no outgoing bus is shown; this page draws real buses or none.",
    source: "Ipsos Political Pulse, July 2026 (fieldwork 17-22 July, 2,255 GB adults aged 18+); Neither / don't know = everyone who gave neither a favourable nor an unfavourable view, calculated.",
    url: 'https://www.ipsos.com/sites/default/files/ct/news/documents/2026-08/Ipsos_July%2026_Political%20Pulse_v1d4_Int%20Use%20Only.pdf'
  },
  {
    id: 'emergency-preparedness-2026',
    cat: 'society', catLabel: 'Society', date: 'Oct 2026',
    question: 'How prepared does your household feel for an emergency?',
    tags: 'emergency preparedness resilience disaster be ready campaign flood blackout civil contingencies cabinet office',
    groups: [
      {label:'Largely or totally prepared', pct:13, color:'#2AA198'},
      {label:'Moderately prepared', pct:33, color:'#E28A2B'},
      {label:'Slightly or not at all prepared', pct:50, color:'#C93B32'},
      {label:"Don't know", pct:3, color:'#A9A69E'},
    ],
    analysis: "Forty-four of the 87 call themselves only slightly or not at all prepared for an emergency, against 11 who say they are largely or totally ready. That is the gap the government's new Be Ready campaign, launched this week, is aiming to close by asking every household to keep three days of supplies in reserve. The same Cabinet Office and Defra survey found 68% expect disasters to become more frequent over the next decade, so the worry is there without the stocking up.",
    source: 'Cabinet Office and Defra via GOV.UK, UK Public Survey of Risk Perception, Resilience and Preparedness 2026 (fieldwork Feb–May 2026, n=10,791)',
    url: 'https://www.gov.uk/government/statistics/uk-public-survey-of-risk-perception-resilience-and-preparedness-2026/uk-public-survey-of-risk-perception-resilience-and-preparedness-2026-headline-findings-html'
  },
  {
    id: 'smartphones-focus',
    cat: 'society', catLabel: 'Society', date: '2026',
    question: "Do smartphones harm society's ability to focus?",
    tags: 'phones screens screen time attention technology',
    groups: [
      {label:'Yes, they harm focus', pct:76, color:'#E28A2B'},
      {label:'Disagree or unsure', pct:24, color:'#A9A69E'},
    ],
    analysis: "Sixty-six of the 87 say the device is hurting our attention, and nearly all of them have one in their pocket while they say it. Agreement on the diagnosis, with little sign of a change in behaviour to match.",
    source: 'YouGov, UK media consumption trends 2026',
    url: 'https://yougov.com/en-gb/search?q_type=articles'
  },
  {
    id: 'budget-2026-fairness',
    cat: 'economy', catLabel: 'Economy', date: 'Oct 2026',
    question: 'Do you think the 2026 Budget was fair or not fair?',
    tags: 'budget autumn budget tax fairness chancellor reeves economy public finances',
    groups: [
      {label:'Fair', pct:45, color:'#2AA198'},
      {label:'Not fair', pct:20, color:'#E28A2B'},
      {label:'Neither / not stated', pct:35, color:'#A9A69E'},
    ],
    analysis: "Thirty-nine of the 87 passengers call the Budget fair and 17 call it unfair, with the other 31 declining to pick a side. A year ago the same question went the other way, about 18 fair and 42 unfair. Only 15% expect their family to be better off and 20% worse off, while 56% expect no real difference. The verdict splits by seat, with two-thirds of Labour voters saying fair against a quarter of Reform voters. The popular parts are the practical ones, with more than 80% backing cuts to gas standing charges and a delay to the fuel duty rise, while the 2% tax on property or savings income is the least wanted.",
    source: 'YouGov for The Times, 28–29 October 2026 (n=2,036; "neither / not stated" is the unlabelled remainder)',
    url: 'https://yougov.com/en-gb/articles/55845-how-have-britons-reacted-to-the-2026-budget'
  },
  {
    id: 'budget-borrowing-vs-services',
    cat: 'economy', catLabel: 'Economy', date: 'Oct 2026',
    question: 'Cut borrowing even if services suffer, or borrow more to spend more?',
    tags: 'budget borrowing debt tax public spending services ipsos niesr',
    groups: [
      {label:'Reduce borrowing, even if services get less', pct:35, color:'#2E5FB7'},
      {label:'Borrow more to spend more', pct:28, color:'#E28A2B'},
      {label:'Neither / not stated', pct:37, color:'#A9A69E'},
    ],
    analysis: "Two weeks before the Budget, 31 of the 87 would rather the government cut borrowing even if it means less for public services, 24 would borrow more to spend more, and the other 32 will not be drawn. It is a narrow lead rather than a mandate, and it sits alongside a downbeat forecast: 57 of the bus expected tax rises and 44 expected borrowing to go up. Ask the tax version of the same question and the split is almost identical, with 30 prioritising lower personal taxes and 26 happy to pay more for services.",
    source: 'Ipsos in the UK and NIESR, 9–13 October 2026 (n=1,080; "neither / not stated" is the unprinted remainder)',
    url: 'https://www.ipsos.com/en-uk/over-half-britons-fear-market-confidence-government-debt-ahead-autumn-budget'
  },
];
