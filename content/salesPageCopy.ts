export type SalesPageCopy = {
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    subheadlineSecondary: string;
    attention: string;
    webinarPrompt: string;
    videoPrimaryLabel: string;
    videoPrimaryUrl: string;
    webinarLabel: string;
    webinarUrl: string;
    psNote: string;
    primaryCtaLabel: string;
    primaryCtaUrl: string;
  };
  pain: {
    headline: string;
    intro: string;
    leftTitle: string;
    rightTitle: string;
    frustrations: string[];
    questions: string[];
    transition: string;
  };
  authority: {
    badge: string;
    headline: string;
    subheadline: string;
    proofIntro: string[];
    proofBadge: string;
    proofImages: {
      label: string;
      value: string;
      imageSrc: string;
      imageAlt: string;
    }[];
    stats: { value: string; label: string }[];
  };
  offer: {
    badge: string;
    headline: string;
    intro: string;
    introSecondary: string;
    highlights: { title: string; description: string }[];
    easyLines: string[];
    declaration: string;
    declarationNote: string;
    scarcity: string;
    guaranteeTeaser: string;
    ctaLabel: string;
    ctaUrl: string;
  };
  included: {
    badge: string;
    headline: string;
    intro: string;
    items: { title: string; description: string }[];
  };
  benefits: {
    headline: string;
    intro: string;
    bullets: string[];
    earlyAdopterNotes: string[];
    fastTrackHeadline: string;
    fastTrackBullets: string[];
  };
  valueStack: {
    headline: string;
    intro: string;
    costs: { item: string; cost: string }[];
    total: string;
    totalNote: string;
    affiliateTrafficNote: string;
  };
  pricing: {
    badge: string;
    headline: string;
    intro: string;
    oneTimeLabel: string;
    oneTimePrice: string;
    oneTimeUrl: string;
    splitLabel: string;
    splitPrice: string;
    splitUrl: string;
    bundleLabel: string;
    bundlePrice: string;
    bundleUrl: string;
    warning: string;
    stepsHeadline: string;
    steps: string[];
    ctaLabel: string;
    ctaUrl: string;
  };
  guarantee: {
    headline: string;
    body: string[];
    optionsHeadline: string;
    optionOneTitle: string;
    optionOneBody: string[];
    optionTwoTitle: string;
    optionTwoBody: string[];
    optionTwoCta: string;
    optionTwoCtaUrl: string;
  };
  faqs: {
    headline: string;
    intro: string;
    items: { question: string; answer: string }[];
  };
  finalCta: {
    headline: string;
    reminder: string;
    warning: string;
    ctaLabel: string;
    ctaUrl: string;
  };
  footer: {
    title: string;
    subtitle: string;
    links: { label: string; url: string }[];
    ps: string;
  };
};

