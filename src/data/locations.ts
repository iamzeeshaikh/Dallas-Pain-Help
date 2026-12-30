export interface Location {
  slug: string;
  name: string;
  state: string;
  county: string;
  metaTitle: string;
  metaDescription: string;
  heroHeading: string;
  heroSubheading: string;
  intro: string;
  body: string;
  localFacts: string;
  nearbyLandmarks: string[];
  population: string;
  relatedLocations: string[];
  faq: { question: string; answer: string }[];
}

export const locations: Location[] = [
  {
    slug: 'dallas',
    name: 'Dallas',
    state: 'TX',
    county: 'Dallas County',
    metaTitle: 'Pain Management in Dallas, TX Explained | Dallas Pain Help',
    metaDescription: 'Pain management information for Dallas, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management in Dallas, TX',
    heroSubheading: 'General pain information for Dallas, and a free way to ask an independent provider to contact you.',
    intro: 'If you are looking for pain care in Dallas, this page explains where to start. Dallas Pain Help is an information and matching service. It is not a clinic, and it has no office in the city.',
    body: `Dallas runs from Uptown and Deep Ellum to Oak Cliff and Preston Hollow, and I-35E, I-30, US-75 and I-635 all meet around it. A long commute, a desk job, or lifting at work can each aggravate a sore back or neck. So can a sudden return to running on the Katy Trail after a week of sitting.

Dallas has many hospitals and specialist practices, including those around the Medical District, so ask how far the office is before you accept a visit. DART rail serves Deep Ellum, Mockingbird Station and the Medical District, which helps if you cannot drive after a procedure.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Dallas</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Uptown / Victory Park</td><td class="border border-slate-200 px-3 py-2">McKinney Avenue streetcar</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">East Dallas / Lakewood</td><td class="border border-slate-200 px-3 py-2">Close to White Rock Lake</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Oak Cliff / Bishop Arts</td><td class="border border-slate-200 px-3 py-2">South of the Trinity River, off I-35E</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">North Dallas / Preston Hollow</td><td class="border border-slate-200 px-3 py-2">Near I-635 and the Dallas North Tollway</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Medical District</td><td class="border border-slate-200 px-3 py-2">DART rail stop</td></tr>
</tbody>
</table>

**What to Read First**

Pain that starts in the neck and moves toward the shoulder is covered in our guide to [neck pain and its causes](/conditions/neck-pain/). If a physician has mentioned an injection for leg or back pain, read [how an epidural steroid injection works](/treatments/epidural-steroid-injection/) before the visit.

**How a Request From Dallas Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [send a free contact request](/request-appointment/) and put Dallas in the message.`,
    localFacts: 'Dallas is the largest city in Dallas County and the ninth-largest city in the United States, with a population of approximately 1.3 million.',
    nearbyLandmarks: ['Klyde Warren Park', 'White Rock Lake', 'NorthPark Center', 'The Katy Trail', 'AT&T Stadium (nearby Arlington)'],
    population: '1.3 million',
    relatedLocations: ['plano', 'irving', 'garland', 'richardson'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Dallas?', answer: 'No. It is an online information and matching service with no clinic or doctors in Dallas. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Dallas?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'Can I get to a Dallas pain appointment without a car?', answer: 'Often. DART rail and buses reach many parts of the city, including the Medical District. Ask the provider\'s office for the nearest stop, and ask whether you will need someone to go home with you after a procedure.' },
      { question: 'Which part of Dallas will the provider be in?', answer: 'We do not know until a provider takes up your request. Put your neighborhood in the message, and ask for the address before you agree to a visit.' },
      { question: 'Will insurance cover pain care near Dallas?', answer: 'It depends on your plan and the provider. Ask the provider\'s office which plans it takes, and ask your insurer about referrals and prior authorization.' },
      { question: 'What should I bring to a first visit?', answer: 'A photo ID, your insurance card, a list of medications, and reports or discs from any MRI, CT or X-ray. The provider\'s office will tell you if it needs anything else.' },
      { question: 'How do I check a physician\'s license in Texas?', answer: 'Search the name on the Texas Medical Board website. It shows whether the license is active and lists public board actions.' },
      { question: 'Are pain injections painful?', answer: 'Most are done with a local anesthetic, so people usually feel pressure or a brief sting. Ask the physician how the procedure is done and whether sedation is offered.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
    ],
  },
  {
    slug: 'plano',
    name: 'Plano',
    state: 'TX',
    county: 'Collin County',
    metaTitle: 'Pain Management in Plano, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Plano, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management Near Plano, TX',
    heroSubheading: 'General pain information for Plano, and a free way to ask an independent provider to contact you.',
    intro: 'Many people in Plano sit at a desk all day and then drive home on US-75 or the Dallas North Tollway. This page covers the pain topics that come up most in that kind of routine and explains how our matching service works.',
    body: `Offices line the Tollway around Legacy West, and long hours at a screen can strain the neck, shoulders and lower back. A weekend of hiking at Arbor Hills Nature Preserve or playing sport after five days of sitting can add an acute injury to an old ache.

Plano is in Collin County, north of Dallas. If you are offered an appointment in another city, check the drive at the time of day you would travel. The Tollway and US-75 are both slow at rush hour.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Plano</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Legacy West / Headquarters Drive</td><td class="border border-slate-200 px-3 py-2">Dallas North Tollway</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">West Plano / Willow Bend</td><td class="border border-slate-200 px-3 py-2">Dallas North Tollway and Park Boulevard</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">East Plano</td><td class="border border-slate-200 px-3 py-2">US-75 and DART rail</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Allen / Murphy</td><td class="border border-slate-200 px-3 py-2">Neighboring Collin County cities</td></tr>
</tbody>
</table>

**What to Read First**

Knee trouble after running or tennis is explained in our guide to [chronic knee pain](/conditions/knee-pain/). For neck or back pain that has not settled, a physician may suggest a test injection, and our page on [how nerve blocks are used](/treatments/nerve-block/) says what that means.

**How a Request From Plano Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [write to us through the contact form](/contact/) and put Plano in the message.`,
    localFacts: 'Plano is the largest city in Collin County with a population of approximately 290,000. Home to several Fortune 500 companies and regularly ranked among the safest and most livable cities in Texas.',
    nearbyLandmarks: ['Arbor Hills Nature Preserve', 'Legacy West', 'The Shops at Legacy', 'Haggard Park', 'Plano Balloon Festival grounds'],
    population: '290,000',
    relatedLocations: ['dallas', 'frisco', 'richardson', 'mckinney'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Plano?', answer: 'No. It is an online information and matching service with no clinic or doctors in Plano. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Plano?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'What is tech neck?', answer: 'It is a common name for neck and shoulder pain linked to looking down or forward at screens for long periods. Changing your setup and moving more often helps some people. See a health care provider if the pain lasts or spreads into an arm.' },
      { question: 'Could I be matched with a provider outside Plano?', answer: 'Yes. If a provider takes up your request, the office could be in Dallas or another nearby city. Say in the message how far you are able to travel.' },
      { question: 'What should I bring to a first visit?', answer: 'A photo ID, your insurance card, a list of medications, and reports or discs from any MRI, CT or X-ray. The provider\'s office will tell you if it needs anything else.' },
      { question: 'How do I check a physician\'s license in Texas?', answer: 'Search the name on the Texas Medical Board website. It shows whether the license is active and lists public board actions.' },
      { question: 'Are pain injections painful?', answer: 'Most are done with a local anesthetic, so people usually feel pressure or a brief sting. Ask the physician how the procedure is done and whether sedation is offered.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
      { question: 'Should I stop my blood thinner before an injection?', answer: 'Never stop it on your own. Tell the provider you take it, and follow the instructions of the doctor who prescribed it.' },
    ],
  },
  {
    slug: 'irving',
    name: 'Irving',
    state: 'TX',
    county: 'Dallas County',
    metaTitle: 'Pain Management in Irving, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Irving, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management in Irving, TX',
    heroSubheading: 'General pain information for Irving and Las Colinas, and a free contact request form.',
    intro: 'Irving includes the offices of Las Colinas and much of the work that goes on around DFW Airport. Both kinds of job can be hard on the body in different ways. This page points you to the right guides and explains what our matching service does.',
    body: `Loading, bending and overhead lifting put strain on the lower back and shoulders. Desk work in the Las Colinas towers is more likely to show up as a stiff neck or an ache between the shoulder blades. SH-114, SH-183 and I-635 add driving time to either.

If the pain began at work, tell your employer promptly and ask how the claim is handled. Texas workers' compensation has its own rules about which doctor you see. The Texas Division of Workers' Compensation publishes them, and we cannot advise on a claim.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Irving</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Las Colinas Urban Center</td><td class="border border-slate-200 px-3 py-2">SH-114 and Loop 12</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">DFW Airport area</td><td class="border border-slate-200 px-3 py-2">SH-183 and SH-114</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Valley Ranch</td><td class="border border-slate-200 px-3 py-2">I-635 and Belt Line Road</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">South Irving / Heritage District</td><td class="border border-slate-200 px-3 py-2">SH-183 and Irving Boulevard</td></tr>
</tbody>
</table>

**What to Read First**

Our guide to [chronic back pain](/conditions/back-pain/) covers causes, tests and warning signs. If an injection has been suggested for a disc problem, see [how an epidural steroid injection works](/treatments/epidural-steroid-injection/).

**How a Request From Irving Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [send a free contact request](/request-appointment/) and put Irving in the message.`,
    localFacts: 'Irving is a city of approximately 250,000 in Dallas County, home to the Las Colinas master-planned urban center and adjacent to Dallas/Fort Worth International Airport.',
    nearbyLandmarks: ['Las Colinas Urban Center', 'Lake Carolyn', 'Campion Trail', 'DFW International Airport', 'Toyota Music Factory'],
    population: '250,000',
    relatedLocations: ['dallas', 'grand-prairie', 'carrollton', 'arlington'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Irving?', answer: 'No. It is an online information and matching service with no clinic or doctors in Irving. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Irving?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'My pain started at work in Irving. Can you help with a claim?', answer: 'No. We are not a law firm, an insurer or a medical practice. Report the injury to your employer and check the Texas Division of Workers\' Compensation website for the rules on treating doctors.' },
      { question: 'I work shifts at the airport. When will someone call?', answer: 'Choose the best time to contact you in the form and mention your shifts in the message. We cannot promise that a provider will call at that time, or at all.' },
      { question: 'How do I check a physician\'s license in Texas?', answer: 'Search the name on the Texas Medical Board website. It shows whether the license is active and lists public board actions.' },
      { question: 'Are pain injections painful?', answer: 'Most are done with a local anesthetic, so people usually feel pressure or a brief sting. Ask the physician how the procedure is done and whether sedation is offered.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
      { question: 'Should I stop my blood thinner before an injection?', answer: 'Never stop it on your own. Tell the provider you take it, and follow the instructions of the doctor who prescribed it.' },
      { question: 'Does everyone with chronic pain need surgery?', answer: 'No. Physicians usually consider medication, physical therapy and less invasive procedures before surgery. Which one fits depends on the diagnosis.' },
    ],
  },
  {
    slug: 'arlington',
    name: 'Arlington',
    state: 'TX',
    county: 'Tarrant County',
    metaTitle: 'Pain Management in Arlington, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Arlington, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management in Arlington, TX',
    heroSubheading: 'General pain information for Arlington, and a free way to ask an independent provider to contact you.',
    intro: 'Arlington lies between Dallas and Fort Worth in Tarrant County. This page is for people there who want to understand their pain and ask to hear from a provider. We are a matching service with no office in Arlington.',
    body: `Event work around AT&T Stadium and Globe Life Field means hours of standing on hard floors, which can make sore knees, feet and backs worse. Students and staff at UT Arlington are more likely to notice neck, back or wrist pain after long spells at a laptop.

Most trips in Arlington are by car, on I-20, I-30 or SH-360. If a procedure is planned, ask beforehand whether you can drive yourself home. After sedation you will need another person to drive.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Arlington</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Entertainment District</td><td class="border border-slate-200 px-3 py-2">I-30, near AT&T Stadium</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">UT Arlington / central Arlington</td><td class="border border-slate-200 px-3 py-2">Cooper Street</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">North Arlington / Pantego</td><td class="border border-slate-200 px-3 py-2">SH-360 and I-30</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">South Arlington / Mansfield</td><td class="border border-slate-200 px-3 py-2">I-20 and US-287</td></tr>
</tbody>
</table>

**What to Read First**

Start with our guide to [chronic knee pain](/conditions/knee-pain/) if standing is what hurts. For back pain with leg pain, [how an epidural steroid injection works](/treatments/epidural-steroid-injection/) describes one treatment a specialist may discuss.

**How a Request From Arlington Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [write to us through the contact form](/contact/) and put Arlington in the message.`,
    localFacts: 'Arlington is the largest city in Tarrant County and the seventh-largest city in Texas, with approximately 400,000 residents. Home to AT&T Stadium and Globe Life Field.',
    nearbyLandmarks: ['AT&T Stadium', 'Globe Life Field', 'River Legacy Parks', 'Six Flags Over Texas', 'UT Arlington campus'],
    population: '400,000',
    relatedLocations: ['dallas', 'irving', 'grand-prairie', 'fort-worth'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Arlington?', answer: 'No. It is an online information and matching service with no clinic or doctors in Arlington. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Arlington?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'Could the provider be in Fort Worth instead of Dallas?', answer: 'It is possible that a provider is some distance away. Our matching is aimed at the Dallas area, so if you would rather stay in Tarrant County, say so in the message.' },
      { question: 'I stand all day at work. Why do my knees and back hurt?', answer: 'Long periods of standing load the knees, feet and lower back. Supportive shoes, breaks and changing position help some people. A health care provider can check whether something else is behind it.' },
      { question: 'Are pain injections painful?', answer: 'Most are done with a local anesthetic, so people usually feel pressure or a brief sting. Ask the physician how the procedure is done and whether sedation is offered.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
      { question: 'Should I stop my blood thinner before an injection?', answer: 'Never stop it on your own. Tell the provider you take it, and follow the instructions of the doctor who prescribed it.' },
      { question: 'Does everyone with chronic pain need surgery?', answer: 'No. Physicians usually consider medication, physical therapy and less invasive procedures before surgery. Which one fits depends on the diagnosis.' },
      { question: 'Which symptoms are an emergency?', answer: 'Call 911 for chest pain, sudden weakness on one side, or a neck injury that leaves you unable to move an arm or hand. Loss of bladder or bowel control with back pain also needs care right away.' },
    ],
  },
  {
    slug: 'frisco',
    name: 'Frisco',
    state: 'TX',
    county: 'Collin County',
    metaTitle: 'Pain Management in Frisco, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Frisco, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management Near Frisco, TX',
    heroSubheading: 'General pain information for Frisco, and a free way to ask an independent provider to contact you.',
    intro: 'Frisco is a sports town, with The Star, PGA Frisco and Toyota Stadium all inside the city. This page covers common injuries and long-running pain for active adults and explains how to ask an independent provider to contact you.',
    body: `Running, golf and gym training can irritate the knees, hips, shoulders and lower back, above all when someone does a lot more than usual. Pain that eases with a few days of rest is different from pain that keeps coming back in the same place.

Children and teenagers are a separate case. Their bones are still growing, so take a young athlete with lasting joint pain to a pediatrician first. Our form is meant for adults.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Frisco</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">The Star / Warren Parkway</td><td class="border border-slate-200 px-3 py-2">Dallas North Tollway</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">PGA Frisco / north Frisco</td><td class="border border-slate-200 px-3 py-2">US-380 and the Tollway</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Stonebriar</td><td class="border border-slate-200 px-3 py-2">SH-121 and Preston Road</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Prosper / Celina</td><td class="border border-slate-200 px-3 py-2">Neighboring cities to the north</td></tr>
</tbody>
</table>

**What to Read First**

Our guide to [chronic knee pain](/conditions/knee-pain/) explains the difference between a ligament, meniscus and arthritis problem. If back pain runs into the leg, read about [how an epidural steroid injection works](/treatments/epidural-steroid-injection/).

**How a Request From Frisco Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [send a free contact request](/request-appointment/) and put Frisco in the message.`,
    localFacts: 'Frisco is one of the fastest-growing cities in the United States with approximately 220,000+ residents. Home to The Star (Cowboys HQ), PGA of America, and a thriving technology sector.',
    nearbyLandmarks: ['The Star at Frisco (Cowboys HQ)', 'PGA Frisco', 'Toyota Stadium', 'Stonebriar Centre', 'Frisco Discovery Center'],
    population: '220,000+',
    relatedLocations: ['plano', 'mckinney', 'dallas', 'lewisville'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Frisco?', answer: 'No. It is an online information and matching service with no clinic or doctors in Frisco. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Frisco?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'Can I send a request for my child\'s sports injury?', answer: 'No, please use the form only for adults. For a child or teenager, start with their pediatrician, who can examine them and refer them to the right specialist.' },
      { question: 'How do I know if a golf or running injury needs a doctor?', answer: 'See a health care provider if you cannot put weight on the joint, if it looks misshapen, if there is a lot of swelling, or if the pain does not improve with rest.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
      { question: 'Should I stop my blood thinner before an injection?', answer: 'Never stop it on your own. Tell the provider you take it, and follow the instructions of the doctor who prescribed it.' },
      { question: 'Does everyone with chronic pain need surgery?', answer: 'No. Physicians usually consider medication, physical therapy and less invasive procedures before surgery. Which one fits depends on the diagnosis.' },
      { question: 'Which symptoms are an emergency?', answer: 'Call 911 for chest pain, sudden weakness on one side, or a neck injury that leaves you unable to move an arm or hand. Loss of bladder or bowel control with back pain also needs care right away.' },
      { question: 'Will insurance cover pain care near Frisco?', answer: 'It depends on your plan and the provider. Ask the provider\'s office which plans it takes, and ask your insurer about referrals and prior authorization.' },
    ],
  },
  {
    slug: 'garland',
    name: 'Garland',
    state: 'TX',
    county: 'Dallas County',
    metaTitle: 'Pain Management in Garland, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Garland, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management in Garland, TX',
    heroSubheading: 'General pain information for Garland, and a free way to ask an independent provider to contact you.',
    intro: 'Garland has long been a manufacturing city, and many people there lift, reach or kneel for a living. This page explains the kinds of pain that work can bring on and how our matching service handles a request.',
    body: `Repeated overhead reaching can irritate the shoulder. Lifting and twisting can strain the lower back, and kneeling is hard on the knees. Boating and fishing on Lake Ray Hubbard ask a lot of the same joints at the weekend.

DART's rail line serves downtown Garland, and I-635 and the President George Bush Turnpike cross the city. If you do not drive, ask the provider's office about transit before you book.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Garland</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Downtown Garland</td><td class="border border-slate-200 px-3 py-2">DART rail station</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Firewheel / north Garland</td><td class="border border-slate-200 px-3 py-2">President George Bush Turnpike</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Duck Creek / south Garland</td><td class="border border-slate-200 px-3 py-2">I-635 and Broadway Boulevard</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Rowlett / Sachse</td><td class="border border-slate-200 px-3 py-2">Neighboring cities to the east and north</td></tr>
</tbody>
</table>

**What to Read First**

If your arm hurts when you lift it, begin with our guide to [chronic shoulder pain](/conditions/shoulder-pain/). For pain from a disc in the lower back, see [how an epidural steroid injection works](/treatments/epidural-steroid-injection/).

**How a Request From Garland Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [write to us through the contact form](/contact/) and put Garland in the message.`,
    localFacts: 'Garland is a city of approximately 240,000 in Dallas County, known for its manufacturing sector, Lake Ray Hubbard frontage, and high ethnic diversity.',
    nearbyLandmarks: ['Lake Ray Hubbard', 'Firewheel Town Center', 'Duck Creek Trail', 'Granville Arts Center', 'DART Garland Station'],
    population: '240,000',
    relatedLocations: ['dallas', 'mesquite', 'richardson', 'plano'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Garland?', answer: 'No. It is an online information and matching service with no clinic or doctors in Garland. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Garland?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'I would like to speak to a provider in Spanish or Vietnamese. Is that possible?', answer: 'We cannot promise it, because each provider has its own staff. Write the language you prefer in the message, and ask the provider\'s office about an interpreter before the visit.' },
      { question: 'My shoulder hurts from overhead work. What should I do first?', answer: 'Rest it from the movement that hurts and see a health care provider if the pain lasts beyond a few weeks, if you cannot lift the arm, or if there was an injury. Crushing shoulder pain with shortness of breath is a 911 call.' },
      { question: 'Should I stop my blood thinner before an injection?', answer: 'Never stop it on your own. Tell the provider you take it, and follow the instructions of the doctor who prescribed it.' },
      { question: 'Does everyone with chronic pain need surgery?', answer: 'No. Physicians usually consider medication, physical therapy and less invasive procedures before surgery. Which one fits depends on the diagnosis.' },
      { question: 'Which symptoms are an emergency?', answer: 'Call 911 for chest pain, sudden weakness on one side, or a neck injury that leaves you unable to move an arm or hand. Loss of bladder or bowel control with back pain also needs care right away.' },
      { question: 'Will insurance cover pain care near Garland?', answer: 'It depends on your plan and the provider. Ask the provider\'s office which plans it takes, and ask your insurer about referrals and prior authorization.' },
      { question: 'What should I bring to a first visit?', answer: 'A photo ID, your insurance card, a list of medications, and reports or discs from any MRI, CT or X-ray. The provider\'s office will tell you if it needs anything else.' },
    ],
  },
  {
    slug: 'mesquite',
    name: 'Mesquite',
    state: 'TX',
    county: 'Dallas County',
    metaTitle: 'Pain Management in Mesquite, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Mesquite, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management in Mesquite, TX',
    heroSubheading: 'General pain information for Mesquite, and a free way to ask an independent provider to contact you.',
    intro: 'Mesquite is on the east side of Dallas County, with I-20, I-30, I-635 and US-80 all running through or beside it. This page is for people who drive, lift or ride for a living, or used to, and now have pain that will not go away.',
    body: `Long hours in a truck cab keep the lower back in one position. Warehouse work adds lifting and twisting. Riding and rodeo, which Mesquite is known for, bring falls and jarring that can injure the back, shoulders and knees.

It is easy to push through pain for months. A better rule is to get checked when it limits your sleep or your work, and right away if you notice weakness, numbness, or trouble with your bladder or bowels.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Mesquite</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">North Mesquite / Rodeo Center area</td><td class="border border-slate-200 px-3 py-2">I-635</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Town East</td><td class="border border-slate-200 px-3 py-2">I-635 and Town East Boulevard</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">South Mesquite</td><td class="border border-slate-200 px-3 py-2">I-20</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Sunnyvale / Balch Springs</td><td class="border border-slate-200 px-3 py-2">Neighboring cities</td></tr>
</tbody>
</table>

**What to Read First**

Read our guide to [chronic back pain](/conditions/back-pain/) first. If a physician has raised the idea of an injection, [how an epidural steroid injection works](/treatments/epidural-steroid-injection/) explains the steps and the recovery.

**How a Request From Mesquite Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [send a free contact request](/request-appointment/) and put Mesquite in the message.`,
    localFacts: 'Mesquite is a city of approximately 140,000 in Dallas County, known for the Mesquite Championship Rodeo and a strong manufacturing and logistics economy.',
    nearbyLandmarks: ['Mesquite Championship Rodeo', 'Palos Verdes Park', 'Mesquite Arts Center', 'Town East Mall', 'DART LBJ/Skillman Station (nearby)'],
    population: '140,000',
    relatedLocations: ['dallas', 'garland', 'grand-prairie', 'irving'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Mesquite?', answer: 'No. It is an online information and matching service with no clinic or doctors in Mesquite. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Mesquite?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'I drive a truck. What can I do about back pain on the road?', answer: 'Adjust the seat so your knees are level with or slightly below your hips, support the lower back, and get out to walk at each stop. See a health care provider if pain spreads down a leg or does not ease.' },
      { question: 'I fell from a horse and my back hurts. Should I use this form?', answer: 'Not first. Back pain after a severe fall needs a medical check right away. Go to an emergency room if you have weakness, numbness, or severe pain. Use the form later if you want a provider for ongoing pain.' },
      { question: 'Does everyone with chronic pain need surgery?', answer: 'No. Physicians usually consider medication, physical therapy and less invasive procedures before surgery. Which one fits depends on the diagnosis.' },
      { question: 'Which symptoms are an emergency?', answer: 'Call 911 for chest pain, sudden weakness on one side, or a neck injury that leaves you unable to move an arm or hand. Loss of bladder or bowel control with back pain also needs care right away.' },
      { question: 'Will insurance cover pain care near Mesquite?', answer: 'It depends on your plan and the provider. Ask the provider\'s office which plans it takes, and ask your insurer about referrals and prior authorization.' },
      { question: 'What should I bring to a first visit?', answer: 'A photo ID, your insurance card, a list of medications, and reports or discs from any MRI, CT or X-ray. The provider\'s office will tell you if it needs anything else.' },
      { question: 'How do I check a physician\'s license in Texas?', answer: 'Search the name on the Texas Medical Board website. It shows whether the license is active and lists public board actions.' },
    ],
  },
  {
    slug: 'richardson',
    name: 'Richardson',
    state: 'TX',
    county: 'Dallas County',
    metaTitle: 'Pain Management in Richardson, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Richardson, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management in Richardson, TX',
    heroSubheading: 'General pain information for Richardson, and a free way to ask an independent provider to contact you.',
    intro: 'Richardson is home to the Telecom Corridor and the University of Texas at Dallas, so a lot of its working day happens at a keyboard. This page explains what that can do to the neck, back and wrists, and how to ask a provider to contact you.',
    body: `Hours of typing with the head forward can leave the neck and upper back tight. Numb or tingling fingers may point to a nerve being squeezed at the wrist or in the neck, and it takes an examination to tell which.

US-75 runs through the city and DART rail follows it, so appointments in Dallas or Plano can be reached without driving. Students should ask what their health plan covers before they accept a visit.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Richardson</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Telecom Corridor</td><td class="border border-slate-200 px-3 py-2">US-75 and DART rail</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">UT Dallas</td><td class="border border-slate-200 px-3 py-2">Campbell Road and Floyd Road</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Canyon Creek</td><td class="border border-slate-200 px-3 py-2">West of US-75</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Garland / Plano</td><td class="border border-slate-200 px-3 py-2">Neighboring cities</td></tr>
</tbody>
</table>

**What to Read First**

Stiff, aching joints are covered in our guide to [arthritis joint pain](/conditions/arthritis/). If you have been told a disc is pressing on a nerve, see [how an epidural steroid injection works](/treatments/epidural-steroid-injection/).

**How a Request From Richardson Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [write to us through the contact form](/contact/) and put Richardson in the message.`,
    localFacts: 'Richardson is a city of approximately 120,000 at the northern edge of Dallas County, home to the Telecom Corridor tech hub and the University of Texas at Dallas.',
    nearbyLandmarks: ['UT Dallas campus', 'Telecom Corridor', 'Cottonwood Trail', 'Spring Creek Natural Area', 'Richardson Square Mall'],
    population: '120,000',
    relatedLocations: ['dallas', 'plano', 'garland', 'carrollton'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Richardson?', answer: 'No. It is an online information and matching service with no clinic or doctors in Richardson. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Richardson?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'I am a UT Dallas student. Will my student plan cover a pain provider?', answer: 'It depends on the plan. Check the member website or call the number on your card, and ask the provider\'s office whether it is in network before you agree to a visit.' },
      { question: 'My fingers go numb when I type. Which specialist do I need?', answer: 'Start with a primary care doctor, who can examine your wrist and neck and order nerve tests if needed. Our carpal tunnel guide explains how the diagnosis is made.' },
      { question: 'Which symptoms are an emergency?', answer: 'Call 911 for chest pain, sudden weakness on one side, or a neck injury that leaves you unable to move an arm or hand. Loss of bladder or bowel control with back pain also needs care right away.' },
      { question: 'Will insurance cover pain care near Richardson?', answer: 'It depends on your plan and the provider. Ask the provider\'s office which plans it takes, and ask your insurer about referrals and prior authorization.' },
      { question: 'What should I bring to a first visit?', answer: 'A photo ID, your insurance card, a list of medications, and reports or discs from any MRI, CT or X-ray. The provider\'s office will tell you if it needs anything else.' },
      { question: 'How do I check a physician\'s license in Texas?', answer: 'Search the name on the Texas Medical Board website. It shows whether the license is active and lists public board actions.' },
      { question: 'Are pain injections painful?', answer: 'Most are done with a local anesthetic, so people usually feel pressure or a brief sting. Ask the physician how the procedure is done and whether sedation is offered.' },
    ],
  },
  {
    slug: 'carrollton',
    name: 'Carrollton',
    state: 'TX',
    county: 'Dallas County',
    metaTitle: 'Pain Management in Carrollton, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Carrollton, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management in Carrollton, TX',
    heroSubheading: 'General pain information for Carrollton, and a free way to ask an independent provider to contact you.',
    intro: 'Carrollton touches Dallas, Denton and Collin counties, close to where I-35E meets the President George Bush Turnpike. This page covers common pain problems, the signs that should not wait, and what our matching service can and cannot do.',
    body: `A drive on I-35E at each end of a desk day means a lot of sitting, which can aggravate the lower back and neck. Stocking, loading and restaurant work lead to a different set of complaints, mostly in the shoulders, back and knees.

DART rail stops in downtown Carrollton, near the historic square. If you would prefer to speak Korean or Spanish, write that in your request and ask the provider's office about an interpreter.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Carrollton</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Old Town Carrollton</td><td class="border border-slate-200 px-3 py-2">DART rail station</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Josey Lane</td><td class="border border-slate-200 px-3 py-2">Between Belt Line Road and Frankford Road</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Indian Creek</td><td class="border border-slate-200 px-3 py-2">Northwest Carrollton</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Farmers Branch / Addison</td><td class="border border-slate-200 px-3 py-2">Neighboring cities</td></tr>
</tbody>
</table>

**What to Read First**

For stiffness or pain that spreads from the neck, read our guide to [chronic neck pain](/conditions/neck-pain/). If someone has recommended platelet injections for a knee or shoulder, see [what PRP therapy involves](/treatments/regenerative-prp-therapy/), including why insurers rarely pay for it.

**Shoulder and Knee Pain: When Not to Wait for an Appointment**

Some shoulder and knee symptoms need attention sooner than a routine visit. The signs below come from MedlinePlus, the National Library of Medicine's patient site, in its pages on [shoulder pain](https://medlineplus.gov/ency/article/003171.htm) and [knee pain](https://medlineplus.gov/ency/article/003187.htm).

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Shoulder and knee signs listed by MedlinePlus</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Joint</th><th class="border border-slate-200 px-3 py-2 text-left">What you notice</th><th class="border border-slate-200 px-3 py-2 text-left">What MedlinePlus advises</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2">Shoulder</td><td class="border border-slate-200 px-3 py-2">Sudden crushing pain or pressure, especially with shortness of breath, sweating or dizziness</td><td class="border border-slate-200 px-3 py-2">Call 911</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2">Shoulder</td><td class="border border-slate-200 px-3 py-2">Severe injury with marked pain, swelling, bruising or bleeding</td><td class="border border-slate-200 px-3 py-2">Go to the emergency room</td></tr>
<tr><td class="border border-slate-200 px-3 py-2">Shoulder</td><td class="border border-slate-200 px-3 py-2">Fever, swelling or redness, or pain beyond 2 to 4 weeks of home treatment</td><td class="border border-slate-200 px-3 py-2">Contact a health care provider</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2">Knee</td><td class="border border-slate-200 px-3 py-2">You cannot put weight on it, or it looks misshapen</td><td class="border border-slate-200 px-3 py-2">Contact a health care provider</td></tr>
<tr><td class="border border-slate-200 px-3 py-2">Knee</td><td class="border border-slate-200 px-3 py-2">Fever, redness or warmth around the joint, or a lot of swelling</td><td class="border border-slate-200 px-3 py-2">Contact a health care provider</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2">Knee</td><td class="border border-slate-200 px-3 py-2">Pain, swelling, numbness or bluish color in the calf below it</td><td class="border border-slate-200 px-3 py-2">Contact a health care provider</td></tr>
<tr><td class="border border-slate-200 px-3 py-2">Knee</td><td class="border border-slate-200 px-3 py-2">Still painful after 3 days of home treatment</td><td class="border border-slate-200 px-3 py-2">Contact a health care provider</td></tr>
</tbody>
</table>

If none of those apply, our page on [shoulder pain causes and treatment options](/conditions/shoulder-pain/) explains the common diagnoses in more detail.

**How a Request From Carrollton Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [send a free contact request](/request-appointment/) and put Carrollton in the message.`,
    localFacts: 'Carrollton is a city of approximately 135,000 at the intersection of Dallas, Denton, and Collin counties, with a significant Korean-American community and diverse economy.',
    nearbyLandmarks: ['McInnish Sports Complex', 'A.W. Perry Homestead Museum', 'Old Town Carrollton Square', 'Elm Fork Athletic Complex', 'DART Carrollton Station'],
    population: '135,000',
    relatedLocations: ['dallas', 'irving', 'lewisville', 'plano'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Carrollton?', answer: 'No. It is an online information and matching service with no clinic or doctors in Carrollton. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Carrollton?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'Is Dallas Pain Help located in Carrollton?', answer: 'No. We have no office in Carrollton or anywhere else. We are an online service, and any visit would be at an independent provider\'s own office.' },
      { question: 'Which shoulder or knee symptoms should not wait?', answer: 'Call 911 for sudden crushing shoulder pain with shortness of breath, sweating or dizziness. Contact a health care provider if a knee cannot take your weight or looks misshapen. The table on this page lists more.' },
      { question: 'Will insurance cover pain care near Carrollton?', answer: 'It depends on your plan and the provider. Ask the provider\'s office which plans it takes, and ask your insurer about referrals and prior authorization.' },
      { question: 'What should I bring to a first visit?', answer: 'A photo ID, your insurance card, a list of medications, and reports or discs from any MRI, CT or X-ray. The provider\'s office will tell you if it needs anything else.' },
      { question: 'How do I check a physician\'s license in Texas?', answer: 'Search the name on the Texas Medical Board website. It shows whether the license is active and lists public board actions.' },
      { question: 'Are pain injections painful?', answer: 'Most are done with a local anesthetic, so people usually feel pressure or a brief sting. Ask the physician how the procedure is done and whether sedation is offered.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
    ],
  },
  {
    slug: 'mckinney',
    name: 'McKinney',
    state: 'TX',
    county: 'Collin County',
    metaTitle: 'Pain Management in McKinney, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for McKinney, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management Near McKinney, TX',
    heroSubheading: 'General pain information for McKinney, and a free way to ask an independent provider to contact you.',
    intro: 'McKinney is the county seat of Collin County, about thirty miles north of downtown Dallas on US-75. This page is for residents who want plain information about pain and a simple way to ask a provider to get in touch.',
    body: `Trail running at Towne Lake, pickleball, golf and riding are all good for you until something starts to hurt and keeps hurting. The knees and shoulders tend to complain first. A long drive south on US-75 is harder on the lower back.

Distance matters here. A provider near downtown Dallas may be an hour away in traffic, and treatment can take several visits. Say in your message how far you can travel.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around McKinney</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Historic Downtown McKinney</td><td class="border border-slate-200 px-3 py-2">SH-5</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Craig Ranch</td><td class="border border-slate-200 px-3 py-2">SH-121</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Stonebridge Ranch</td><td class="border border-slate-200 px-3 py-2">US-380 and Virginia Parkway</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Fairview / Allen</td><td class="border border-slate-200 px-3 py-2">Neighboring cities to the south</td></tr>
</tbody>
</table>

**What to Read First**

Our guide to [chronic knee pain](/conditions/knee-pain/) explains how the cause is found. If platelet injections have been suggested, [what PRP therapy involves](/treatments/regenerative-prp-therapy/) sets out what is and is not known.

**How a Request From McKinney Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [send a free contact request](/request-appointment/) and put McKinney in the message.`,
    localFacts: 'McKinney is the county seat of Collin County with nearly 200,000 residents. Repeatedly ranked among the best places to live in America and one of the fastest-growing cities in the United States.',
    nearbyLandmarks: ['Historic Downtown McKinney', 'Heard Natural Science Museum', 'Towne Lake Recreation Area', 'Craig Ranch Regional Park', 'Texas Health Presbyterian McKinney'],
    population: '200,000',
    relatedLocations: ['plano', 'frisco', 'dallas', 'garland'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in McKinney?', answer: 'No. It is an online information and matching service with no clinic or doctors in McKinney. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from McKinney?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'Will I have to drive to Dallas from McKinney?', answer: 'Possibly. We cannot say where a provider\'s office will be. Give your city in the message and ask about the location before you agree to anything.' },
      { question: 'Is knee pain from running a sign of arthritis?', answer: 'Not always. Overuse, a tendon problem or a meniscus tear can also cause it. A health care provider can examine the knee and decide whether an X-ray or MRI is needed.' },
      { question: 'What should I bring to a first visit?', answer: 'A photo ID, your insurance card, a list of medications, and reports or discs from any MRI, CT or X-ray. The provider\'s office will tell you if it needs anything else.' },
      { question: 'How do I check a physician\'s license in Texas?', answer: 'Search the name on the Texas Medical Board website. It shows whether the license is active and lists public board actions.' },
      { question: 'Are pain injections painful?', answer: 'Most are done with a local anesthetic, so people usually feel pressure or a brief sting. Ask the physician how the procedure is done and whether sedation is offered.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
      { question: 'Should I stop my blood thinner before an injection?', answer: 'Never stop it on your own. Tell the provider you take it, and follow the instructions of the doctor who prescribed it.' },
    ],
  },
  {
    slug: 'grand-prairie',
    name: 'Grand Prairie',
    state: 'TX',
    county: 'Dallas County',
    metaTitle: 'Pain Management in Grand Prairie, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Grand Prairie, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management in Grand Prairie, TX',
    heroSubheading: 'General pain information for Grand Prairie, and a free way to ask an independent provider to contact you.',
    intro: 'Grand Prairie stretches from I-30 down to Joe Pool Lake, midway between Dallas and Fort Worth. This page explains common work and activity injuries and what happens if you ask us to pass on a request.',
    body: `Aerospace and warehouse jobs involve repeated reaching, kneeling, lifting and walking on concrete. Any of those can turn a small strain into a lasting one if it never gets a chance to heal. Water sports and cycling around Joe Pool Lake use the same shoulders and knees.

SH-360, SH-161 and I-20 make both Dallas and Arlington reachable, so an appointment on either side may suit you. For an injury at work, tell your employer promptly and check the rules of your workers' compensation plan before choosing a doctor.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Grand Prairie</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">North Grand Prairie</td><td class="border border-slate-200 px-3 py-2">SH-183 and SH-161</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Lone Star Park area</td><td class="border border-slate-200 px-3 py-2">I-30 and Belt Line Road</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">South Grand Prairie / Joe Pool Lake</td><td class="border border-slate-200 px-3 py-2">I-20 and SH-360</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Cedar Hill / Mansfield</td><td class="border border-slate-200 px-3 py-2">Neighboring cities</td></tr>
</tbody>
</table>

**What to Read First**

Our guide to [chronic back pain](/conditions/back-pain/) is the best place to begin. For pain that shoots into the leg, read [how an epidural steroid injection works](/treatments/epidural-steroid-injection/).

**How a Request From Grand Prairie Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [write to us through the contact form](/contact/) and put Grand Prairie in the message.`,
    localFacts: 'Grand Prairie spans Dallas, Tarrant, and Ellis counties with approximately 200,000 residents. Home to Epic Waters, Lone Star Park, and a major logistics and manufacturing economy.',
    nearbyLandmarks: ['Epic Waters Indoor Waterpark', 'Lone Star Park at Grand Prairie', 'Joe Pool Lake', 'Lynn Creek Marina', 'Grand Prairie Premium Outlets'],
    population: '200,000',
    relatedLocations: ['dallas', 'arlington', 'irving', 'mesquite'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Grand Prairie?', answer: 'No. It is an online information and matching service with no clinic or doctors in Grand Prairie. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Grand Prairie?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'Can I ask for a provider who speaks Spanish?', answer: 'Yes, write it in the message. We cannot promise one, so ask the provider\'s office about Spanish-speaking staff or an interpreter before the visit.' },
      { question: 'I hurt my back at a warehouse job. What comes first?', answer: 'Get medical care, tell your employer promptly, and ask which doctors you may see under the company\'s plan. Go to an emergency room for leg weakness, numbness around the groin, or loss of bladder or bowel control.' },
      { question: 'How do I check a physician\'s license in Texas?', answer: 'Search the name on the Texas Medical Board website. It shows whether the license is active and lists public board actions.' },
      { question: 'Are pain injections painful?', answer: 'Most are done with a local anesthetic, so people usually feel pressure or a brief sting. Ask the physician how the procedure is done and whether sedation is offered.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
      { question: 'Should I stop my blood thinner before an injection?', answer: 'Never stop it on your own. Tell the provider you take it, and follow the instructions of the doctor who prescribed it.' },
      { question: 'Does everyone with chronic pain need surgery?', answer: 'No. Physicians usually consider medication, physical therapy and less invasive procedures before surgery. Which one fits depends on the diagnosis.' },
    ],
  },
  {
    slug: 'denton',
    name: 'Denton',
    state: 'TX',
    county: 'Denton County',
    metaTitle: 'Pain Management in Denton, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Denton, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management Near Denton, TX',
    heroSubheading: 'General pain information for Denton, and a free way to ask an independent provider to contact you.',
    intro: 'Denton is a university city at the northern end of the Metroplex, where I-35E and I-35W join. This page gives students, drivers and long-time residents a starting point for understanding pain and asking a provider to contact them.',
    body: `Long study sessions can leave the neck and back sore, and musicians often feel it in the hands, wrists and shoulders. Professional drivers sit for hours with road vibration, which is a known strain on the lower back.

Denton is roughly forty miles from downtown Dallas. The A-train links it to Lewisville and to DART rail at Trinity Mills. If you can only travel within Denton County, say so in the message.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Denton</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">UNT / TWU area</td><td class="border border-slate-200 px-3 py-2">I-35E</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Denton Square</td><td class="border border-slate-200 px-3 py-2">Downtown Denton</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Rayzor Ranch</td><td class="border border-slate-200 px-3 py-2">US-380 and I-35</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Sanger / Pilot Point</td><td class="border border-slate-200 px-3 py-2">Towns to the north</td></tr>
</tbody>
</table>

**What to Read First**

Our guide to [chronic back pain](/conditions/back-pain/) covers causes and treatment in detail. If an injection has been suggested, [how an epidural steroid injection works](/treatments/epidural-steroid-injection/) explains it step by step.

**Back and Neck Pain: Signs That Need Care Sooner**

Some symptoms should not wait for a scheduled visit anywhere. MedlinePlus lists these in its guides to [acute low back pain](https://medlineplus.gov/ency/article/007425.htm) and [neck pain](https://medlineplus.gov/ency/article/003025.htm).

- Get emergency care for a fever and headache with a neck too stiff to bring your chin to your chest
- Get emergency care for neck pain with signs of a heart attack, such as shortness of breath, sweating, or arm or jaw pain
- Call 911 if you cannot move an arm or hand after a fall, blow or injury to the neck
- Contact a provider right away if you lose control of urine or stool
- Contact a provider right away for back pain with weakness or numbness in the buttocks, thigh, leg or pelvis
- Contact a provider right away for back pain after a severe fall or blow, or with an unexplained fever

For neck pain without these signs, MedlinePlus suggests contacting a provider if it has not eased after a week of self-care. The [neck pain page](/conditions/neck-pain/) covers the usual causes.

**How a Request From Denton Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [send a free contact request](/request-appointment/) and put Denton in the message.`,
    localFacts: 'Denton is a college town of approximately 130,000+ in Denton County, home to University of North Texas, Texas Woman\'s University, and a nationally recognized arts scene.',
    nearbyLandmarks: ['University of North Texas', 'Texas Woman\'s University', 'Denton Arts & Jazz Festival grounds', 'Lake Lewisville', 'Denton Square'],
    population: '130,000+',
    relatedLocations: ['lewisville', 'carrollton', 'frisco', 'dallas'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Denton?', answer: 'No. It is an online information and matching service with no clinic or doctors in Denton. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Denton?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'I am a student in Denton. Should I try campus health first?', answer: 'Usually, yes. A campus health center can examine you, treat common strains and refer you if you need a specialist. Ask your health plan what a specialist visit would cost.' },
      { question: 'My wrists hurt from playing an instrument. Is that something to get checked?', answer: 'Yes, if it lasts or comes with numbness or weakness. A health care provider can look for tendon or nerve problems. Resting from the movement that hurts is a sensible first step.' },
      { question: 'Are pain injections painful?', answer: 'Most are done with a local anesthetic, so people usually feel pressure or a brief sting. Ask the physician how the procedure is done and whether sedation is offered.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
      { question: 'Should I stop my blood thinner before an injection?', answer: 'Never stop it on your own. Tell the provider you take it, and follow the instructions of the doctor who prescribed it.' },
      { question: 'Does everyone with chronic pain need surgery?', answer: 'No. Physicians usually consider medication, physical therapy and less invasive procedures before surgery. Which one fits depends on the diagnosis.' },
      { question: 'Which symptoms are an emergency?', answer: 'Call 911 for chest pain, sudden weakness on one side, or a neck injury that leaves you unable to move an arm or hand. Loss of bladder or bowel control with back pain also needs care right away.' },
    ],
  },
  {
    slug: 'lewisville',
    name: 'Lewisville',
    state: 'TX',
    county: 'Denton County',
    metaTitle: 'Pain Management in Lewisville, TX | Dallas Pain Help',
    metaDescription: 'Pain management information for Lewisville, TX: common causes, warning signs, and a free form to ask an independent Dallas-area provider to contact you.',
    heroHeading: 'Pain Management in Lewisville, TX',
    heroSubheading: 'General pain information for Lewisville, and a free way to ask an independent provider to contact you.',
    intro: 'Lewisville sits beside Lewisville Lake, with I-35E and SH-121 running through it. This page covers the pain that boating, bedside nursing and long commutes can cause, and explains how a contact request works.',
    body: `Tow sports pull hard on the shoulders, and a rough ride on the water jolts the spine. Nurses and care staff strain their backs lifting and turning patients. Commuters on I-35E may simply notice that the back stiffens by the time they get home.

The A-train runs from Lewisville south to DART rail at Trinity Mills and north to Denton. That gives you a wider choice of offices if you do not want to drive.

<table class="w-full text-sm border-collapse my-6">
<caption class="text-left font-semibold text-slate-700 mb-2">Areas in and around Lewisville</caption>
<thead><tr class="bg-teal-50"><th class="border border-slate-200 px-3 py-2 text-left">Area</th><th class="border border-slate-200 px-3 py-2 text-left">Main route or landmark</th></tr></thead>
<tbody>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Lewisville Lake</td><td class="border border-slate-200 px-3 py-2">I-35E and Lake Park Road</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Old Town Lewisville</td><td class="border border-slate-200 px-3 py-2">A-train station</td></tr>
<tr><td class="border border-slate-200 px-3 py-2 font-medium">Vista Ridge</td><td class="border border-slate-200 px-3 py-2">I-35E and SH-121</td></tr>
<tr class="bg-slate-50"><td class="border border-slate-200 px-3 py-2 font-medium">Flower Mound / Highland Village</td><td class="border border-slate-200 px-3 py-2">Neighboring Denton County cities</td></tr>
</tbody>
</table>

**What to Read First**

Start with our guide to [chronic shoulder pain](/conditions/shoulder-pain/) if lifting your arm hurts. If platelet injections come up, read [what PRP therapy involves](/treatments/regenerative-prp-therapy/) before you pay for them.

**How a Request From Lewisville Works**

- You send your name, a phone number and the type of pain
- We try to pass the request to an independent pain provider in the Dallas area
- The provider may contact you, and you decide whether to book
- Fees, insurance and treatment are between you and the provider

We cannot promise a match, and we may be paid by a provider for the introduction. To begin, [write to us through the contact form](/contact/) and put Lewisville in the message.`,
    localFacts: 'Lewisville is a city of approximately 110,000 in Denton County, known for Lake Lewisville State Park and its central DFW location at the intersection of I-35E and SH-121.',
    nearbyLandmarks: ['Lake Lewisville State Park', 'Vista Ridge Mall', 'Medical City Lewisville', 'Lewisville Lake Environmental Learning Area', 'DART Trinity Mills Station (nearby)'],
    population: '110,000',
    relatedLocations: ['denton', 'carrollton', 'frisco', 'dallas'],
    faq: [
      { question: 'Is Dallas Pain Help a pain clinic in Lewisville?', answer: 'No. It is an online information and matching service with no clinic or doctors in Lewisville. Treatment, if you go ahead, is given by an independent provider at their own office.' },
      { question: 'What happens after I send a request from Lewisville?', answer: 'We read it and try to pass it to an independent pain provider in the Dallas area, who may then contact you. There may not be a match, and we cannot say how soon you would hear.' },
      { question: 'Does the service cost anything?', answer: 'It is free to send a request. We may be paid by a provider for the introduction, and the provider charges its own fees for care.' },
      { question: 'I hurt my shoulder wakeboarding. When should I see someone?', answer: 'Go to an emergency room for severe pain, marked swelling or a shoulder that looks out of place. Otherwise see a health care provider if you cannot lift the arm or if it still hurts after a few weeks.' },
      { question: 'I am a nurse with back pain. Is this the right place to ask?', answer: 'Report it to your employer first if it started at work, since their plan may decide which doctor you see. You can use our form if you want an independent provider to contact you about ongoing pain.' },
      { question: 'Do I need an MRI before I see a pain specialist?', answer: 'Not always. A physician decides after examining you. If you already have images, take the report and the disc with you.' },
      { question: 'Should I stop my blood thinner before an injection?', answer: 'Never stop it on your own. Tell the provider you take it, and follow the instructions of the doctor who prescribed it.' },
      { question: 'Does everyone with chronic pain need surgery?', answer: 'No. Physicians usually consider medication, physical therapy and less invasive procedures before surgery. Which one fits depends on the diagnosis.' },
      { question: 'Which symptoms are an emergency?', answer: 'Call 911 for chest pain, sudden weakness on one side, or a neck injury that leaves you unable to move an arm or hand. Loss of bladder or bowel control with back pain also needs care right away.' },
      { question: 'Will insurance cover pain care near Lewisville?', answer: 'It depends on your plan and the provider. Ask the provider\'s office which plans it takes, and ask your insurer about referrals and prior authorization.' },
    ],
  },
];
