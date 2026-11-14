import {
  CyberTypeCard,
  ImpactCategory,
  ImpactScenario,
  WarningSignItem,
  ActionStep,
  SimulatorScenario,
  QuizQuestion,
  CitizenPrinciple,
  SafetyToolkitItem,
  MythFactItem,
  VerifiedStat,
  HelplineResource
} from './types';

export const CYBER_TYPES: CyberTypeCard[] = [
  {
    id: 'hurtful-messages',
    title: 'Hurtful & Hostile Messages',
    shortDesc: 'Repeatedly sending cruel, harassing, or intimidating direct messages and comments.',
    fullDesc: 'Involves deliberate, repeated hostility sent via private messaging (DMs), group threads, or public comments. The intent is to intimidate, diminish self-worth, or make the recipient feel constantly unsafe and distressed.',
    iconName: 'MessageSquareWarning',
    tag: 'Direct Harassment',
    example: 'Receiving dozens of repeated DMs every evening telling a student they are unwanted, ugly, or should drop out of a project team.',
    counterAction: 'Do not respond in anger. Take full uncropped screenshots with timestamps and account handles, mute notifications, and report the account.'
  },
  {
    id: 'online-exclusion',
    title: 'Deliberate Online Exclusion',
    shortDesc: 'Intentionally isolating someone from social gaming lobbies, study groups, or communal chat rooms.',
    fullDesc: 'Social isolation weaponized through digital channels. Peers create secondary private servers, remove a specific classmate from collaborative study groups, or organize digital activities while intentionally blocking them out.',
    iconName: 'UserMinus',
    tag: 'Relational Isolation',
    example: 'Creating a new gaming Discord squad excluding one regular friend, followed by posting screenshots in public group chats to show they were excluded.',
    counterAction: 'Reach out to trusted friends outside that specific circle. Remember your value is not defined by exclusionary group behavior.'
  },
  {
    id: 'fake-profiles',
    title: 'Impersonation & Fake Profiles',
    shortDesc: 'Creating deceptive accounts posing as another individual to damage their standing or relationships.',
    fullDesc: 'Perpetrators create social media handles using another person’s real name, photograph, and personal details to post offensive remarks, message other students maliciously, or spread deceptive lies under their identity.',
    iconName: 'UserX',
    tag: 'Deceptive Identity',
    example: 'An anonymous account created on Instagram using Maya’s sports team portrait, sending offensive slurs to other teammates to get her suspended.',
    counterAction: 'Report the profile directly using the platform’s "Impersonating Someone I Know" option, notify school administration, and ask trusted peers to report the clone.'
  },
  {
    id: 'private-sharing',
    title: 'Unauthorized Content Sharing (Doxxing / Leaks)',
    shortDesc: 'Distributing someone’s personal photos, private messages, or contact details without consent.',
    fullDesc: 'Sharing private discussions, candid private photos, home addresses, or phone numbers without the owner’s consent. Violates privacy and exposes the targeted person to wider offline or online harassment.',
    iconName: 'Share2',
    tag: 'Privacy Violation',
    example: 'Forwarding a student’s vulnerable journal excerpt or private FaceTime screenshot into a school-wide group chat without their permission.',
    counterAction: 'Document the origin and message chain immediately. Contact platform moderators to remove non-consensual media, and alert school counselors.'
  },
  {
    id: 'online-rumours',
    title: 'Viral Online Rumours & Gossip',
    shortDesc: 'Spreading manufactured falsehoods, fabricated screenshots, or defamatory gossip across digital circles.',
    fullDesc: 'Digital technology allows manufactured rumours and altered screenshots to circulate across hundreds of peers within minutes. Even when disproven, the digital footprint can cause lingering reputational and emotional distress.',
    iconName: 'Megaphone',
    tag: 'Defamation',
    example: 'Circulating an edited text conversation falsely showing a student mocking their best friend, causing widespread classroom hostility.',
    counterAction: 'Do not repost or engage in defensive flame wars. Have a trusted teacher or mediator clarify facts in a safe, moderated environment.'
  },
  {
    id: 'public-humiliation',
    title: 'Public Humiliation & Dogpiling',
    shortDesc: 'Coordinating group attacks, mocking video clips, or comment raids intended to demean a targeted peer.',
    fullDesc: 'Occurs when multiple individuals gang up on a user across social media comment sections, quote tweets, or gaming chat channels, overwhelming them with mocking memes, insults, and harassment.',
    iconName: 'Users',
    tag: 'Coordinated Raids',
    example: 'Flooding a classmate’s presentation clip on TikTok with hundreds of coordinated laughing emojis and cruel remarks about their voice.',
    counterAction: 'Turn off public comments temporarily or restrict post visibility to approved close friends, and log off while moderators review reported accounts.'
  }
];

export const IMPACT_CATEGORIES: ImpactCategory[] = [
  {
    id: 'emotional',
    title: 'Emotional & Psychological Impact',
    subtitle: 'The internal emotional toll on mental well-being and sense of safety.',
    points: [
      'Heightened anxiety, feelings of dread whenever notification sounds ring',
      'Persistent sadness, loss of self-esteem, feeling devalued or unliked',
      'Deep sense of helplessness and isolation when harassment feels inescapable',
      'Hypervigilance and fear that online attacks will spill into the physical classroom'
    ],
    quote: '"You feel like there is no sanctuary. Even in your bedroom at night, the phone vibrates with cruelty."'
  },
  {
    id: 'social',
    title: 'Social & Interpersonal Impact',
    subtitle: 'Disruption of friendships, social belonging, and trust in peer groups.',
    points: [
      'Gradual withdrawal from friend groups out of fear of further mockery',
      'Losing trust in classmates and wondering who may be behind anonymous accounts',
      'Reluctance to join clubs, sports teams, or school extracurricular activities',
      'Feeling stigmatized or abandoned when bystanders remain silent'
    ],
    quote: '"The hardest part was watching people who were supposed to be my friends just hit "like" on hurtful posts."'
  },
  {
    id: 'academic',
    title: 'Academic & School Performance',
    subtitle: 'The cognitive drain on focus, learning, and school participation.',
    points: [
      'Severe difficulty concentrating on lectures, reading, and homework tasks',
      'Declining test scores and delayed assignments caused by chronic stress',
      'Reluctance to speak up or participate in class discussions for fear of attention',
      'School absenteeism: feigning physical illness to avoid facing bullies in hallways'
    ],
    quote: '"My mind was so consumed thinking about what was being said online that I couldn’t absorb a single math formula."'
  },
  {
    id: 'digital',
    title: 'Digital & Behavioral Well-being',
    subtitle: 'Loss of digital autonomy, creative expression, and healthy habits.',
    points: [
      'Paranoia around personal privacy, leading to complete digital erasure',
      'Sleep deprivation from late-night doomscrolling and checking for new attacks',
      'Hesitation to share creative work, art, or genuine personal opinions online',
      'Adopting defensive or cynical online habits that hinder positive digital participation'
    ],
    quote: '"I deleted every project I had spent months making because a few accounts decided to ridicule it."'
  }
];

