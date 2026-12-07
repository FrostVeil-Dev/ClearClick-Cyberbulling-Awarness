import { CyberHelpEntry, CyberRegionTabMeta } from './types';

export const CYBER_REGION_TABS: CyberRegionTabMeta[] = [
  {
    id: 'uae',
    label: 'UAE (Emirates)',
    shortLabel: 'UAE',
    badge: '7 Emirates',
    headline: 'United Arab Emirates — Cyber Crime, Police & Child Safety Helplines',
    summary:
      'Report digital extortion, online scams, impersonation, or harassment directly to Emirate police eCrime portals, confidential security hotlines, or Federal MoI channels.',
    emergencyCode: '999 / 901',
    emergencyNote: '999 for immediate danger · 901 for non-emergency police guidance nationwide'
  },
  {
    id: 'india',
    label: 'India',
    shortLabel: 'India',
    badge: 'MHA · 1930',
    headline: 'India — National Cyber Crime Cell, Financial Fraud & Safety Helplines',
    summary:
      'Managed by the Ministry of Home Affairs (I4C) and national nodal agencies. Call 1930 immediately during the golden hour for financial cyber fraud, or file cyberbullying and harassment reports online.',
    emergencyCode: '1930 / 112',
    emergencyNote: '1930 for 24/7 cyber crime & fraud · 112 for urgent police emergency'
  },
  {
    id: 'usa',
    label: 'United States',
    shortLabel: 'USA',
    badge: 'FBI · NCMEC',
    headline: 'United States — FBI IC3, NCMEC CyberTipline & Crisis Support',
    summary:
      'Federal cybercrime reporting hubs, minor exploitation safeguards, and 24/7 free confidential counseling across all 50 states.',
    emergencyCode: '911 / 988',
    emergencyNote: '911 for immediate danger · 988 for 24/7 Suicide & Crisis Lifeline'
  },
  {
    id: 'europe',
    label: 'Europe (EU & UK)',
    shortLabel: 'Europe',
    badge: 'EU + UK',
    headline: 'Europe — EU-Wide Helplines & National Cybercrime Authorities',
    summary:
      'Europol coordinates cross-border investigations while individual reports go to national cybercrime centers and harmonized European helplines.',
    emergencyCode: '112 / 116 111',
    emergencyNote: '112 for EU emergencies · 116 111 for harmonized EU Child Helplines'
  }
];