export const salesPageCopy: SalesPageCopy = {
  hero: {
    badge: 'WATCH THIS VIDEO NOW!!!',
    headline: '$0 - $10,000 In 7 Days, Fast!',
    subheadline: 'I’m Inviting 5 Lucky People To Partner With Me To Launch A Software Product…',
    subheadlineSecondary: 'My Team And I Do All The Work, And The Entire Payment Goes To Your Paypal… 100%!!!',
    attention:
      'Attention: If you’re tired of wasting money on stuff that doesn\'t work, and you want to make 2025 the year that you finally break through and make serious money, this is for you!',
    webinarPrompt: 'HERE’S THE WEBINAR PRESENTATION I MENTIONED ABOVE - WATCH IT NOW!!!',
    videoPrimaryLabel: 'WATCH THIS VIDEO NOW!!!',
    videoPrimaryUrl: 'https://vimeo.com/1115160695?share=copy#t=0',
    webinarLabel: 'HERE’S THE WEBINAR PRESENTATION I MENTIONED ABOVE - WATCH IT NOW!!!',
    webinarUrl: 'https://vimeo.com/1092464153?share=copy#t=0',
    psNote:
      'P.S. - Because of my connections with big name players in the industry, and my experience with MULTIPLE 6 figure launches that have made me over $7 million in online profits, this is the FASTEST & EASIEST way for you skip all the B.S. and finally have a PROFITABLE online business.',
    primaryCtaLabel: '[Quickly Grab This Opportunity To Reserve Your Spot Before Someone Else Does]',
    primaryCtaUrl: 'https://www.fanbasis.com/agency-checkout/webbrain/v23QX'
  },
  pain: {
    headline:
      'If you’re reading this right now, you’re tired of wasting time and money buying products that claim to show you how to make money…',
    intro: '…but you just can’t seem to get results…',
    leftTitle: 'Here’s The Cold Hard Truth That No One Else Is Telling You…',
    rightTitle: 'If You’re Serious About Making Money, It’s Time To Ask Yourself Some Hard Questions…',
    frustrations: [
      'Although there are some good products out there, there are a lot of courses that promise the world that just don’t give you what you need to get results…',
      'If you’re serious about creating an online business that’s sustainable and will make you consistent money over time…',
      '…you’re probably NOT going to make solid money if you’re just buying courses and softwares that you end up not using or leave you stuck and frustrated. ',
      'It’s possible you can make some money, but it’s difficult.',
      'And to make matters worse…',
      '…a lot of the courses and training out there don’t give you everything you need to succeed…',
      'So you end up  stranded and not knowing what to do next…',
      'What you really need is some 1-on-1 help and support from someone that’s ALREADY getting success.',
      '…but most vendors just aren’t available to offer close and consistent support, or if they do, they charge $5,000…',
      '$10,000…',
      '…or more…'
    ],
    questions: [
      'How much do you spend on courses and methods every month? ',
      'Are you getting results, or do you find yourself needing more than what a course has to offer?Do you want to continue buying products that don’t make you money, or do you want to make some serious money?',
      'Are you at a place where you’re ready to get your name out there and finally make some really, life-changing money as a VENDOR instead of just a buyer?'
    ],
    transition:
      'The good news is… If you’re ready to end the constant cycle of buying software, courses and training and you want to make some REAL money online… You’re in the right place, because today I’m going to give you the opportunity to partner with me on a software launch…'
  },
  authority: {
    badge: 'From The Desk Of:Victory Akpos',
    headline: 'RE: Partner With Me To Launch A Software App',
    subheadline:
      'What do Paul Ponna, Todd Gross, Brett Ructeky, Neil Napier, Sam Bakker, Mario Brown All Have In Common?',
    proofIntro: [
      'You probably already know this, but the answer is they are all digital marketers that develop software products and then bring it to the marketplace….',
      'These guys make 6 and 7 figures every single time they release a new software product, and if you’re looking to make some solid money online, launching software products is the fastest and easiest way to get there.',
      'And if you want to get into the software business, you NEED someone to take you by the hand, work with you, and show you exactly how to do it…',
      '…and that’s EXACTLY what I’m offering for 5 lucky people today.',
      'Why Working With Me Will Help You Take A HUGE Shortcut To Success',
      'I’ve been launching software for the past 5 years, and I know what works, what doesn’t work, and the exact steps to success',
      'I’ve personally done over $7,000,000 in sales on JVZoo and Warrior+',
      '… And That’s Verifiable On Both Platforms!!!',
      "As a Top Vendor on both JVZoo And Warriorplus there's no other person more qualified to help you jumpstart the entire process and ensure the success of your first launch than me"
    ],
    proofBadge: '… And That’s Verifiable On Both Platforms!!!',
    proofImages: [
      {
        label: 'This is my first JVZoo account I started with;',
        value: '$7,000,000+',
        imageSrc: '/assets/proof/jvzoo-account-1.svg',
        imageAlt: 'JVZoo account proof screenshot placeholder'
      },
      {
        label: 'This is a recent account I started using since 2019;',
        value: '$7,000,000+',
        imageSrc: '/assets/proof/jvzoo-account-2019.svg',
        imageAlt: 'JVZoo account 2019 proof screenshot placeholder'
      },
      {
        label: 'And here is W+ earnings so far as well on one account…',
        value: '$7,000,000+',
        imageSrc: '/assets/proof/warriorplus-account.svg',
        imageAlt: 'WarriorPlus earnings proof screenshot placeholder'
      }
    ],
    stats: [
      { value: '5 Years', label: 'Launching Software' },
      { value: '$7,000,000+', label: 'Sales on JVZoo & Warrior+' },
      { value: '5 Lucky', label: 'Partner Slots' },
      { value: '100%', label: 'Done For You' }
    ]
  },
  offer: {
    badge: 'Introducing… ‘Launch With Me’',
    headline:
      'This is an exclusive opportunity to work 1-on-1 with me to launch a software product using my team, my resources, and my network of JV partners to ensure your success.',
    intro: 'This ‘Launch With Me’ Offer IS A Life-Changing Opportunity For You To Jumpstart Your Success',
    introSecondary:
      'For the first time ever, I\'m giving 5 lucky people an opportunity to launch a software product with me... ',
    highlights: [
      {
        title: 'This is the most GUARANTEED way for YOU to get on the internet marketing Fastlane.',
        description:
          'This is the most HANDS-ON offer I’ve ever released at a price this low (Up until now it has been exclusively available to my $5K and $10K high ticket clients)'
      },
      {
        title: 'My team and I assume 100% responsibility for everything involved in the ENTIRE launch process',
        description:
          'All you have to do is provide your PayPal information so I can SPLIT all the profits from our launch with you…'
      },
      {
        title:
          'You can expect to easily DOUBLE your money (and on some good launches, you can 4X your investment in this)',
        description:
          'You’re Going To Love This Because It’s So Easy… There’s nothing to learn… There’s no more struggling… There’s nothing to figure out on your own....'
      }
    ],
    easyLines: [
      'There’s nothing to learn…',
      'There’s no more struggling…',
      'There’s nothing to figure out on your own.... ',
      'You don’t have to go through any training videos or courses or spend time learning…'
    ],
    declaration:
      'All you have to do is SIT BACk and watch while we take care of everything for you and fill-up your PayPal with cash…',
    declarationNote:
      'Of course, if you choose to learn from this, you’ll get an insider view of everything we’re doing and pick up things you’ve never seen inside any training course ever before…',
    scarcity: 'Remember: This Special Offer Is Limited To Just 5 Spots(And Those Spots Are Filling Up Fast)',
    guaranteeTeaser: 'Make Money Or Get A Refund(You Have NO RISK)',
    ctaLabel: '[Quickly Grab This Opportunity To Reserve Your Spot Before Someone Else Does]',
    ctaUrl: 'https://www.fanbasis.com/agency-checkout/webbrain/v23QX'
  },
  included: {
    badge: 'Here’s Exactly What’s Included And How This Works…',
    headline: 'This means, you’ll be able to…',
    intro: 'Have a software product of your own…',
    items: [
      {
        title:
          'Take a huge shortcut to working with some the biggest names in the industry that will promote your new software product',
        description: 'Finally put money in your pocket, instead of just spending money'
      },
      {
        title: 'Build a buyer’s list that makes you money every time you click ‘send’',
        description:
          'Make a name for yourself in the industry so you can continue to make money for years to come'
      },
      {
        title: '‘Done For You’ Product Research',
        description:
          'As a veteran in the product launch space, I will do extensive research and personally work with you to brainstorm a hot idea that has the potential to make you a lot of money.'
      },
      {
        title: 'You’ll Get To Work Closely With My Team To See Exactly How Everything Works',
        description:
          'I will add you to a Skype group with the exact team behind the success of my many blockbuster launches. You’ll see what we’re doing and monitor the progress of everything from product development to the launch itself. This is THE BEST way to learn how a 6 fixture launch works, and of course, we’re doing all the hard work for you!'
      },
      {
        title: 'My Team Will Create Your Own Custom Software',
        description:
          'My product development team is made up of some of the best programmers in the world, and they will handle the development of the product idea and transform it into a full-blown software and set it up on a server. '
      },
      {
        title: 'Bug-Testing And Quality Assurance',
        description:
          'After the software is created, my team of quality assurance testers will put the software through critical testing to ensure all bugs are fixed and the product is working perfectly for customers.'
      },
      {
        title:
          'My In-House Copywriter That Has Created Hypnotic Sales Copy For 100s Of 6 Figure Launches Will Write Copy For The Launch',
        description:
          'I’ll have my personal copywriter who’s copy has generated MILLIONS of dollars in software sales create the sales copy for the software to ensure the best conversions possible on our launch.'
      },
      {
        title: 'Award Winning Design That Looks Great And Makes Sales',
        description:
          'My award winning designer will take the copy and create an irresistible sales page that\'s guaranteed to convert visitors into paying clients the moment they land on the page.'
      },
      {
        title: 'Professional Animated VSL With Voiceover That Boosts Conversions',
        description:
          'My voice over artist will work with my animation team to create a compelling Video Sales Letter (VSL) that engages visitors and boosts sales.'
      },
      {
        title: 'Guaranteed Warrior+ Product Approval And Listing',
        description:
          'My team will proceed to create the offer in your Warriorplus account and get it approved so it can be sold and listed publicly on the website.'
      },
      {
        title: 'We’ll Create A Stunning JV Invitation Page For Recruiting Affiliates',
        description:
          'My designer will create a stunning JV Invitation Page where affiliates can learn about the launch and request to promote the product.'
      },
      {
        title: '‘Done For You’ Affiliate Recruitment',
        description:
          'I will personally handle the affiliate recruitment for the launch to ensure we have a tidal wave of top-quality traffic during the launch so we make as many sales as possible.'
      },
      {
        title: 'Launch Management From Start To Finish',
        description:
          'I’ll manage everything related to the launch from product idea to the official closing date, so the only thing you’ll need to do is make sure your Paypal is open and ready to receive payments.'
      }
    ]
  },
  benefits: {
    headline: 'Here’s What’s In This For You…',
    intro:
      'You’ll finally be able to stop wondering what to do next because my team and I are doing all the hard work for you…',
    bullets: [
      'The launch itself will make a lot of money and even though my team and I are doing all the work, we will process ALL the payments through your paypal… You make 100% of the total income while your initial signup on this page is our reward!',
      'The most rewarding part about this for you is the buyers list that you’ll get during the launch because you can start promoting affiliate offers daily for a steady stream of commissions for months or even years into the future…',
      'Software launches have a LOT of parts and moving pieces, and if you were doing all of this on your own, you’d spend weeks trying to figure it all out and $15,000+ to everything setup and put together',
      'Just Look At How Much I Have Generated Online In The Last Few Years Solely By Selling Software',
      '… And That’s Verifiable On Both Platforms!!!',
      'This is a recent account I started using since 2019;',
      'And here is W+ earnings so far as well on one account…',
      '(I’ll take you by the hands, do all the hard work, and all you have to do is provide your PayPal information)'
    ],
    earlyAdopterNotes: [
      'Look At What We Are Doing For Early Adopters Among Which Some Are Already In Mega Profits',
      'And others Smart Action Takers Who Took Advantage Of This Offer The Very First Time It Was Offered!!!',
      'Enough about others…',
      'Let’s talk about you!'
    ],
    fastTrackHeadline: 'Why This Is The FASTEST Way For You To Achieve Online Success',
    fastTrackBullets: [
      'I’’ve been launching software successfully for 5 years',
      'I’ve got hundreds of successful partners that will send emails to anything I promote, and I’ll be able to get them to promote your launch too for massive profits',
      'You don’t have to spend YEARS trying to figure out all the moving pieces to a launch all by yourself',
      'You don’t have to come up with an idea for your software',
      'You don’t have to spend time or money dealing with software developers and coders',
      'The sales copy, design, and JV invite page are all 100% ‘done for you’',
      'As a Top Vendor on JVZoo and Warrior+, I’ve done over 7 million in software sales over the past, and my launches ALWAYS make a lot of money, so you will be able to guarantee your success!'
    ]
  },
  valueStack: {
    headline: 'The Value You’re Getting With My ‘Launch With Me’ Offer Is Massive',
    intro: 'This Is What It Would Cost To Do All This On Your Own…',
    costs: [
      { item: 'Software development starts at no less than $7,000', cost: '$7,000' },
      {
        item: 'Sales copy writing by a professional copywriter will set you back AT LEAST $2,500',
        cost: '$2,500'
      },
      { item: 'You’ll pay $1,500 (or more) for a quality designer', cost: '$1,500' },
      { item: 'Your voice over person will charge you $750', cost: '$750' },
      {
        item:
          'And it will cost you no less than $1,200 to get your Video Sales Letter animated by a professional',
        cost: '$1,200'
      }
    ],
    total: 'The Total For All Of This Is $11,450(And This Is On The LOW SIDE)',
    totalNote:
      '…and even if you spend $10,950 and do all this on your own, you’re missing something VERY IMPORTANT…',
    affiliateTrafficNote: 'AFFILIATE TRAFFIC (This is something CRUCIAL I bring to the table when you partner with me)'
  },
  pricing: {
    badge: 'Get All Of This Right NOW For Just…',
    headline: 'One Time Price - $1997',
    intro:
      'Based On Everything You’re Getting, I Could EASILY Charge $10,000+ For Everything I’m Doing… But if you’re one of the first 5 people to jump on this unheard of offer, you won’t pay $10,000… Or even $5,000… Heck, you won’t even pay $2,997 to partner with me and have my team and I do all the work for you and get a tidal wave of affiliate traffic…',
    oneTimeLabel: 'One Time Price - $1997',
    oneTimePrice: '$1997',
    oneTimeUrl: 'https://www.fanbasis.com/agency-checkout/webbrain/v23QX',
    splitLabel: '2X Split Payment - $1,197 X 2',
    splitPrice: '$1,197 X 2',
    splitUrl: 'https://www.fanbasis.com/agency-checkout/webbrain/gJ3nY',
    bundleLabel:
      'For Very Serious Long Term Players Who Would Like To Have 2 Back-to-Back Launches With MeYou Can Sign Up For 2 Slots Here(Instead of $4,000 You Pay $2,997)',
    bundlePrice: '$2,997',
    bundleUrl: 'https://www.fanbasis.com/agency-checkout/webbrain/jR30R',
    warning:
      'WARNING! There Are Only 5 Spots Available At This Price And Will Automatically Increase To $2,997 When These Spots Are Full…',
    stepsHeadline: 'Here’s What Happens Right After You Click The Buy Button',
    steps: [
      'Your spot will be automatically locked-in and reserved',
      'You’ll get an email confirmation with a special skype address to chat with me and my team personally',
      'Within 24 hrs, I’ll be in touch to schedule our first strategy session to begin planning our launch',
      'The launch will be scheduled within 30 days, so you’ll make you investment back and start banking profits in your PayPal accounts FASTER than another method (We set your paypal to process ALL the payment. 100%!!!)',
      'You get all the buyers leads from the launch so you can start doing affiliate promotions that put money in your pocket right after the launch - Your list is YOURS and you keep 100% of the profits'
    ],
    ctaLabel: '[Click The Link Below NOW To Reserve Your Spot With NO RISK]',
    ctaUrl: 'https://www.fanbasis.com/agency-checkout/webbrain/v23QX'
  },
  guarantee: {
    headline: 'Make Money Or Get A Refund(You Have NO RISK)',
    body: [
      'Although you should make 2X to 4X your investment back on your first launch AND have a buyers list that will make you money for months and even years to come by simply clicking \'SEND\'...',
      'If you don\'t make AT LEAST your investment back when we launch together, I\'ll send you a refund...',
      'This means there’s NO WAY for you to lose…'
    ],
    optionsHeadline: 'You Have A Couple Of Options At This Point',
    optionOneTitle: 'Option #1 -  Keep Buying Training Courses/Endless Software And Trying To Do All This On Your Own',
    optionOneBody: [
      'But how has that worked for you so far?',
      'Not good, right?…',
      'You’re wasting money..',
      'You’re wasting time…',
      'The year is almost over, and you’re probably not much further along with your online business than you were last year at this time…',
      'Don’t let another year pass you by…',
      'Look at this:$200 X 10 = $2,000',
      'Yet most people (probably including you) spend an average of $497 on the purchase of each launch daily. While you think you are only spending a small amount of money to buy these software that you don’t use, you’re actually throwing away a fortune when summed up together. So think about this critically and make a smart decision in your favor today! '
    ],
    optionTwoTitle: 'Option #2 -  Partner With Me To Launch Your Software Product And Guarantee Your Success!',
    optionTwoBody: [
      'You don’t need to watch any training videos - You’ll learn from the inside (if you want to)',
      'You don’t need to do any hard work - My team and I do all the work',
      'You don’t have to worry about traffic - I’ll leverage hundreds of affiliates to send a tidal wave of traffic to ensure our launch is profitable',
      'ALL the payments from the launch are processed through your paypal. That 100% profits goes to you! ',
      'You KEEP the buyers list from the launch to promote affiliate products and keep 100% of the profits',
      'You’re GUARANTEED to make a profit or you’ll get a refund…',
      'If you’re serious about making 2025 your best year ever, you need to jump on this before all the spots FILL up!'
    ],
    optionTwoCta: '[Click The Link Below NOW To Reserve Your Spot With NO RISK]',
    optionTwoCtaUrl: 'https://www.fanbasis.com/agency-checkout/webbrain/v23QX'
  },
  faqs: {
    headline: 'Frequently Asked Questions(If you’re not ready to click the buy button, PLEASE read these FAQs)',
    intro: 'Question: Is this offer going to position me as the software owner?',
    items: [
      {
        question: 'Question: Is this offer going to position me as the software owner?',
        answer:
          'Answer: Yes, you will be listed as the owner of the software, and I will be listed as the JV and Launch Manager. '
      },
      {
        question: 'Question: Is this offer for the purpose of building a buyers list?',
        answer:
          'Answer: The sole purpose is to help you jumpstart your own highly lucrative online business so you can start making guaranteed money online without any heavy lifting at your end… We’ll do everything for you until your paypal starts getting payment notifications. Of course, the long-term benefit for you beyond the initial launch profit is the buyers list you\'ll acquire from the launch that you can promote affiliate offers to and keep 100% of the profits.'
      },
      {
        question: 'Question: Do I need to become a spokesperson for the product?',
        answer:
          'Answer: No, you’ll be featured as the product creator in the JV invite page and on the sales pages.'
      },
      {
        question: 'Question: Would I need to appear on any videos?',
        answer: 'Answer: No, we handle everything for you and you get paid from launch and get the buyers list.'
      },
      {
        question: 'Question: What is a realistic amount of money I can expect from the launch?',
        answer:
          'Answer: 2X to 4X you invest today within the first 7 days of the launch and then the offer becomes evergreen and you can make daily income from evergreen launch sales and affiliate commissions from the buyers list you get.'
      },
      {
        question:
          'Question: What is a realistic timeline from the time I sign up for the offer through this link until we launch?',
        answer:
          'Answer: It takes about 14 days to get the product created and an extra 7 days to get the marketing materials all sorted. Then the launch takes place and the money goes directly into your PayPal account.'
      },
      {
        question: 'Question: What buyers list size can I expect from this?',
        answer:
          'Answer: It depends on how the launch goes, but you should expect a buyers list from 200 to 1,000+ buyers.'
      },
      {
        question: 'Question: Is there any risk?',
        answer:
          'Answer: No, I’m an expert at launching, and I have it down to an EXACT SCIENCE… There’s no doubt you will turn a profit, but if for some crazy reason you don\'t, you’re fully protected with my money guarantee. '
      },
      {
        question: 'Question: Do I own the software that’s created?',
        answer: 'Answer: Yes, we do all the work and you own the software and the buyers list from the launch.'
      },
      {
        question: 'Question: So... how do you make money?',
        answer:
          'Answer: I have a team in place, so that helps with the costs, plus I plan to promote your launch as an affiliate as well. I’ll make our profits from there, and of course I hope that you’ll provide a solid testimonial as the price on this will be MUCH HIGHER soon. This is a SURE THING for you when you get started now at the super low pricing…'
      }
    ]
  },
  finalCta: {
    headline:
      'Last Chance To Get In This Before The Price Goes Up…Remember: This Special Offer Is Limited To Just 5 Spots(And Those Spots Are Filling Up Fast)',
    reminder: '[Click The Link Below NOW To Reserve Your Spot Before Someone Else Does]',
    warning:
      'WARNING! Once The 5 Spots Fill Up, The Price Will Automatically Increase To $3,997 When These Spots Are Full…',
    ctaLabel: 'Get All Of This Right NOW For Just…',
    ctaUrl: 'https://www.fanbasis.com/agency-checkout/webbrain/v23QX'
  },
  footer: {
    title: 'Get All Of This Right NOW For Just…',
    subtitle:
      'WARNING! Once The 5 Spots Fill Up, The Price Will Automatically Increase To $3,997 When These Spots Are Full…',
    links: [
      {
        label: 'One Time Price - $1997',
        url: 'https://www.fanbasis.com/agency-checkout/webbrain/v23QX'
      },
      {
        label: '2X Split Payment - $1,197 X 2',
        url: 'https://www.fanbasis.com/agency-checkout/webbrain/gJ3nY'
      },
      {
        label:
          'For Very Serious Long Term Players Who Would Like To Have 2 Back-to-Back Launches With MeYou Can Sign Up For 2 Slots Here(Instead of $4,000 You Pay $2,997)',
        url: 'https://www.fanbasis.com/agency-checkout/webbrain/jR30R'
      },
      {
        label: 'WATCH THIS VIDEO NOW!!!',
        url: 'https://vimeo.com/1115160695?share=copy#t=0'
      }
    ],
    ps:
      'P.S Please, Please And Please, to avoid any issue kindly reach out to me IMMEDIATELY you pick up the offer so we can append one of the lucky 5 spots to your name. Hit me up on Teams: supremeweb01 '
  }
};