export const IMPACT_SCENARIOS: ImpactScenario[] = [
  {
    id: 'presentation-video',
    title: 'Mocking a Class Presentation',
    triggerMessage: '"Look how awkward they sound in this science presentation lmao. Zero charisma."',
    context: 'A 5-second video clip of Leo stuttering during his biology presentation was secretly recorded and posted to a 40-member class snap story.',
    impacts: {
      immediate: 'Leo feels a sudden rush of humiliation, stomach cramps, and refuses to open his phone during evening study time.',
      oneWeek: 'He skips two biology lab sessions, keeps his head down during lectures, and begins doubting his ability to speak in public.',
      oneMonth: 'Without intervention, Leo avoids all group projects, his science grade drops, and he feels alienated from his tablemates.'
    },
    interventionOutcome: 'A classmate privately texts Leo: "Hey, your science ideas were actually super solid. Don’t mind that clip." That classmate also asks the poster to take the video down. The poster deletes it, and Leo regains confidence knowing peers supported him.'
  },
  {
    id: 'group-exclusion',
    title: 'Exclusion from Weekend Gathering',
    triggerMessage: '"Everyone is in this party group except Sarah. Make sure nobody invites her."',
    context: 'A group of students creates a birthday celebration chat and explicitly discusses Sarah while sharing photos where she is cropped out.',
    impacts: {
      immediate: 'Sarah sees the post tags and realizes she was deliberately left out. She feels a deep sting of rejection and confusion.',
      oneWeek: 'She assumes all her peers secretly dislike her and stops sitting at her usual lunch table, eating alone in the library.',
      oneMonth: 'She becomes anxious before school every morning and stops participating in track-and-field practice.'
    },
    interventionOutcome: 'Another friend, Liam, notices Sarah sitting alone, joins her at lunch, and invites her to work on a weekend art project together. Knowing she has authentic allies breaks the cycle of isolation.'
  },
  {
    id: 'anonymous-rumour',
    title: 'Anonymous Confession Board Rumour',
    triggerMessage: '"Did you know Alex cheated on the history midterm? Classic fake student."',
    context: 'An anonymous school "confession" page receives a fabricated submission claiming Alex stole exam answers.',
    impacts: {
      immediate: 'Alex receives questioning texts from classmates and feels sick with worry about their academic integrity being slandered.',
      oneWeek: 'Classmates whisper when Alex walks by; the history teacher asks Alex to come in for an uncomfortable discussion.',
      oneMonth: 'The false allegation lingers, causing Alex chronic sleep loss and panic attacks before every exam.'
    },
    interventionOutcome: 'Alex’s parents and homeroom teacher report the confession page to the platform for defamation. The school issues a reminder on digital citizenship, and the history teacher confirms Alex’s integrity publicly.'
  }
];

export const WARNING_SIGNS_EXPERIENCING: WarningSignItem[] = [
  {
    id: 'exp-1',
    sign: 'Sudden Emotional Shifts After Device Usage',
    detail: 'Appearing visibly distressed, agitated, tearful, or unusually silent immediately after checking phone notifications or closing a laptop.',
    context: 'Pay attention to physical body language after phone rings—tense shoulders, rapid phone hiding, or sudden quietness.'
  },
  {
    id: 'exp-2',
    sign: 'Abrupt Withdrawal from Social & Gaming Circles',
    detail: 'Suddenly abandoning favorite online multiplayer games, deleting accounts without explanation, or declining habitual friend gatherings.',
    context: 'When someone abruptly leaves Discord servers or gaming squads they previously loved, it often signals an unsafe environment.'
  },
  {
    id: 'exp-3',
    sign: 'Heightened Device Secrecy & Avoidance',
    detail: 'Hiding screens when family members walk past, turning off notifications, or alternatively obsessively refreshing apps late at night.',
    context: 'May stem from fear that adults will confiscate their device or react with anger if they see what is happening.'
  },
  {
    id: 'exp-4',
    sign: 'Unexplained Physical Complaints & Absenteeism',
    detail: 'Frequent morning stomach aches, severe headaches, or repeated requests to stay home from school or extracurricular activities.',
    context: 'Physical symptoms are often genuine somatic responses to acute emotional stress and anxiety.'
  },
  {
    id: 'exp-5',
    sign: 'Noticeable Drop in Academic Motivation',
    detail: 'A previously attentive student struggling to submit assignments on time, losing focus in class, or experiencing slipping grades.',
    context: 'Cognitive bandwidth is consumed by processing digital harassment, leaving minimal energy for homework.'
  },
  {
    id: 'exp-6',
    sign: 'Reluctance to Discuss Digital Experiences',
    detail: 'Becoming defensive or evasive when asked casual questions about who they are chatting with or how their online games went.',
    context: 'Signifies fear of being judged, blamed ("why didn’t you just block them?"), or losing digital privileges.'
  }
];