export const CYBER_HELP_ENTRIES: CyberHelpEntry[] = [
  // ===================== UAE =====================
  {
    id: 'uae-emergency',
    region: 'uae',
    jurisdiction: 'UAE Nationwide (All Emirates)',
    authority: 'UAE Police Emergency & Non-Emergency',
    serviceName: 'Emergency 999 & Police Call Center 901',
    category: 'emergency',
    phone: '999',
    phoneNote: 'Immediate emergencies across all 7 Emirates',
    secondaryChannel: 'Non-emergency police guidance: 901',
    portalLabel: 'UAE Gov Emergency Info (u.ae)',
    portalUrl: 'https://u.ae/en/information-and-services/justice-safety-and-the-law/handling-emergencies',
    availability: '24/7 Nationwide',
    whenToUse:
      'Immediate threat of physical harm, active extortion danger, or urgent police dispatch anywhere in the UAE.'
  },
  {
    id: 'uae-dubai-ecrime',
    region: 'uae',
    jurisdiction: 'Dubai',
    authority: 'Dubai Police',
    serviceName: 'eCrime Portal & Smart App',
    category: 'cyber-cell',
    phone: '901',
    phoneNote: 'Dubai Police non-emergency line (999 for emergency)',
    secondaryChannel: 'Dubai Police Smart App (UAE Pass)',
    portalLabel: 'ecrime.ae',
    portalUrl: 'https://www.ecrime.ae',
    availability: '24/7 Online Reporting',
    whenToUse:
      'Official Dubai Police portal to report cyberbullying, online blackmail, hacking, impersonation, and internet fraud without visiting a station.'
  },
  {
    id: 'uae-dubai-alameen',
    region: 'uae',
    jurisdiction: 'Dubai',
    authority: 'Dubai Police / State Security',
    serviceName: 'Al Ameen Confidential Security Service',
    category: 'cyber-cell',
    phone: '800 4444',
    phoneNote: 'Toll-free in UAE (+971 800 4444 abroad)',
    portalLabel: 'alameen.gov.ae',
    portalUrl: 'https://www.alameen.gov.ae',
    availability: '24/7 Confidential',
    whenToUse:
      'Report security threats, online exploitation, suspicious digital activity, or sensitive community concerns discreetly.'
  },
  {
    id: 'uae-abudhabi-aman',
    region: 'uae',
    jurisdiction: 'Abu Dhabi',
    authority: 'Abu Dhabi Police',
    serviceName: 'Aman Security & Cyber Reporting Service',
    category: 'cyber-cell',
    phone: '800 2626',
    phoneNote: 'Toll-free confidential hotline',
    secondaryChannel: 'SMS reporting: 2828',
    portalLabel: 'abudhabipolice.gov.ae',
    portalUrl: 'https://www.abudhabipolice.gov.ae',
    availability: '24/7 Confidential',
    whenToUse:
      'Report cybercrimes, online threats, extortion, or security concerns in Abu Dhabi securely and anonymously.'
  },
  {
    id: 'uae-sharjah-najeed',
    region: 'uae',
    jurisdiction: 'Sharjah',
    authority: 'Sharjah Police',
    serviceName: 'Najeed Security Service & Child Protection',
    category: 'cyber-cell',
    phone: '800 151',
    phoneNote: 'Najeed toll-free (SMS: 7999 · Non-emergency: 901)',
    secondaryChannel: 'Sharjah Child Protection Centre: 800 700',
    portalLabel: 'u.ae Safety Services',
    portalUrl: 'https://u.ae/en/information-and-services/justice-safety-and-the-law/cyber-safety-and-digital-security',
    availability: '24/7 Toll-Free',
    whenToUse:
      'Confidential reporting of digital threats, suspicious online activity, or child safety incidents in Sharjah.'
  },
  {
    id: 'uae-moi-federal',
    region: 'uae',
    jurisdiction: 'Federal (Ajman, RAK, Fujairah, UAQ & All UAE)',
    authority: 'Ministry of Interior (MoI) & Public Prosecution',
    serviceName: 'MoI eCrimes & My Safe Society App',
    category: 'cyber-cell',
    secondaryChannel: 'Apps: MoI UAE App · My Safe Society (Public Prosecution)',
    portalLabel: 'moi.gov.ae',
    portalUrl: 'https://moi.gov.ae',
    availability: '24/7 Digital Filing',
    whenToUse:
      'Unified federal cybercrime complaint submission using UAE Pass across all Emirates, especially outside Dubai.'
  },
  {
    id: 'uae-northern-emirates',
    region: 'uae',
    jurisdiction: 'Ajman · Ras Al Khaimah · Fujairah · Umm Al Quwain',
    authority: 'Emirate Police General Headquarters',
    serviceName: 'Northern Emirates Police GHQ Contacts',
    category: 'cyber-cell',
    phone: '+971 6 703 4000',
    phoneNote: 'Ajman GHQ · Hemaya Child/Women Helpline: 800 446292',
    secondaryChannel:
      'RAK GHQ: +971 7 235 6666 (901) · Fujairah: +971 9 222 4411 · UAQ: +971 6 706 2000',
    portalLabel: 'moi.gov.ae',
    portalUrl: 'https://moi.gov.ae',
    availability: '24/7 GHQ + 999 Emergency',
    whenToUse:
      'Direct police headquarters contacts for Ajman, Ras Al Khaimah, Fujairah, and Umm Al Quwain; file formal eCrime reports via the MoI UAE app.'
  },
  {
    id: 'uae-aecert',
    region: 'uae',
    jurisdiction: 'UAE Nationwide',
    authority: 'TDRA — aeCERT',
    serviceName: 'UAE Computer Emergency Response Team',
    category: 'cyber-cell',
    phone: '800 12',
    phoneNote: 'TDRA Support 800 12 · Office: +971 4 777 4144',
    email: 'incident@aecert.ae',
    portalLabel: 'tdra.gov.ae',
    portalUrl: 'https://tdra.gov.ae',
    availability: 'Official National CSIRT',
    whenToUse:
      'Report phishing websites, malware attacks, compromised infrastructure, or national cybersecurity incidents.'
  },
  {
    id: 'uae-child-protection',
    region: 'uae',
    jurisdiction: 'UAE Nationwide + Dubai DFWAC',
    authority: 'MoI Child Protection Centre & DFWAC',
    serviceName: 'Child Protection Hotline 116111',
    category: 'child-safety',
    phone: '116111',
    phoneNote: 'MoI Child Protection toll-free (Dubai DFWAC: 800 111)',
    secondaryChannel: 'Hemayati App · Sharjah Child Centre: 800 700',
    portalLabel: 'u.ae Child Safety',
    portalUrl: 'https://u.ae/en/information-and-services/social-affairs/children/child-safety-and-protection',
    availability: '24/7 Toll-Free',
    whenToUse:
      'Immediate support for minors facing cyberbullying, online grooming, sextortion, or abuse anywhere in the UAE.'
  },

  // ===================== INDIA =====================
  {
    id: 'india-1930',
    region: 'india',
    jurisdiction: 'India (All States & UTs)',
    authority: 'Ministry of Home Affairs (I4C)',
    serviceName: 'National Cyber Crime Helpline 1930',
    category: 'cyber-cell',
    phone: '1930',
    phoneNote: '24/7 Toll-free national cyber helpline',
    portalLabel: 'cybercrime.gov.in',
    portalUrl: 'https://cybercrime.gov.in',
    availability: '24/7 Pan-India',
    whenToUse:
      'Call immediately if victimized by UPI/banking fraud, digital arrest scams, account hijacking, or financial cyber theft to freeze funds quickly.'
  },
  {
    id: 'india-portal',
    region: 'india',
    jurisdiction: 'India (All States & UTs)',
    authority: 'Ministry of Home Affairs (MHA)',
    serviceName: 'National Cyber Crime Reporting Portal',
    category: 'cyber-cell',
    portalLabel: 'cybercrime.gov.in',
    portalUrl: 'https://cybercrime.gov.in',
    availability: '24/7 Online Complaint & Tracking',
    whenToUse:
      'File formal cyber cell complaints for cyberbullying, impersonation, morphing/leaked media, stalking, hacking, and online crimes against women or children.'
  },
  {
    id: 'india-112',
    region: 'india',
    jurisdiction: 'India (All States & UTs)',
    authority: 'Emergency Response Support System (ERSS)',
    serviceName: 'National Emergency Number 112',
    category: 'emergency',
    phone: '112',
    phoneNote: 'Unified police, fire & medical dispatch',
    portalLabel: '112.gov.in',
    portalUrl: 'https://112.gov.in',
    availability: '24/7 Emergency',
    whenToUse:
      'Any immediate physical danger, offline retaliation threat from online bullies, or urgent crisis requiring rapid police intervention.'
  },
  {
    id: 'india-1098',
    region: 'india',
    jurisdiction: 'India Nationwide',
    authority: 'Ministry of Women & Child Development',
    serviceName: 'CHILDLINE India 1098',
    category: 'child-safety',
    phone: '1098',
    phoneNote: 'Free 24-hour emergency outreach for children',
    portalLabel: 'childlineindia.org',
    portalUrl: 'https://www.childlineindia.org',
    availability: '24/7 · 365 Days',
    whenToUse:
      'Confidential crisis intervention and rescue support for minors experiencing online grooming, exploitation, cyberbullying, or severe distress.'
  },
  {
    id: 'india-181',
    region: 'india',
    jurisdiction: 'India (State & National Integration)',
    authority: 'National & State Women Helplines',
    serviceName: 'Women Helpline 181',
    category: 'crisis-support',
    phone: '181',
    phoneNote: '24/7 toll-free women support line',
    secondaryChannel: 'NCW Domestic/Harassment support & cybercrime.gov.in',
    availability: '24/7 Toll-Free',
    whenToUse:
      'Guidance, shelter referral, and police coordination for women facing online stalking, non-consensual imagery, blackmail, or digital harassment.'
  },
  {
    id: 'india-certin',
    region: 'india',
    jurisdiction: 'India National Nodal Agency',
    authority: 'MeitY — CERT-In',
    serviceName: 'Indian Computer Emergency Response Team',
    category: 'cyber-cell',
    email: 'incident@cert-in.org.in',
    portalLabel: 'cert-in.org.in',
    portalUrl: 'https://www.cert-in.org.in',
    availability: '24/7 Incident Desk',
    whenToUse:
      'Report technical security incidents, phishing infrastructure, data breaches, ransomware, or server compromises.'
  },

  // ===================== USA =====================
  {
    id: 'usa-911',
    region: 'usa',
    jurisdiction: 'United States (All States)',
    authority: 'Local Law Enforcement & EMS',
    serviceName: 'Emergency Services 911',
    category: 'emergency',
    phone: '911',
    phoneNote: 'Immediate local police, fire & medical response',
    availability: '24/7 Nationwide',
    whenToUse:
      'Any immediate threat of physical violence, swatting, active self-harm emergency, or in-person danger stemming from online threats.'
  },
  {
    id: 'usa-fbi-ic3',
    region: 'usa',
    jurisdiction: 'United States (Federal)',
    authority: 'Federal Bureau of Investigation (FBI)',
    serviceName: 'Internet Crime Complaint Center (IC3) & FBI Tips',
    category: 'cyber-cell',
    phone: '1-800-225-5324',
    phoneNote: '1-800-CALL-FBI (Federal tip line)',
    secondaryChannel: 'FBI Tips Portal: tips.fbi.gov',
    portalLabel: 'ic3.gov',
    portalUrl: 'https://www.ic3.gov',
    availability: '24/7 Federal Intake',
    whenToUse:
      'Report cybercrime, online extortion/sextortion, account compromises, identity theft, or federal online threats.'
  },
  {
    id: 'usa-ncmec',
    region: 'usa',
    jurisdiction: 'United States (Federal Clearinghouse)',
    authority: 'NCMEC',
    serviceName: 'CyberTipline & Take It Down Tool',
    category: 'child-safety',
    phone: '1-800-843-5678',
    phoneNote: '24/7 hotline (1-800-THE-LOST)',
    secondaryChannel: 'Free image removal hash tool: takeitdown.ncmec.org',
    portalLabel: 'report.cybertip.org',
    portalUrl: 'https://report.cybertip.org',
    availability: '24/7 Clearinghouse',
    whenToUse:
      'Report online enticement, exploitation, or underage sextortion, and use Take It Down to block non-consensual explicit images of minors.'
  },
  {
    id: 'usa-988',
    region: 'usa',
    jurisdiction: 'United States (All States)',
    authority: 'SAMHSA National Network',
    serviceName: '988 Suicide & Crisis Lifeline',
    category: 'crisis-support',
    phone: '988',
    phoneNote: 'Call or text 988 · Free & confidential',
    portalLabel: '988lifeline.org',
    portalUrl: 'https://988lifeline.org',
    availability: '24/7 Call, Text & Chat',
    whenToUse:
      'Immediate emotional support if cyberbullying or online harassment is causing severe anxiety, hopelessness, or crisis distress.'
  },
  {
    id: 'usa-crisis-text',
    region: 'usa',
    jurisdiction: 'United States & Canada',
    authority: 'Crisis Text Line',
    serviceName: 'Text START to 741741',
    category: 'crisis-support',
    secondaryChannel: 'Text START or HOME to 741741',
    portalLabel: 'crisistextline.org',
    portalUrl: 'https://www.crisistextline.org',
    availability: '24/7 Free SMS Support',
    whenToUse:
      'Connect quietly via text message with a trained crisis counselor when speaking out loud feels unsafe or overwhelming.'
  },
  {
    id: 'usa-ftc-stopbullying',
    region: 'usa',
    jurisdiction: 'United States (Federal Agencies)',
    authority: 'FTC, CISA & U.S. Dept. of HHS',
    serviceName: 'ReportFraud, CISA & StopBullying.gov',
    category: 'cyber-cell',
    secondaryChannel: 'Technical cyber incidents: cisa.gov/report · Guidance: stopbullying.gov',
    portalLabel: 'reportfraud.ftc.gov',
    portalUrl: 'https://reportfraud.ftc.gov',
    availability: 'Federal Portals',
    whenToUse:
      'Report online scams and impersonation fraud to the FTC, technical cyber incidents to CISA, or access school cyberbullying steps on StopBullying.gov.'
  },

  // ===================== EUROPE =====================
  {
    id: 'eu-wide-112-europol',
    region: 'europe',
    jurisdiction: 'European Union (Pan-EU)',
    authority: 'EU 112 · Child Helpline Europe · Europol EC3',
    serviceName: 'EU 112, Child Helpline 116 111 & Europol Directory',
    category: 'emergency',
    phone: '112',
    phoneNote: 'EU Emergency 112 · Harmonized Child Helpline: 116 111',
    secondaryChannel: 'Child Helpline Network: 116 111 (toll-free across EU states)',
    portalLabel: 'europol.europa.eu/report-a-crime',
    portalUrl: 'https://www.europol.europa.eu/report-a-crime',
    availability: '24/7 Emergency & Directory',
    whenToUse:
      'Dial 112 for urgent danger anywhere in the EU, 116 111 for youth crisis/bullying support, or use Europol’s index to reach your country’s cybercrime police portal.'
  },
  {
    id: 'eu-uk-reportfraud',
    region: 'europe',
    jurisdiction: 'United Kingdom',
    authority: 'City of London Police & NSPCC',
    serviceName: 'Report Fraud (formerly Action Fraud) & Childline',
    category: 'cyber-cell',
    phone: '0300 123 2040',
    phoneNote: 'Report Fraud 24/7 · UK Emergency: 999',
    secondaryChannel: 'Childline UK (under 19): 0800 1111 · childline.org.uk',
    portalLabel: 'reportfraud.police.uk',
    portalUrl: 'https://www.reportfraud.police.uk',
    availability: '24/7 UK Reporting',
    whenToUse:
      'Report cybercrime, hacking, and online fraud across England, Wales, and Northern Ireland (Police Scotland: dial 101).'
  },
  {
    id: 'eu-france-3018',
    region: 'europe',
    jurisdiction: 'France',
    authority: 'Association e-Enfance & French Interior Ministry',
    serviceName: '3018 Cyberbullying Helpline & PHAROS',
    category: 'child-safety',
    phone: '3018',
    phoneNote: 'Toll-free 7/7 · Emergency Police: 17 · Fraud Info: 0 805 805 817',
    secondaryChannel: 'THESEE scams portal: masecurite.interieur.gouv.fr',
    portalLabel: 'internet-signalement.gouv.fr (PHAROS)',
    portalUrl: 'https://www.internet-signalement.gouv.fr',
    availability: '7 Days/Week · Trusted Flagger',
    whenToUse:
      '3018 provides fast social-media content takedowns for young victims of digital violence; report illegal online content via PHAROS.'
  },
  {
    id: 'eu-germany-bsi-bka',
    region: 'europe',
    jurisdiction: 'Germany',
    authority: 'BSI · BKA · State Police (Onlinewache)',
    serviceName: 'BSI Citizen Hotline & Police 110',
    category: 'cyber-cell',
    phone: '0800 274 1000',
    phoneNote: 'Free BSI Citizen Hotline · Police Emergency: 110',
    secondaryChannel: 'Youth Helpline (Nummer gegen Kummer): 116 111',
    portalLabel: 'bsi.bund.de',
    portalUrl: 'https://www.bsi.bund.de',
    availability: 'National Security & State Onlinewache',
    whenToUse:
      'Call BSI for IT security/phishing guidance, dial 110 for urgent threats, or file cybercrime reports at your state police Onlinewache.'
  },
  {
    id: 'eu-spain-incibe',
    region: 'europe',
    jurisdiction: 'Spain',
    authority: 'INCIBE (National Cybersecurity Institute)',
    serviceName: 'Helpline 017 — Tu Ayuda en Ciberseguridad',
    category: 'cyber-cell',
    phone: '017',
    phoneNote: 'Free & confidential nationwide (Emergency: 112)',
    secondaryChannel: 'WhatsApp: +34 900 116 117 · Telegram: @INCIBE017',
    portalLabel: 'incibe.es/linea-de-ayuda-en-ciberseguridad',
    portalUrl: 'https://www.incibe.es/linea-de-ayuda-en-ciberseguridad',
    availability: 'Daily Free Confidential Advice',
    whenToUse:
      'Free technical, legal, and psychosocial help for citizens, parents, and minors dealing with cyberbullying, grooming, or scams in Spain.'
  },
  {
    id: 'eu-italy-polizia-postale',
    region: 'europe',
    jurisdiction: 'Italy',
    authority: 'Polizia di Stato',
    serviceName: 'Polizia Postale e delle Sicurezza Cibernetica',
    category: 'cyber-cell',
    phone: '112',
    phoneNote: 'European Emergency Number in Italy',
    secondaryChannel: 'Online pre-complaints (SPID/CIE): denunceonline.poliziadistato.it',
    portalLabel: 'commissariatodips.it',
    portalUrl: 'https://www.commissariatodips.it',
    availability: '24/7 Emergency & Online Portal',
    whenToUse:
      'Specialized Italian State Police unit handling cyberbullying, sextortion, online scams, and digital identity theft.'
  },
  {
    id: 'eu-netherlands-politie',
    region: 'europe',
    jurisdiction: 'Netherlands',
    authority: 'Politie Nederland & Fraudehelpdesk',
    serviceName: 'Dutch Police 0900-8844 & Fraudehelpdesk',
    category: 'cyber-cell',
    phone: '0900 8844',
    phoneNote: 'Non-emergency (+31 343 57 8844 abroad) · Emergency: 112',
    secondaryChannel: 'Fraudehelpdesk: 088 786 7372 (fraudehelpdesk.nl)',
    portalLabel: 'politie.nl',
    portalUrl: 'https://www.politie.nl',
    availability: '24/7 Police · National Fraud Desk',
    whenToUse:
      'Report hacking, online extortion, and cybercrime to Dutch Police or get scam victim guidance from Fraudehelpdesk.'
  }
];