export const WARNING_SIGNS_PARTICIPATING: WarningSignItem[] = [
  {
    id: 'part-1',
    sign: 'Repeatedly Mocking or Targeting Peers Online',
    detail: 'Frequently making fun of peers, sharing unkind memes targeting specific individuals, or defending cruel jokes as "just banter".',
    context: 'Minimizing the real hurt caused to another person by hiding behind the shield of humor or trolling culture.'
  },
  {
    id: 'part-2',
    sign: 'Operating Multiple Secondary / Anonymous Accounts',
    detail: 'Using hidden or "burner" profiles specifically to comment anonymously, spy on others, or avoid accountability from school.',
    context: 'Anonymity reduces empathy and increases willingness to send comments one would never utter face-to-face.'
  },
  {
    id: 'part-3',
    sign: 'Inciting Others to Join Group Harassment',
    detail: 'Encouraging friends to raid comment sections, post coordinated laughing reactions, or freeze out specific peers from chats.',
    context: 'Leveraging peer pressure and mob mentality to amplify hostility against a single target.'
  },
  {
    id: 'part-4',
    sign: 'Sharing Non-Consensual Screenshots or Info',
    detail: 'Boasting about having "dirt" or screenshots of someone’s private conversations and threatening to leak them into group chats.',
    context: 'Using private data as a weapon of social leverage, blackmail, or public humiliation.'
  },
  {
    id: 'part-5',
    sign: 'Lack of Empathy Toward Online Consequences',
    detail: 'Showing indifference or amusement when learning that an online interaction caused someone real emotional tears or pain.',
    context: 'Desensitization to digital cruelty often signals a need for direct guidance on digital responsibility and empathy.'
  }
];

export const ACTION_STEPS: ActionStep[] = [
  {
    stepNumber: '01',
    title: 'PAUSE — Take a Breath',
    tagline: 'Interrupt the initial fight-or-flight impulse.',
    description: 'When hit with a hurtful message or public attack, our natural instinct is to fire back with an equally sharp insult. Pause for at least 15 minutes. Step away from the device, take slow deep breaths, and let adrenaline settle.',
    practicalTips: [
      'Put your phone face down across the room',
      'Remember: Bullies seek an immediate angry reaction to fuel further attacks',
      'Remind yourself: You are in control of your response, not their words'
    ],
    exampleAction: 'Set your phone on silent, drink a glass of water, and talk to your pet or sibling for 10 minutes before touching any keypad.'
  },
  {
    stepNumber: '02',
    title: 'DO NOT RETALIATE',
    tagline: 'Starve the fire of oxygen.',
    description: 'Replying with insults, counter-attacks, or curses gives the harasser exactly what they want: an escalating drama where they can claim "it’s both sides." Retaliation can also jeopardize your standing with school moderators.',
    practicalTips: [
      'Do not reply with sarcastic comebacks or defensive excuses',
      'Do not ask friends to attack the bully in retaliation',
      'Silence is not weakness; it is strategic composure that denies them leverage'
    ],
    exampleAction: 'Draft your angry thoughts on a blank physical sheet of paper, then tear it up instead of pressing "Send".'
  },
  {
    stepNumber: '03',
    title: 'SAVE EVIDENCE PRIVATELY',
    tagline: 'Capture clear documentation before content is deleted.',
    description: 'Harassers often delete offending messages once confronted. Having objective, timestamped evidence is essential if school administrators, parents, or platform moderators need to investigate.',
    practicalTips: [
      'Take full-screen uncropped screenshots showing the sender’s account handle, date, and exact timestamp',
      'Record the URL of the offending post or profile',
      'Save copies in a secure, private cloud folder or send them to a trusted parent/guardian',
      'Do NOT repost the screenshots publicly to shame the harasser, as this can backfire'
    ],
    exampleAction: 'Press screen-capture on your phone, save images into a hidden folder titled "Records", and note down the date and time in a notebook.'
  },
  {
    stepNumber: '04',
    title: 'BLOCK AND REPORT',
    tagline: 'Leverage platform safety mechanisms.',
    description: 'Every major digital platform provides tools to mute, restrict, block, and report harmful behavior. Blocking cuts off direct harassment channels, while reporting flags the behavior to safety algorithms.',
    practicalTips: [
      'Use platform reporting under "Harassment or Bullying" rather than generic spam',
      'Utilize "Restrict" modes (like on Instagram) so the bully doesn’t even know you’ve filtered their comments',
      'Adjust account privacy to "Friends Only" to prevent anonymous accounts from messaging'
    ],
    exampleAction: 'Tap the three dots on the profile, choose "Report > Harassment > Me", then select "Block Account and Any Other Accounts They Create".'
  },
  {
    stepNumber: '05',
    title: 'TALK TO SOMEONE YOU TRUST',
    tagline: 'Break the silence; you do not have to carry this alone.',
    description: 'Cyberbullying thrives in isolation and secrecy. Sharing what happened with a trusted adult—such as a parent, school counselor, favorite teacher, or helpline advocate—shifts the weight off your shoulders and initiates real protective steps.',
    practicalTips: [
      'Tell them calmly: "Someone has been repeatedly targeting me online and I’d like your help to handle it."',
      'Show them the saved screenshots so they understand the context clearly',
      'Work together on next steps rather than feeling like you have to solve it alone'
    ],
    exampleAction: 'Walk up to your school counselor or talk to a parent after dinner: "Hey, can we talk for 10 minutes about something happening in our class group chat?"'
  }
];

export const SIMULATOR_SCENARIOS: SimulatorScenario[] = [
  {
    id: 1,
    title: 'The Group Chat Dogpile',
    category: 'Group Dynamics & Bystander Action',
    context: 'Class Project Discord Server',
    situation: 'You are studying late in the evening when your 35-student class Discord server pings repeatedly. Three vocal students start mocking Daniel, claiming his presentation was "pathetic" and spamming rude memes targeting his voice. Daniel has gone silent.',
    options: [
      {
        id: '1a',
        text: 'Join in with laughing emojis so the popular students don’t target you next.',
        isOptimal: false,
        score: 0,
        explanation: 'Joining in signals approval to the bullies and deepens Daniel’s isolation. Fear of being targeted is understandable, but laughing along turns you into an active participant in harassment.',
        learningTakeaway: 'Mob mentality relies on passive or nervous laughter. Withholding your reaction weakens the attack.'
      },
      {
        id: '1b',
        text: 'Stay silent in the group chat, but privately message Daniel: "Hey, ignore them, your work was great." Then ping the channel moderator.',
        isOptimal: true,
        score: 25,
        explanation: 'Excellent, responsible upstander response! You avoided an aggressive public brawl that might escalate drama, gave direct empathetic validation to Daniel, and notified a moderator with the authority to mute offenders.',
        learningTakeaway: 'Private empathy + quiet reporting is one of the most effective ways to diffuse online cruelty.'
      },
      {
        id: '1c',
        text: 'Fire back in all-caps, insulting the bullies’ grades and calling them pathetic human beings.',
        isOptimal: false,
        score: 10,
        explanation: 'While your desire to defend Daniel is admirable, trading personal insults escalates the group war, pulls more spectators in, and may get your own account flagged for toxicity.',
        learningTakeaway: 'You cannot put out a fire by throwing gasoline on it. Defend boundaries with composure, not retaliation.'
      },
      {
        id: '1d',
        text: 'Take screenshots of the insults and repost them on Twitter/TikTok to publicly expose the bullies.',
        isOptimal: false,
        score: 5,
        explanation: 'Publicly broadcasting the cruel messages amplifies the humiliation for Daniel across the entire internet, while opening you up to legal or school disciplinary issues regarding privacy.',
        learningTakeaway: 'Keep evidence private for trusted adults; do not recirculate harassment for public viral clout.'
      }
    ]
  },
  {
    id: 2,
    title: 'The Viral Embarrassing Photo',
    category: 'Non-Consensual Media',
    context: 'Instagram Stories / Snapchat',
    situation: 'During gym class, someone sneaks a candid photo of Priya tripping over hurdles and landing awkwardly. Within an hour, a popular meme account from your school posts the picture with a demeaning caption: "When you try your hardest and still fail at life". It has 120 likes already.',
    options: [
      {
        id: '2a',
        text: 'Share the meme to your close friends story with "Look at this hilarious fail".',
        isOptimal: false,
        score: 0,
        explanation: 'Reposting spreads the embarrassment exponentially. Even sharing "just to close friends" normalizes laughing at a classmate’s vulnerability.',
        learningTakeaway: 'Every share acts as an endorsement. Breaking the chain stops the spread.'
      },
      {
        id: '2b',
        text: 'Leave laughing comments so you appear chill and keep up with school trends.',
        isOptimal: false,
        score: 0,
        explanation: 'Commenting boosts algorithmic engagement, making the photo appear in more feeds and compounding Priya’s emotional hurt.',
        learningTakeaway: 'Social algorithms reward comments. Do not feed algorithms that promote cruelty.'
      },
      {
        id: '2c',
        text: 'Do not like or share the post. Report it for harassment/non-consensual media, and encourage friends to report it too.',
        isOptimal: true,
        score: 25,
        explanation: 'Spot on! By refusing to engage, reporting the violation, and having friends flag it, the content gets removed swiftly without giving the poster attention.',
        learningTakeaway: 'Platforms respond rapidly when multiple reports flag non-consensual photography.'
      },
      {
        id: '2d',
        text: 'Post an unflattering candid picture of the meme page owner to teach them a lesson.',
        isOptimal: false,
        score: 5,
        explanation: 'Retaliatory leaking is illegal in many jurisdictions and turns you into a cyberbully yourself. It creates an endless cycle of toxic escalation.',
        learningTakeaway: 'Two wrongs do not make a right. Accountability comes through official channels, not vigilante leaking.'
      }
    ]
  },
  {
    id: 3,
    title: 'A Friend Confides Secret Harassment',
    category: 'Peer Support & Mental Health',
    context: 'Direct Messaging',
    situation: 'Your close friend Marcus texts you late at night. He confides that an anonymous burner account has been sending him threatening messages every day for two weeks, saying nobody at school likes him. He says he feels sick and doesn’t want to go to school tomorrow.',
    options: [
      {
        id: '3a',
        text: 'Tell Marcus: "Bro, just turn off your phone, you’re making a big deal out of nothing."',
        isOptimal: false,
        score: 0,
        explanation: 'Dismissing Marcus’s pain invalidates his feelings and makes him feel even more isolated. Cyberbullying is a genuine psychological stressor; "just turn it off" ignores the social reality.',
        learningTakeaway: 'Always validate feelings first: "I’m so sorry that is happening to you, that really sucks."'
      },
      {
        id: '3b',
        text: 'Listen attentively, validate his feelings, help him screenshot the messages, and offer to walk with him to the school counselor tomorrow.',
        isOptimal: true,
        score: 25,
        explanation: 'Outstanding allyship! You listened without judgment, took practical steps to document evidence, and offered supportive companionship so he doesn’t have to face counselors alone.',
        learningTakeaway: 'Walking alongside a friend to get help removes the fear of speaking up.'
      },
      {
        id: '3c',
        text: 'Post Marcus’s story on your Instagram page asking your followers to track down the anonymous account IP address.',
        isOptimal: false,
        score: 5,
        explanation: 'Marcus shared this with you in strict confidence. Violating his privacy by broadcasting his pain to your followers will make him lose trust in you.',
        learningTakeaway: 'Never disclose a friend’s private struggles without their explicit consent.'
      },
      {
        id: '3d',
        text: 'Ignore the message because you have a history quiz tomorrow and don’t want unnecessary drama.',
        isOptimal: false,
        score: 0,
        explanation: 'Ignoring a vulnerable friend’s cry for help leaves them alone in a moment of crisis. A quick supportive message takes only seconds.',
        learningTakeaway: 'True friendship means being present when someone reaches out in distress.'
      }
    ]
  },
  {
    id: 4,
    title: 'The Impersonation Account',
    category: 'Deceptive Profiles & Identity Theft',
    context: 'TikTok / Instagram',
    situation: 'A classmate discovers a newly created profile with Sophia’s full name and profile picture. The bio reads: "The fakest person at West High". The account is leaving offensive comments on teachers’ and students’ posts pretending to be Sophia.',
    options: [
      {
        id: '4a',
        text: 'Immediately report the account using "Impersonating Someone Else" and send Sophia the profile link with clear support.',
        isOptimal: true,
        score: 25,
        explanation: 'Perfect procedure. Reporting directly under platform impersonation policies triggers account suspension, while alerting Sophia gently allows her to notify school admins.',
        learningTakeaway: 'Impersonation is a severe terms-of-service violation. Platforms act quickly on verified impersonation reports.'
      },
      {
        id: '4b',
        text: 'DM the fake account with aggressive threats and demand to know who made it.',
        isOptimal: false,
        score: 10,
        explanation: 'DMs give the anonymous creator attention and pleasure. They will often screenshot your aggressive response and post it to create more chaos.',
        learningTakeaway: 'Anonymous trolls crave direct drama. Do not engage; report through the platform.'
      },
      {
        id: '4c',
        text: 'Comment on the fake posts: "Everyone knows you’re fake lol" and follow the account to keep tabs.',
        isOptimal: false,
        score: 5,
        explanation: 'Following and commenting gives the fake account algorithmic reach, helping it appear in suggested follower lists.',
        learningTakeaway: 'Never follow harassment accounts; it increases their visibility.'
      },
      {
        id: '4d',
        text: 'Assume Sophia actually posted those things and distance yourself from her immediately.',
        isOptimal: false,
        score: 0,
        explanation: 'Falling for impersonation without verifying facts punishes the innocent victim and rewards the harasser’s deception.',
        learningTakeaway: 'Always verify before judging. Anyone can create a fake username and photo in 60 seconds.'
      }
    ]
  },
  {
    id: 5,
    title: 'Leaked Private Information (Doxxing)',
    category: 'Privacy Breach & Safety',
    context: 'Gaming Community Chat',
    situation: 'In a popular multiplayer game lobby chat, an angry opponent gets upset after losing a ranked match. They paste the real home address, phone number, and school of one of your team members into the public chat room, urging people to "prank call them all night".',
    options: [
      {
        id: '5a',
        text: 'Immediately screenshot the chat with the offender’s username/ID, notify server admins/in-game moderators, and advise your teammate to secure their accounts.',
        isOptimal: true,
        score: 25,
        explanation: 'Superb! Doxxing is a critical safety breach. Saving evidence, alerting moderators for immediate chat scrubbing, and helping your teammate secure privacy is the vital protocol.',
        learningTakeaway: 'Doxxing can have dangerous real-world implications. Treat address and phone leaks with immediate urgency.'
      },
      {
        id: '5b',
        text: 'Copy and paste the address into other gaming servers to see if anyone knows the guy.',
        isOptimal: false,
        score: 0,
        explanation: 'Circulating leaked personal information compounds the danger to the victim and makes you an accessory to doxxing.',
        learningTakeaway: 'Never copy, paste, or forward private personal details.'
      },
      {
        id: '5c',
        text: 'Find the opponent’s personal phone number and post it in retaliation.',
        isOptimal: false,
        score: 5,
        explanation: 'Retaliatory doxxing violates digital laws and escalates a physical safety risk into a criminal dispute.',
        learningTakeaway: 'Never respond to a security violation by committing another security violation.'
      },
      {
        id: '5d',
        text: 'Laugh it off in chat: "GG man, nobody actually calls landlines anyway."',
        isOptimal: false,
        score: 0,
        explanation: 'Minimizing severe privacy violations leaves your teammate exposed and vulnerable to harassment at home.',
        learningTakeaway: 'Privacy violations are not jokes; always treat them with protective seriousness.'
      }
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'What is the primary defining characteristic of cyberbullying compared to an ordinary single disagreement?',
    options: [
      { id: '1a', text: 'It only occurs during school hours on verified educational platforms.' },
      { id: '1b', text: 'It involves repeated, intentional harmful behavior through digital technologies targeting another individual.' },
      { id: '1c', text: 'It only happens when someone uses their real verified name.' },
      { id: '1d', text: 'It requires at least twenty people participating in the attack.' }
    ],
    correctOptionId: '1b',
    explanation: 'Cyberbullying is defined by repeated, deliberate digital actions intended to hurt, embarrass, or intimidate someone where a power imbalance exists.',
    category: 'Understanding Cyberbullying'
  },
  {
    id: 2,
    question: 'If you witness a classmate being targeted with cruel comments in a shared group chat, what is the most responsible action you can take as an upstander?',
    options: [
      { id: '2a', text: 'Forward the messages to three other groups so everyone knows what happened.' },
      { id: '2b', text: 'Refuse to like or repeat the harmful remarks, support the targeted peer privately, and report the behavior.' },
      { id: '2c', text: 'Post insults about the bully’s family to show you are not afraid of them.' },
      { id: '2d', text: 'Leave laughing reactions so the bullies do not turn their attention toward you.' }
    ],
    correctOptionId: '2b',
    explanation: 'Upstanders change group dynamics by withholding engagement, validating the target privately, and using official reporting channels without escalating toxicity.',
    category: 'Being an Upstander'
  },
  {
    id: 3,
    question: 'Why is taking complete, uncropped screenshots with timestamps recommended when experiencing online harassment?',
    options: [
      { id: '3a', text: 'So you can post them on your own public story to embarrass the sender.' },
      { id: '3b', text: 'Because digital content can be quickly deleted or edited by the sender, leaving no proof for investigations.' },
      { id: '3c', text: 'It automatically alerts local police departments without any further action.' },
      { id: '3d', text: 'It is required by social media companies before you are allowed to block an account.' }
    ],
    correctOptionId: '3b',
    explanation: 'Harassers often delete offending messages to avoid accountability. Objective, timestamped screenshots serve as vital evidence for parents, school mediators, and platform moderators.',
    category: 'Practical Action'
  },
  {
    id: 4,
    question: 'Which of the following statements about digital permanence is TRUE?',
    options: [
      { id: '4a', text: 'If a photo is deleted within 60 seconds of posting, it is permanently erased from all internet caches.' },
      { id: '4b', text: 'Content shared online can be screenshotted, downloaded, or archived by others before you delete it.' },
      { id: '4c', text: 'Disappearing message modes on apps guarantee that recipients cannot save or capture your content.' },
      { id: '4d', text: 'Only verified public figures have permanent digital footprints.' }
    ],
    correctOptionId: '4b',
    explanation: 'Even on platforms with disappearing messages, recipients can take screenshots, recordings, or camera photos. Once shared digitally, you lose total control over who archives it.',
    category: 'Digital Citizenship'
  },
  {
    id: 5,
    question: 'What is "Doxxing" in the context of online safety and cyberbullying?',
    options: [
      { id: '5a', text: 'Challenging someone to a 1-on-1 match in a video game.' },
      { id: '5b', text: 'Publishing someone’s private personal information (like address, phone, or school) online without permission.' },
      { id: '5c', text: 'Changing your display name to a fictional superhero.' },
      { id: '5d', text: 'Setting your social media profile to private mode.' }
    ],
    correctOptionId: '5b',
    explanation: 'Doxxing is the malicious release of private identifying documents or information (addresses, contact info, personal records) intended to invite harassment against the victim.',
    category: 'Online Harms'
  },
  {
    id: 6,
    question: 'Which is a common behavioral warning sign that a young person might be experiencing online harassment?',
    options: [
      { id: '6a', text: 'Becoming unusually withdrawn, anxious after phone pings, or avoiding favorite online games.' },
      { id: '6b', text: 'Spending more time finishing homework early.' },
      { id: '6c', text: 'Asking more questions about science and mathematics.' },
      { id: '6d', text: 'Cleaning their room without being asked.' }
    ],
    correctOptionId: '6a',
    explanation: 'Sudden shifts in mood following notifications, withdrawing from peer activities, and reluctance to use previously loved digital apps are classic warning signs.',
    category: 'Warning Signs'
  },
  {
    id: 7,
    question: 'What should you do FIRST if someone sends you an aggressive, hurtful direct message intended to provoke you?',
    options: [
      { id: '7a', text: 'Immediately reply with three times as many insults to assert dominance.' },
      { id: '7b', text: 'Pause, step away from the keyboard, and do not immediately react with anger or retaliation.' },
      { id: '7c', text: 'Call them directly on video chat in front of your entire class.' },
      { id: '7d', text: 'Share your account password with your friends so they can fight for you.' }
    ],
    correctOptionId: '7b',
    explanation: 'The initial impulse is always retaliation. Pausing allows your prefrontal cortex to regain control, denying the harasser the heated reaction they seek.',
    category: 'Safety Protocols'
  },
  {
    id: 8,
    question: 'How does two-factor authentication (2FA) help protect you against cyberbullying tactics like account takeover?',
    options: [
      { id: '8a', text: 'It hides your profile from all search engines automatically.' },
      { id: '8b', text: 'It requires a secondary verification code from your device even if someone steals or guesses your password.' },
      { id: '8c', text: 'It deletes all negative comments before they reach your feed.' },
      { id: '8d', text: 'It guarantees that no one can ever block you.' }
    ],
    correctOptionId: '8b',
    explanation: '2FA prevents perpetrators from hijacking your profile to post fake defamatory remarks or leak your private messages.',
    category: 'Social Media Toolkit'
  },
  {
    id: 9,
    question: 'Why is "It was just a joke / banter" an invalid justification for persistent hurtful online behavior?',
    options: [
      { id: '9a', text: 'Because jokes are completely banned on all social media platforms by law.' },
      { id: '9b', text: 'Because true humor is mutually enjoyable; when comments cause repeated distress, intention does not erase impact.' },
      { id: '9c', text: 'Because computers cannot detect sarcastic tones.' },
      { id: '9d', text: 'Because only verified comedians are allowed to tell jokes on the internet.' }
    ],
    correctOptionId: '9b',
    explanation: 'Impact matters more than intent. When a target expresses discomfort or hurt, persisting under the guise of "just joking" is a common minimization tactic for bullying.',
    category: 'Empathy & Ethics'
  },
  {
    id: 10,
    question: 'What is the most effective approach for parents and educators when addressing cyberbullying?',
    options: [
      { id: '10a', text: 'Immediately confiscate all phones and ban the internet forever.' },
      { id: '10b', text: 'Listen calmly without judgment, offer empathetic support, and collaborate on a safe action plan.' },
      { id: '10c', text: 'Tell the student that they brought it upon themselves by being active online.' },
      { id: '10d', text: 'Directly confront the other student’s parents on social media in a public feud.' }
    ],
    correctOptionId: '10b',
    explanation: 'Punitive measures like taking away devices punish the victim and discourage them from ever speaking up again. Calm, supportive collaboration builds safety.',
    category: 'Community Support'
  }
];

export const CITIZEN_PRINCIPLES: CitizenPrinciple[] = [
  {
    id: 1,
    title: 'Respect the Human Behind the Screen',
    summary: 'Treat every online conversation with the empathy, dignity, and manners you would expect in person.',
    actionableCommitment: 'I remember that screen names represent living human beings with feelings, insecurities, and families.',
    realWorldScenario: 'Before typing a sarcastic critique on someone’s project video, ask: "Would I say these exact words to their face in the hallway?"',
    iconName: 'HeartHandshake'
  },
  {
    id: 2,
    title: 'Think Before You Type',
    summary: 'Evaluate the lasting impact, tone, and potential harm of words before hitting "Send" or "Publish".',
    actionableCommitment: 'I pause to assess whether my words are true, helpful, inspiring, necessary, and kind.',
    realWorldScenario: 'When feeling angry about a gaming loss or group project dispute, wait 10 minutes before drafting a reply.',
    iconName: 'Brain'
  },
  {
    id: 3,
    title: 'Fiercely Guard Digital Privacy',
    summary: 'Protect your own personal data and vigorously respect the personal boundaries of your friends.',
    actionableCommitment: 'I will never share private conversations, photos, contact numbers, or locations without explicit consent.',
    realWorldScenario: 'Before screenshotting a funny DM from a friend to show a group chat, ask them: "Hey, do you mind if I share this?"',
    iconName: 'ShieldCheck'
  },
  {
    id: 4,
    title: 'Verify Before Spreading Rumours',
    summary: 'Refuse to act as a megaphone for unverified gossip, edited screenshots, or malicious claims.',
    actionableCommitment: 'I do not forward, like, or recirculate rumors about peers or teachers.',
    realWorldScenario: 'When someone sends an edited photo claiming a classmate did something embarrassing, respond: "Let’s not spread unverified stuff."',
    iconName: 'CheckCircle2'
  },
  {
    id: 5,
    title: 'Embrace Diversity & Civil Discourse',
    summary: 'Recognize that online communities thrive on diverse perspectives, identities, and backgrounds.',
    actionableCommitment: 'I can disagree with someone’s opinion on music, politics, or gaming without demeaning their identity.',
    realWorldScenario: 'Focus critique on the argument or game strategy, never attacking someone’s appearance, accent, or background.',
    iconName: 'Globe'
  },
  {
    id: 6,
    title: 'Own Your Digital Footprint',
    summary: 'Take responsibility for your past and present posts, comments, shares, and search history.',
    actionableCommitment: 'I build a digital legacy that I, my family, and my future college or employer can be proud of.',
    realWorldScenario: 'Periodically review past social media posts, untag yourself from unkind memes, and delete old toxic comments.',
    iconName: 'Footprints'
  },
  {
    id: 7,
    title: 'Act as an Active Upstander',
    summary: 'Step up to support vulnerable peers and reject the passive comfort of the silent bystander.',
    actionableCommitment: 'I speak up safely, report abusive content, and privately check in on peers who are targeted.',
    realWorldScenario: 'Send a quiet 1-sentence DM of solidarity to someone receiving hate: "I saw what was said. You’re awesome, don’t let it get to you."',
    iconName: 'Sparkles'
  }
];

export const SAFETY_TOOLKIT_ITEMS: SafetyToolkitItem[] = [
  {
    id: 'privacy-settings',
    title: 'Lock Down Profile Visibility',
    category: 'privacy',
    shortDesc: 'Set personal profiles to private so only verified friends can view your media and stories.',
    actionSteps: [
      'Switch profile from Public to Private on Instagram, TikTok, and Snapchat',
      'Disable "Suggest your account to others" in platform discovery settings',
      'Turn off active status / read receipts to eliminate pressure for immediate responses'
    ],
    platformTip: 'On Instagram: Settings > Account Privacy > Private Account. On TikTok: Settings > Privacy > Private Account.'
  },
  {
    id: 'passwords-2fa',
    title: 'Multi-Factor Authentication & Strong Passwords',
    category: 'security',
    shortDesc: 'Stop account hijackers and burner impersonators from guessing your credentials.',
    actionSteps: [
      'Create passphrases containing 14+ characters, combining 3-4 memorable words',
      'Never reuse passwords across Discord, email, school portals, and gaming accounts',
      'Enable 2FA using an authenticator app (e.g. Google Authenticator) rather than SMS'
    ],
    platformTip: 'Enable 2FA across your main email first—if someone compromises your email, they can reset all your other apps.'
  },
  {
    id: 'restrict-filter',
    title: 'Smart Comment Filtering & Restrict Modes',
    category: 'behavior',
    shortDesc: 'Automatically hide toxic words and restrict troublesome accounts without them knowing.',
    actionSteps: [
      'Add custom keyword filters (hide insults, slurs, or triggering phrases automatically)',
      'Use "Restrict" instead of blocking when you don’t want the person to know they’ve been muted',
      'Limit comments on your posts to "People You Follow Back"'
    ],
    platformTip: 'Instagram "Restrict": Comments from restricted accounts are only visible to them until you manually approve them.'
  },
  {
    id: 'phishing-links',
    title: 'Spotting Suspicious Links & Impersonation Scams',
    category: 'security',
    shortDesc: 'Recognize deceptive links designed to steal session cookies, passwords, or private media.',
    actionSteps: [
      'Never click shortened links (bit.ly, t.co) sent in unexpected DMs claiming "Is this you in this video?"',
      'Never enter login credentials on websites accessed directly through a DM link',
      'Verify account creation dates: newly created accounts with zero followers are often bots or burners'
    ],
    platformTip: 'Hover over or long-press links to inspect the actual destination domain before clicking.'
  },
  {
    id: 'blocking-reporting',
    title: 'Mastering In-App Reporting Mechanics',
    category: 'behavior',
    shortDesc: 'Use precise report categories to ensure platform moderators take immediate action.',
    actionSteps: [
      'Choose "Bullying or Harassment" and specify "Targeting me" or "Targeting someone else"',
      'Submit reports on specific messages rather than just the general user profile for faster review',
      'Block both the offending user AND any new accounts they might subsequently create'
    ],
    platformTip: 'Discord: Right-click message > Report Message. In video games (Roblox, Valorant): report via the in-game scoreboard.'
  },
  {
    id: 'location-sharing',
    title: 'Disable Passive Geolocation & Snap Maps',
    category: 'privacy',
    shortDesc: 'Prevent online strangers and casual acquaintances from tracking your physical location.',
    actionSteps: [
      'Enable "Ghost Mode" on Snapchat Snap Map so your real-time location is never broadcast',
      'Turn off camera geotagging in your phone settings to stop GPS metadata from embedding in photos',
      'Never tag your exact current venue or school campus while you are physically present there'
    ],
    platformTip: 'Post your vacation or hangout photos AFTER you have left the venue, never while currently there.'
  }
];

export const MYTHS_AND_FACTS: MythFactItem[] = [
  {
    id: 'myth-1',
    myth: 'Cyberbullying only happens on social media apps like Instagram and TikTok.',
    fact: 'Cyberbullying happens across online games, messaging platforms, forums, collaborative docs, and school portals.',
    detail: 'Over 40% of gaming youths report experiencing harassment in multiplayer voice lobbies (e.g., Discord, Roblox, Xbox Live), proving that cyberbullying extends far beyond photo-sharing apps.',
    source: 'Cyberbullying Research Center, 2023'
  },
  {
    id: 'myth-2',
    myth: 'Just ignoring the messages will always make the bully go away.',
    fact: 'While refusing to engage emotionally is a vital first step, persistent harassment requires active intervention.',
    detail: 'Severe cyberbullying (such as doxxing, fake profiles, and death threats) escalates if ignored. It requires documentation, blocking, reporting, and notifying trusted adults or school authorities.',
    source: 'StopBullying.gov / U.S. Dept of Health and Human Services'
  },
  {
    id: 'myth-3',
    myth: 'People who bully online are always anonymous strangers.',
    fact: 'The vast majority of young people experiencing cyberbullying are targeted by people they know offline.',
    detail: 'Studies show that up to 80% of cyberbullying incidents originate from classmates, former friends, or peers within the same school or local community network.',
    source: 'UNICEF Innocenti Research, 2021'
  },
  {
    id: 'myth-4',
    myth: 'Deleting an embarrassing post removes its impact completely.',
    fact: 'Digital content spreads instantaneously and can be permanently cached or screenshotted before deletion.',
    detail: 'A post active for even 2 minutes can be captured and recirculated in private group chats for months. True prevention requires thinking before typing, not relying on the delete button.',
    source: 'Pew Research Center, 2022'
  },
  {
    id: 'myth-5',
    myth: 'Only the targeted person can stop the bullying.',
    fact: 'Bystander intervention is the single most powerful factor in ending online attacks.',
    detail: 'When peers step up—even by simply refusing to like a cruel post or privately checking in on the target—over 57% of bullying situations cease within 10 seconds.',
    source: 'UNESCO "Behind the Numbers: Ending School Violence", 2019'
  },
  {
    id: 'myth-6',
    myth: 'Cyberbullying causes no physical harm because it only happens on a screen.',
    fact: 'Digital harassment triggers severe real-world physical and psychological health consequences.',
    detail: 'Chronic digital stress manifests as stomach ulcers, sleep deprivation, immune suppression, migraines, and severe clinical anxiety. The nervous system does not distinguish between digital and physical threats.',
    source: 'World Health Organization (WHO), 2022'
  }
];

export const VERIFIED_STATISTICS: VerifiedStat[] = [
  {
    id: 'stat-unicef',
    metric: '1 in 3',
    label: 'Young People Affected Globally',
    description: 'In a landmark 30-country survey conducted by UNICEF, one in three young people reported having been cyberbullied, with 1 in 5 skipping school as a direct result.',
    sourceName: 'UNICEF (U-Report & Global End Violence Report)',
    sourceYear: '2020/2023',
    url: 'https://www.unicef.org/end-violence/cyberbullying-what-is-it-how-to-stop-it',
    population: 'Global youth across 30 countries (over 170,000 respondents)'
  },
  {
    id: 'stat-pew',
    metric: '46%',
    label: 'US Teens Experiencing Cyberbullying',
    description: 'Pew Research Center documented that nearly half of US teens (ages 13–17) have experienced at least one form of cyberbullying behavior, with offensive name-calling being the most frequent.',
    sourceName: 'Pew Research Center: Teens and Cyberbullying',
    sourceYear: '2022',
    url: 'https://www.pewresearch.org/internet/2022/12/15/teens-and-cyberbullying-2022/',
    population: 'United States teenagers (ages 13–17)'
  },
  {
    id: 'stat-unesco',
    metric: '57%',
    label: 'Bullying Stopped by Bystanders',
    description: 'UNESCO’s global synthesis on school violence confirmed that when peers intervene as active upstanders, bullying stops within 10 seconds in the majority of documented incidents.',
    sourceName: 'UNESCO: Behind the numbers: Ending school violence and bullying',
    sourceYear: '2019',
    url: 'https://en.unesco.org/news/behind-numbers-ending-school-violence-and-bullying',
    population: 'Global comparative school data (144 countries and territories)'
  },
  {
    id: 'stat-cbrc',
    metric: '69%',
    label: 'Youth Seeking Help from Friends First',
    description: 'Research by Drs. Hinduja and Patchin shows that 69% of cyberbullied students confide in a close peer before approaching parents or teachers, underscoring why peer allyship is essential.',
    sourceName: 'Cyberbullying Research Center (Hinduja & Patchin)',
    sourceYear: '2023',
    url: 'https://cyberbullying.org/summary-of-our-cyberbullying-research',
    population: 'Nationally representative sample of US middle and high school students'
  }
];

export const PLEDGE_STATEMENTS = [
  { id: 'p1', text: 'I will treat people online with the same respect I would show them in person.' },
  { id: 'p2', text: 'I will pause and think about the impact of my words before posting or commenting.' },
  { id: 'p3', text: 'I will never share private conversations, photos, or personal info without consent.' },
  { id: 'p4', text: 'I will not laugh at, like, or encourage cyberbullying or group attacks.' },
  { id: 'p5', text: 'I will support peers experiencing online harassment and act as an active upstander.' },
  { id: 'p6', text: 'I will use platform safety, blocking, and reporting tools responsibly.' },
  { id: 'p7', text: 'I will help build an online culture rooted in kindness, safety, and inclusion.' }
];

export const HELPLINE_RESOURCES: HelplineResource[] = [
  {
    region: 'United States & Canada',
    service: 'Crisis Text Line / 988 Lifeline',
    contact: 'Text HOME to 741741 | Call 988',
    available: '24/7 Free & Confidential',
    description: 'Free crisis counseling via text message for students experiencing severe bullying or distress.',
    website: 'https://www.crisistextline.org'
  },
  {
    region: 'United Kingdom',
    service: 'Childline UK',
    contact: 'Call 0800 1111',
    available: '24/7 Free UK Support',
    description: 'Dedicated confidential counseling and online message boards for children and teens.',
    website: 'https://www.childline.org.uk'
  },
  {
    region: 'Australia',
    service: 'Kids Helpline',
    contact: 'Call 1800 55 1800 | WebChat',
    available: '24/7 Free Australian Support',
    description: 'Specialist counselors supporting young people aged 5 to 25 through bullying, mental health, and family.',
    website: 'https://kidshelpline.com.au'
  },
  {
    region: 'International & Global',
    service: 'INHOPE & StopBullying.gov',
    contact: 'inhope.org | stopbullying.gov',
    available: 'Global Directory',
    description: 'Worldwide network of hotlines dedicated to eradicating illegal digital content and school safety.',
    website: 'https://www.inhope.org'
  }
];
