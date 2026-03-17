// Bilingual Education & ELL Policy Data for All 50 US States
// Sources: State legislative records, Education Commission of the States,
// NCES, Colorin Colorado, New America Foundation, state DOE websites

export const POLICY_TYPES = {
  MANDATE: 'Mandate',
  PERMISSIVE: 'Permissive',
  RESTRICTIVE: 'Restrictive',
  DUAL_LANGUAGE: 'Dual-Language',
  NO_STATUTE: 'No Specific Statute',
};

export const STATUS = {
  ACTIVE: 'Active',
  REPEALED: 'Repealed',
  AMENDED: 'Amended',
};

export const POLICY_TYPE_COLORS = {
  [POLICY_TYPES.MANDATE]: '#2563eb',
  [POLICY_TYPES.PERMISSIVE]: '#16a34a',
  [POLICY_TYPES.RESTRICTIVE]: '#dc2626',
  [POLICY_TYPES.DUAL_LANGUAGE]: '#7c3aed',
  [POLICY_TYPES.NO_STATUTE]: '#6b7280',
};

export const policies = [
  // ── ALABAMA ──
  {
    state: 'Alabama',
    stateAbbr: 'AL',
    legislation: 'Federal Title III Compliance (No State Statute)',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'No dedicated state bilingual education statute. Schools must identify ELLs through Home Language Surveys and provide ESL instruction with certified teachers. Districts required to develop LEP Plans under federal law.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Home Language Survey required for all new students',
    notes: 'Operates entirely under federal framework (Title III, Title VI)',
    sourceUrl: 'https://www.alabamaachieves.org/english-learners/',
    sourceLabel: 'Alabama DOE - English Learners',
  },
  // ── ALASKA ──
  {
    state: 'Alaska',
    stateAbbr: 'AK',
    legislation: 'Federal Title III / WIDA Standards (No State Statute)',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'No state statutes regulate ESL or bilingual education. Alaska adopted WIDA ELD Standards (2021) and established the Seal of Biliteracy (2022). ELL students receive a 1.2x funding multiplier.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Minimum 8 English learners at one site for approved EL Plan of Service',
    notes: 'WIDA member; Seal of Biliteracy established 2022',
    sourceUrl: 'https://education.alaska.gov/esea/TitleIII-A',
    sourceLabel: 'Alaska DOE - Title III-A',
  },
  // ── ARIZONA ──
  {
    state: 'Arizona',
    stateAbbr: 'AZ',
    legislation: 'Proposition 203 (A.R.S. \u00A7 15-752, \u00A7 15-753)',
    year: 2000,
    policyType: POLICY_TYPES.RESTRICTIVE,
    description: 'Mandates Structured English Immersion (SEI) for all ELL students. Requires minimum 120 minutes daily ELD instruction (K-5) and 100 minutes (6-12). Parental waiver exception allows bilingual education.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All ELLs placed in SEI unless parents obtain waiver',
    notes: 'Only remaining state with active English-only ballot measure; A.R.S. \u00A7 15-756.01 (2019) updated SEI models',
  },
  // ── ARKANSAS ──
  {
    state: 'Arkansas',
    stateAbbr: 'AR',
    legislation: 'Act 663 of 2021',
    year: 2021,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Allows districts to offer Bilingual or Dual-Immersion programs with state approval while maintaining English as basic language of instruction. All districts required to offer ESL services.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Districts must submit annual English Learner Plan to state',
    notes: 'Recent legislation expanding bilingual program options',
  },
  // ── CALIFORNIA ──
  {
    state: 'California',
    stateAbbr: 'CA',
    legislation: 'Proposition 58 (California Ed for a Global Economy Initiative)',
    year: 2016,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Replaced the restrictive Proposition 227 (1998). Allows schools to offer bilingual programs including dual immersion without requiring parental waivers. Schools may choose bilingual education, sheltered English immersion, or dual immersion.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'No specific minimum threshold; based on district capacity',
    notes: 'Prop 227 (1998) had restricted bilingual ed; Prop 58 reversed that restriction. State Seal of Biliteracy (AB 815, 2011) was first in the nation.',
  },
  {
    state: 'California',
    stateAbbr: 'CA',
    legislation: 'Proposition 227 (English for the Children)',
    year: 1998,
    policyType: POLICY_TYPES.RESTRICTIVE,
    description: 'Required all public school instruction in English via Structured English Immersion. Severely restricted bilingual education programs statewide.',
    currentStatus: STATUS.REPEALED,
    ellTrigger: 'All ELL students placed in English immersion',
    notes: 'Repealed by Proposition 58 in 2016',
    repealedBy: 'Proposition 58',
    repealYear: 2016,
  },
  // ── COLORADO ──
  {
    state: 'Colorado',
    stateAbbr: 'CO',
    legislation: 'English Language Proficiency Act (ELPA); 1 CCR 301-10',
    year: 2009,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Gives local communities discretion in choosing educational approaches for ELL students. Districts may choose among ESL, bilingual education, or SEI. Adopted WIDA standards as Colorado ELP Standards.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'No state-mandated trigger; district discretion',
    notes: 'Amendment 31 (2002) would have imposed English-only but was defeated at the ballot. WIDA member.',
  },
  // ── CONNECTICUT ──
  {
    state: 'Connecticut',
    stateAbbr: 'CT',
    legislation: 'CGS \u00A7 10-17 et seq.',
    year: 1977,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Requires bilingual education programs when 20 or more students speak the same non-English native language. Programs provide up to 30 months of bilingual instruction with parent choice to enter.',
    currentStatus: STATUS.AMENDED,
    ellTrigger: '20+ students speaking same non-English language',
    notes: 'Amended 2023; exit requires both linguistic and academic mastery',
    amendedYear: 2023,
  },
  // ── DELAWARE ──
  {
    state: 'Delaware',
    stateAbbr: 'DE',
    legislation: 'Federal Title III Compliance (No State Statute)',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'No specific state statutes regulating ESL, bilingual education, or LEP. English is language of instruction; districts may offer bilingual or ESL programs. Uses WIDA ACCESS for ELLs 2.0.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Federal Title III applies; no state-specific trigger',
    notes: 'WIDA member (joined 2003); approximately 14,000 ELLs',
  },
  // ── FLORIDA ──
  {
    state: 'Florida',
    stateAbbr: 'FL',
    legislation: 'Florida Statutes \u00A7 1003.56; META Consent Decree (1990)',
    year: 1990,
    policyType: POLICY_TYPES.MANDATE,
    description: 'ELL students are entitled to programming appropriate to their proficiency level. Districts must use ESOL instructional strategies or home language instruction. Assessment upon enrollment determines service needs.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Home language survey triggers assessment; identification through English proficiency testing',
    notes: 'META Consent Decree (League of United Latin American Citizens v. State Board of Education) established comprehensive ELL framework',
  },
  // ── GEORGIA ──
  {
    state: 'Georgia',
    stateAbbr: 'GA',
    legislation: 'ESOL Program; HB 879 (Seal of Biliteracy, 2016)',
    year: 1981,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'ESOL program available K-12 but not mandated as bilingual education. Programs largely focus on English acquisition. Seal of Biliteracy established 2016 via HB 879.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Not explicitly specified; ESOL available K-12',
    notes: 'Over 108,000 ELLs served (FY 2019). No state-standardized assessments in languages other than English.',
  },
  // ── HAWAII ──
  {
    state: 'Hawaii',
    stateAbbr: 'HI',
    legislation: 'Multilingualism for Equitable Education Policy 105-14; Ka Papahana Kaiapuni (Policy 105-8, 1986)',
    year: 1986,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'ELL Program provides supplementary instruction and acculturation activities under Title VI and EEOA. Ka Papahana Kaiapuni Hawaiian language immersion program revitalizes native language.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Approximately 14% of students identified as ELs',
    notes: 'Top ELL languages: Ilokano, Chuukese, Marshallese, Tagalog, Spanish',
  },
  // ── IDAHO ──
  {
    state: 'Idaho',
    stateAbbr: 'ID',
    legislation: 'Idaho Administrative Code 08.02.03.002; Federal Title III',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Follows federal Title III mandates with ELD standards aligned to Common Core. No comprehensive state statute dedicated exclusively to bilingual education. Idaho EL Program assists LEAs.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Federal Title III applies',
    notes: 'WIDA member (joined 2015)',
  },
  // ── ILLINOIS ──
  {
    state: 'Illinois',
    stateAbbr: 'IL',
    legislation: 'Article 14C, Illinois School Code; 23 Illinois Admin. Code 228',
    year: 1976,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Requires transitional bilingual education for all identified English learners. Programs provide 3 years or until proficiency achieved. Native language plus English instruction in all required courses.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All identified English learners must be enrolled in transitional bilingual education',
    notes: 'No transfer before year 3 without parental approval and grade-level English proficiency',
  },
  // ── INDIANA ──
  {
    state: 'Indiana',
    stateAbbr: 'IN',
    legislation: 'Indiana Code \u00A7\u00A7 20-30-9-1 through 20-30-9-6; SB 267 (Biliteracy Certificate)',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'State policy provides bilingual-bicultural programs for qualified students using English and non-English languages with cultural content. Biliteracy Certificate recognizes dual language proficiency on diplomas.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Not explicitly specified; based on local capacity',
    notes: 'Indiana has 93,000+ ELs (2024)',
  },
  // ── IOWA ──
  {
    state: 'Iowa',
    stateAbbr: 'IA',
    legislation: 'Iowa Code 216.9; Federal ESEA Title III; Lau Plan Requirement',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'All districts required to have a Lau Plan regardless of EL enrollment. ELs are defined as students acquiring English proficiency with first language other than English. ELPA21 assessment measures growth.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All districts must have Lau Plan regardless of EL enrollment',
    notes: '6% of Iowa students are ELs. Top languages: Spanish, Vietnamese, Arabic, Bosnian, Karen.',
  },
  // ── KANSAS ──
  {
    state: 'Kansas',
    stateAbbr: 'KS',
    legislation: 'KSA 72-3609, 72-3614, 72-51-50',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Provides bilingual weighting funding formula for approved programs. State Board sets standards for identification, instruction, and exit. Qualified teachers defined and certified by state board.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'LEP definition: students excluded from participation due to inability to speak/read/write/understand English',
    notes: 'Bilingual weighting: FTE in approved programs \u00D7 0.395 or enrollment \u00D7 0.185 (whichever greater)',
  },
  // ── KENTUCKY ──
  {
    state: 'Kentucky',
    stateAbbr: 'KY',
    legislation: 'Federal Title III Compliance (No State Statute)',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'No state statutes on ESL or bilingual education. Federal Title III (Language Instruction for English Learner and Immigrant Students Act) applies. WIDA member.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Federal Title III requirements apply',
    notes: 'WIDA member (joined 2006); 38,852+ ELLs. Top languages: Spanish, Somali, Arabic.',
  },
  // ── LOUISIANA ──
  {
    state: 'Louisiana',
    stateAbbr: 'LA',
    legislation: 'Act 361 of 2013',
    year: 2013,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Creates process for parent petitions to local school boards for language immersion pathways if not currently offered. No comprehensive bilingual education mandate.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Parents may petition for language immersion pathways',
    notes: 'Minimal state support; federal Title VI and EEOA apply',
  },
  // ── MAINE ──
  {
    state: 'Maine',
    stateAbbr: 'ME',
    legislation: 'Title 20-A \u00A7 4701; Federal Title VI and EEOA',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'English is language of instruction but bilingual programs are allowed for dual English and second language proficiency. Schools must ensure meaningful access for Multilingual/ELL students under federal and Maine Human Rights Act.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Assessment required following home language survey',
    notes: 'ESOL services until student exits via WIDA ACCESS',
  },
  // ── MARYLAND ──
  {
    state: 'Maryland',
    stateAbbr: 'MD',
    legislation: 'Blueprint for Maryland\'s Future (2021); COMAR 13A.12.01.02',
    year: 2021,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Major 2021 reform increased per-pupil funding for ELLs and committed to recruiting bilingual staff. Goal shifted to bilingual and biliterate proficiency, not just English fluency.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Home language survey triggers assessment',
    notes: '105,000+ ELLs served. Top languages: Spanish, French, Arabic, Chinese, Urdu. WIDA member.',
  },
  // ── MASSACHUSETTS ──
  {
    state: 'Massachusetts',
    stateAbbr: 'MA',
    legislation: 'LOOK Act (2017); formerly Chapter 386 / Question 2 (2002)',
    year: 2017,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'The 2017 LOOK Act overturned the 2002 English-only mandate (Question 2), restoring districts\' ability to offer transitional bilingual education, dual language education, and other programs.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All non-English proficient children assessed and placed appropriately',
    notes: 'Seal of Biliteracy established. 90,000+ ELLs enrolled.',
  },
  {
    state: 'Massachusetts',
    stateAbbr: 'MA',
    legislation: 'Question 2 / Chapter 386 (English in Public Schools)',
    year: 2002,
    policyType: POLICY_TYPES.RESTRICTIVE,
    description: 'Eliminated transitional bilingual education in favor of sheltered English immersion (English-exclusive instruction). Required one year of intensive English instruction.',
    currentStatus: STATUS.REPEALED,
    ellTrigger: 'All non-English proficient children placed in English immersion',
    notes: 'Repealed by the LOOK Act in 2017',
    repealedBy: 'LOOK Act',
    repealYear: 2017,
  },
  // ── MICHIGAN ──
  {
    state: 'Michigan',
    stateAbbr: 'MI',
    legislation: 'Michigan Law 380.1233(1); Section 41 Bilingual Education',
    year: null,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Teachers must be endorsed in ESL or Bilingual Education. Recent requirements (2024-2025) mandate minimum 150 minutes separate language acquisition instruction for lower proficiency students with bilingual-credentialed teacher.',
    currentStatus: STATUS.AMENDED,
    ellTrigger: 'All LEP students must be offered ELL program',
    notes: 'MDE may withhold state funding for non-compliance. Strengthened 2024-2025.',
    amendedYear: 2024,
  },
  // ── MINNESOTA ──
  {
    state: 'Minnesota',
    stateAbbr: 'MN',
    legislation: 'Minnesota Statutes \u00A7\u00A7 124D.59-124D.61; LEAPS Act (2014)',
    year: 2014,
    policyType: POLICY_TYPES.MANDATE,
    description: 'LEAPS Act (2014) added emphasis on EL support. Requires identification criteria, language development instruction, written plans, professional development, and avoidance of isolation. SLIFE definition added.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Defined in \u00A7 124D.59; parent notification and withdrawal rights in \u00A7 124D.60',
    notes: 'Bilingual/multilingual seals authorized on diplomas',
  },
  // ── MISSISSIPPI ──
  {
    state: 'Mississippi',
    stateAbbr: 'MS',
    legislation: 'Federal Title III Compliance (No State Statute)',
    year: null,
    policyType: POLICY_TYPES.NO_STATUTE,
    description: 'No state mandate, dedicated funding, or strong professional development requirements. Most districts provide basic ESL services with limited resources. Few teachers prepared for bilingual instruction.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Federal Title III applies; no state-specific requirements',
    notes: '12,000+ ELLs. Top languages: Spanish, Arabic, Vietnamese, Chinese, Gujarati.',
  },
  // ── MISSOURI ──
  {
    state: 'Missouri',
    stateAbbr: 'MO',
    legislation: 'Federal Title III Compliance (No State Statute)',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'No dedicated state statute for bilingual education. DESE provides guidance and support. Missouri Seal of Biliteracy established 2017.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Federal Title III applies',
    notes: 'WIDA member (joined 2010); Seal of Biliteracy 2017',
  },
  // ── MONTANA ──
  {
    state: 'Montana',
    stateAbbr: 'MT',
    legislation: 'Montana Bilingual Education Act (1997)',
    year: 1997,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Ensures ELL students have access to bilingual instruction and culturally appropriate materials. Districts provide variety of Language Instruction Educational Program (LIEP) options.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Variety of LIEP options based on district programs',
    notes: 'WIDA member (joined 2011); offers ESL, bilingual, newcomer, and dual-language immersion programs',
  },
  // ── NEBRASKA ──
  {
    state: 'Nebraska',
    stateAbbr: 'NE',
    legislation: 'Nebraska Bilingual Education Act',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Permits bilingual education while recognizing English as official language. No specific enrollment threshold mandated at state level.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Based on federal Title III requirements',
    notes: 'Over 23,000 ELL students (2020-21). Common languages: Spanish, Karen, Arabic, Somali, Vietnamese.',
  },
  // ── NEVADA ──
  {
    state: 'Nevada',
    stateAbbr: 'NV',
    legislation: 'NRS \u00A7 388.406-407; AB 335 (2023)',
    year: 2023,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Permits and supports bilingual education with funding incentives. AB 335 (2023) provides 15% above basic allotment for emergent bilinguals and 5% for others.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'No specific statutory threshold',
    notes: 'Financial incentives for bilingual programs; 31%+ ELL concentration (highest density nationally)',
  },
  // ── NEW HAMPSHIRE ──
  {
    state: 'New Hampshire',
    stateAbbr: 'NH',
    legislation: 'Federal Title III Compliance (No State Statute)',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'No specific state statute regulating bilingual education. Permits ESL/ESOL programs; bilingual education requires Board approval. Relies on federal Title III compliance.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'No specific threshold',
    notes: 'WIDA member since 2003; approximately 5,000+ ELL students',
  },
  // ── NEW JERSEY ──
  {
    state: 'New Jersey',
    stateAbbr: 'NJ',
    legislation: 'N.J.A.C. 6A:15; N.J.S.A. 18A:35-18',
    year: 1975,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates bilingual education for districts with 20 or more multilingual learners in any single language classification K-12 district-wide. Regulations updated July 2023. Parental opt-out allowed.',
    currentStatus: STATUS.AMENDED,
    ellTrigger: '20+ multilingual learners in any single language classification, K-12 district-wide',
    notes: 'Districts with fewer than 20 may provide ESL or bilingual programs',
    amendedYear: 2023,
  },
  // ── NEW MEXICO ──
  {
    state: 'New Mexico',
    stateAbbr: 'NM',
    legislation: 'Bilingual Multicultural Education Act (22-23-1 NMSA 1978)',
    year: 1973,
    policyType: POLICY_TYPES.DUAL_LANGUAGE,
    description: 'First state in the nation to enact bilingual education law. Mandates bilingual multicultural education programs using both English and home/heritage language as medium of instruction. National model.',
    currentStatus: STATUS.AMENDED,
    ellTrigger: 'Based on federal Castaneda v. Pickard standards',
    notes: 'Expanded in 2004; pioneering legislation; 18.5% ELL concentration',
    amendedYear: 2004,
  },
  // ── NEW YORK ──
  {
    state: 'New York',
    stateAbbr: 'NY',
    legislation: 'Education Law \u00A73204; Commissioner\'s Regulations Part 154',
    year: 1981,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates bilingual education for qualifying populations. Since 2015 update, requires programs when 20+ ELL students of same grade and language exist districtwide. Programs include home language arts, ENL, and bilingual content instruction.',
    currentStatus: STATUS.AMENDED,
    ellTrigger: '20+ ELL students of same grade and language districtwide',
    notes: 'Major regulatory update in 2015',
    amendedYear: 2015,
  },
  // ── NORTH CAROLINA ──
  {
    state: 'North Carolina',
    stateAbbr: 'NC',
    legislation: 'State Board of Education Policy 16 NCAC 06D.0106(d)',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Permits various language assistance programs including Dual Language, Transitional Bilingual, and English Immersion. Policy-based rather than statutory mandate.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'No specific statutory threshold',
    notes: 'No comprehensive bilingual education statute; relies on state board policy and federal civil rights obligations',
  },
  // ── NORTH DAKOTA ──
  {
    state: 'North Dakota',
    stateAbbr: 'ND',
    legislation: 'NDCC Chapter 15.1-38; NDAC Chapter 67.1-02-03',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Permits EL programs but does not mandate a specific bilingual approach. Uses WIDA 2020 ELD Standards. Bilingual or ELD endorsement available for educators.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'No specific statutory threshold',
    notes: 'WIDA member',
  },
  // ── OHIO ──
  {
    state: 'Ohio',
    stateAbbr: 'OH',
    legislation: 'Ohio Revised Code \u00A7 3301.0731; Ohio Admin. Code 3301-13-11',
    year: 2008,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates ELL program identification and services. ELL teachers must have TESOL license or endorsement. Students may not be retained solely for English language deficiency.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All identified ELL students must receive services',
    notes: 'Grade retention protections for ELL students',
  },
  // ── OKLAHOMA ──
  {
    state: 'Oklahoma',
    stateAbbr: 'OK',
    legislation: '1975 Attorney General Ruling; Federal Title III',
    year: 1975,
    policyType: POLICY_TYPES.NO_STATUTE,
    description: 'No specific statute regulating ESL or bilingual education. Classes taught in English only, except as required by federal law. 1975 AG ruling requires remedial efforts for non-English speakers.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'No state requirement',
    notes: 'Federal Title III compliance required; WIDA ACCESS testing provided',
  },
  // ── OREGON ──
  {
    state: 'Oregon',
    stateAbbr: 'OR',
    legislation: 'ORS 336.079; ORS 327.345; OAR 584-410-0080',
    year: null,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates ELL courses for students unable to benefit from English-only classes. Does not mandate specific program model (bilingual vs. ESL), giving districts flexibility in delivery.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: '3% or more ELL students in district may qualify for training grants',
    notes: 'Flexibility in program model choice',
  },
  // ── PENNSYLVANIA ──
  {
    state: 'Pennsylvania',
    stateAbbr: 'PA',
    legislation: '22 Pa. Code \u00A7 4.26',
    year: null,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates appropriate language assistance services for all students with non-English dominant language. Schools must provide bilingual-bicultural or ESL instruction.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All students with non-English dominant language',
    notes: 'Must meet federal requirements (Title VI, EEOA, ESEA/ESSA)',
  },
  // ── RHODE ISLAND ──
  {
    state: 'Rhode Island',
    stateAbbr: 'RI',
    legislation: 'R.I. Gen. Laws \u00A7 16-54-13 et seq.; 200-RICR-20-30-3',
    year: null,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates Language Instruction Educational Programs (LIEP) for identified multilingual learners. Bilingual education serves MLLs at all English proficiency stages. Regulations updated 2024.',
    currentStatus: STATUS.AMENDED,
    ellTrigger: 'Based on identification as multilingual learner',
    notes: 'Updated regulations approved 2024 emphasizing bilingual approaches',
    amendedYear: 2024,
  },
  // ── SOUTH CAROLINA ──
  {
    state: 'South Carolina',
    stateAbbr: 'SC',
    legislation: 'English Education Act; Title 59, Chapter 38',
    year: 2024,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates classification and services for all identified English learners. Uses asset-based "multilingual learner" terminology.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All identified English learners',
    notes: 'Approximately 66,719 ELL students (2022). Common languages: Spanish, Russian, Vietnamese, Chinese, Arabic.',
  },
  // ── SOUTH DAKOTA ──
  {
    state: 'South Dakota',
    stateAbbr: 'SD',
    legislation: 'Federal Title III Only (No State Laws or Regulations)',
    year: null,
    policyType: POLICY_TYPES.NO_STATUTE,
    description: 'No state laws or regulations for LEP or bilingual programs. English-only approach at state level with federal Title III compliance only. No state funding provided for bilingual programs.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'None at state level',
    notes: 'WIDA member since 2008; approximately 6,500 ELL students',
  },
  // ── TENNESSEE ──
  {
    state: 'Tennessee',
    stateAbbr: 'TN',
    legislation: 'State Board Policy 3.207; English-Only Instruction Policy',
    year: null,
    policyType: POLICY_TYPES.RESTRICTIVE,
    description: 'English-only instruction policy prohibits use of languages other than English in public school instruction. Federal Title VI compliance required for ELL services.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'None at state level; federal compliance required',
    notes: 'One of few states with active English-only policy',
  },
  // ── TEXAS ──
  {
    state: 'Texas',
    stateAbbr: 'TX',
    legislation: 'Bilingual Education and Training Act (TEC \u00A729.051-29.064)',
    year: 1973,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates bilingual education for qualifying districts. Abolished the 1918 English-only teaching requirement. Bilingual and ESL programs are integral parts of total school program, based on TEKS and English Language Proficiency Standards.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: '20+ emergent bilingual students in any language classification at same grade level district-wide',
    notes: 'Landmark 1973 legislation (S.B. 121). SB 2185 addresses teacher certification shortage. Second largest ELL population nationally.',
  },
  // ── UTAH ──
  {
    state: 'Utah',
    stateAbbr: 'UT',
    legislation: 'Utah Code \u00A7 53F-2-502 (Dual Language Immersion); R277-488',
    year: 2008,
    policyType: POLICY_TYPES.DUAL_LANGUAGE,
    description: 'Mandates dual language immersion program options across the state. Over 330 schools serve 50,000+ students. Recent legislation (2024-25) provides emergency funding for districts with increased EL enrollment.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Based on identification of active speakers of other languages',
    notes: 'Approximately 60,000+ ELL students. Common languages: Spanish, Navajo, Arabic, Somali, Vietnamese.',
  },
  // ── VERMONT ──
  {
    state: 'Vermont',
    stateAbbr: 'VT',
    legislation: '16 Vermont Statutes \u00A7 4013; Act 128 (2022)',
    year: 2022,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates EL services and identification for all identified EL students age 3+. Act 128 (2022) expanded the definition of English learner. Home Language Survey required.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All identified EL students (age 3+)',
    notes: 'No specific bilingual education statute but mandates EL services',
  },
  // ── VIRGINIA ──
  {
    state: 'Virginia',
    stateAbbr: 'VA',
    legislation: 'Title 22.1, Code of Virginia; Dual Language Instruction Endorsement',
    year: null,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Schools must "endeavor" to provide English language instruction for identified LEP/EL students. Dual language instruction endorsement available for pre-K through grade 6. Parent notification required within 30 days.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All identified LEP/EL students',
    notes: 'Mandates effort; permits dual language programs',
  },
  // ── WASHINGTON ──
  {
    state: 'Washington',
    stateAbbr: 'WA',
    legislation: 'Transitional Bilingual Instruction Program (TBIP) - RCW 28A.180',
    year: 1979,
    policyType: POLICY_TYPES.MANDATE,
    description: 'Mandates bilingual instruction or approved alternative programs for eligible multilingual learners. Programs must build English competency without detriment to other languages or cultural identity.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'All eligible multilingual learners',
    notes: 'Statutory goal: "insure equal educational opportunity"',
  },
  // ── WEST VIRGINIA ──
  {
    state: 'West Virginia',
    stateAbbr: 'WV',
    legislation: 'Federal Title III Only (No State Statutes or Regulations)',
    year: null,
    policyType: POLICY_TYPES.NO_STATUTE,
    description: 'No state statutes or regulations for LEP or bilingual education. Federal Title III compliance required. Title III programs available.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'None at state level',
    notes: 'Approximately 2,000 ELL students',
  },
  // ── WISCONSIN ──
  {
    state: 'Wisconsin',
    stateAbbr: 'WI',
    legislation: 'Wisconsin Statute \u00A7 115.95 (Bilingual-Bicultural Education)',
    year: 1976,
    policyType: POLICY_TYPES.PERMISSIVE,
    description: 'Permits bilingual-bicultural education with state reimbursement incentives. 58 districts received BLBC state aid (2024-25), serving 25,427 eligible EL students (about 45% of all ELs in state).',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'Specific concentrations of LEP pupils in attendance areas',
    notes: 'State reimburses substantial portion of program costs',
  },
  // ── WYOMING ──
  {
    state: 'Wyoming',
    stateAbbr: 'WY',
    legislation: 'Wyoming Statute \u00A7 21-13-309(m)(v)(A); Federal Title III',
    year: null,
    policyType: POLICY_TYPES.NO_STATUTE,
    description: 'No comprehensive bilingual education statute. Federal Title III compliance required. Educators providing EL services must have ESL endorsement.',
    currentStatus: STATUS.ACTIVE,
    ellTrigger: 'None at state level; ESL endorsements: K-6, 5-8, 6-12, K-12',
    notes: 'WIDA member',
  },
];

// ── Source URLs for each policy (keyed by stateAbbr + legislation substring) ──
const SOURCE_URLS = {
  'AL': { url: 'https://www.alabamaachieves.org/english-learners/', label: 'Alabama DOE - English Learners' },
  'AK': { url: 'https://education.alaska.gov/esea/TitleIII-A', label: 'Alaska DOE - Title III-A' },
  'AZ': { url: 'https://www.azleg.gov/arsDetail/?title=15&chapter=7&article=3.1', label: 'AZ Legislature - A.R.S. Title 15 Ch. 7' },
  'AR': { url: 'https://www.arkleg.state.ar.us/Acts/FTPDocument?path=%2FACTS%2F2021R%2FPublic%2F&file=663.pdf&ddBiennession=2021%2F2021R', label: 'Arkansas Legislature - Act 663' },
  'CA-58': { url: 'https://www.cde.ca.gov/sp/ml/caedge.asp', label: 'CA DOE - CA Ed.G.E. Initiative (Prop 58)' },
  'CA-227': { url: 'https://www.cde.ca.gov/sp/ml/prop227intro.asp', label: 'CA DOE - Proposition 227 Report' },
  'CO': { url: 'https://www.cde.state.co.us/cde_english/eldrequirements', label: 'CO DOE - ELD Requirements' },
  'CT': { url: 'https://www.cga.ct.gov/current/pub/chap_164.htm#sec_10-17', label: 'CT Legislature - CGS § 10-17' },
  'DE': { url: 'https://education.delaware.gov/educators/academic-support/multilingual-learners/', label: 'Delaware DOE - Multilingual Learners' },
  'FL': { url: 'http://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&URL=1000-1099/1003/Sections/1003.56.html', label: 'FL Legislature - § 1003.56' },
  'GA': { url: 'https://gadoe.org/learning/esol-language-program/', label: 'Georgia DOE - ESOL Program' },
  'HI': { url: 'https://www.hawaiipublicschools.org/TeachingAndLearning/StudentLearning/Multilingualism/Pages/default.aspx', label: 'Hawaii DOE - Multilingualism' },
  'ID': { url: 'https://www.sde.idaho.gov/federal-programs/el/', label: 'Idaho DOE - English Learners' },
  'IL': { url: 'https://www.ilga.gov/legislation/ilcs/ilcs4.asp?DocName=010500050HArt%2E+14C&ActID=1005&ChapterID=17', label: 'IL Legislature - Article 14C School Code' },
  'IN': { url: 'https://iga.in.gov/laws/2024/ic/titles/20#20-30-9', label: 'IN Legislature - IC 20-30-9' },
  'IA': { url: 'https://educate.iowa.gov/pk-12/instruction/english-learners', label: 'Iowa DOE - English Learners' },
  'KS': { url: 'http://www.ksrevisor.org/statutes/chapters/ch72/072_036_0009.html', label: 'KS Legislature - KSA 72-3609' },
  'KY': { url: 'https://www.education.ky.gov/federal/progs/eng/Pages/default.aspx', label: 'Kentucky DOE - Title III' },
  'LA': { url: 'https://www.legis.la.gov/legis/Law.aspx?d=917094', label: 'LA Legislature - Act 361' },
  'ME': { url: 'https://www.maine.gov/doe/learning/multilinguallearner/policy', label: 'Maine DOE - ML Policy' },
  'MD': { url: 'https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/HB1300?ys=2021RS', label: 'MD Legislature - Blueprint for MD Future' },
  'MA-LOOK': { url: 'https://malegislature.gov/Laws/SessionLaws/Acts/2017/Chapter138', label: 'MA Legislature - LOOK Act' },
  'MA-Q2': { url: 'https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXII/Chapter71A', label: 'MA Legislature - Chapter 71A' },
  'MI': { url: 'https://www.legislature.mi.gov/(S(gu0s4bkvjp4n3mrcqp04lgva))/mileg.aspx?page=getObject&objectName=mcl-380-1233', label: 'MI Legislature - MCL 380.1233' },
  'MN': { url: 'https://www.revisor.mn.gov/statutes/cite/124D.59', label: 'MN Legislature - § 124D.59' },
  'MS': { url: 'https://www.mdek12.org/EL', label: 'Mississippi DOE - English Learners' },
  'MO': { url: 'https://dese.mo.gov/quality-schools/student-support-services/title-iii-english-learners', label: 'Missouri DESE - Title III English Learners' },
  'MT': { url: 'https://opi.mt.gov/Families-Students/Family-Student-Support/English-Learners', label: 'Montana OPI - English Learners' },
  'NE': { url: 'https://www.education.ne.gov/nce/english-learners/', label: 'Nebraska DOE - English Learners' },
  'NV': { url: 'https://www.leg.state.nv.us/nrs/NRS-388.html#NRS388Sec405', label: 'NV Legislature - NRS 388.405' },
  'NH': { url: 'https://www.education.nh.gov/partners/education-outside-classroom/multi-lingual-learner-education', label: 'NH DOE - Multi-Lingual Learner' },
  'NJ': { url: 'https://www.nj.gov/education/title3/district/program_blerequirements.shtml', label: 'NJ DOE - Bilingual Education Requirements' },
  'NM': { url: 'https://nmonesource.com/nmos/nmsa/en/item/4368/index.do#!fragment/zoupio-_Toc95492181', label: 'NM Legislature - NMSA 22-23' },
  'NY': { url: 'https://www.nysenate.gov/legislation/laws/EDN/3204', label: 'NY Senate - Education Law § 3204' },
  'NC': { url: 'https://www.dpi.nc.gov/districts-schools/classroom-resources/english-learners', label: 'NC DPI - English Learners' },
  'ND': { url: 'https://ndlegis.gov/cencode/t15-1c38.html', label: 'ND Legislature - NDCC 15.1-38' },
  'OH': { url: 'https://codes.ohio.gov/ohio-revised-code/section-3301.0731', label: 'OH Legislature - ORC § 3301.0731' },
  'OK': { url: 'https://sde.ok.gov/english-learners', label: 'Oklahoma DOE - English Learners' },
  'OR': { url: 'https://www.oregonlegislature.gov/bills_laws/ors/ors336.html', label: 'OR Legislature - ORS 336.079' },
  'PA': { url: 'https://www.pacodeandbulletin.gov/Display/pacode?file=/secure/pacode/data/022/chapter4/s4.26.html', label: 'PA Code - 22 Pa. Code § 4.26' },
  'RI': { url: 'http://webserver.rilin.state.ri.us/Statutes/TITLE16/16-54/INDEX.htm', label: 'RI Legislature - Title 16 Ch. 54' },
  'SC': { url: 'https://www.scstatehouse.gov/code/t59c038.php', label: 'SC Legislature - Title 59 Ch. 38' },
  'SD': { url: 'https://doe.sd.gov/title/iii.aspx', label: 'South Dakota DOE - Title III' },
  'TN': { url: 'https://www.tn.gov/education/families/student-support/english-learners.html', label: 'Tennessee DOE - English Learners' },
  'TX': { url: 'https://statutes.capitol.texas.gov/Docs/ED/htm/ED.29.htm#29.051', label: 'TX Legislature - TEC § 29.051' },
  'UT': { url: 'https://le.utah.gov/xcode/Title53F/Chapter2/53F-2-S502.html', label: 'UT Legislature - § 53F-2-502' },
  'VT': { url: 'https://legislature.vermont.gov/statutes/section/16/101/04013', label: 'VT Legislature - 16 VSA § 4013' },
  'VA': { url: 'https://law.lis.virginia.gov/vacodefull/title22.1/chapter14/', label: 'VA Code - Title 22.1 Ch. 14' },
  'WA': { url: 'https://app.leg.wa.gov/RCW/default.aspx?cite=28A.180', label: 'WA Legislature - RCW 28A.180' },
  'WV': { url: 'https://wvde.us/academics/grants', label: 'WV DOE - Federal Programs & Grants (Title III)' },
  'WI': { url: 'https://docs.legis.wisconsin.gov/statutes/statutes/115/vii/95', label: 'WI Legislature - § 115.95' },
  'WY': { url: 'https://wyoleg.gov/statutes/compress/title21.pdf', label: 'WY Legislature - Title 21' },
};

// Attach source URLs to policies
for (const policy of policies) {
  // Check for state-specific keys first (CA-58, CA-227, MA-LOOK, MA-Q2)
  let key = policy.stateAbbr;
  if (policy.stateAbbr === 'CA' && policy.legislation.includes('58')) key = 'CA-58';
  if (policy.stateAbbr === 'CA' && policy.legislation.includes('227')) key = 'CA-227';
  if (policy.stateAbbr === 'MA' && policy.legislation.includes('LOOK')) key = 'MA-LOOK';
  if (policy.stateAbbr === 'MA' && policy.legislation.includes('Question')) key = 'MA-Q2';

  const source = SOURCE_URLS[key];
  if (source) {
    policy.sourceUrl = source.url;
    policy.sourceLabel = source.label;
  }
}

// ── Utility Functions ──

export function getPoliciesByType(type) {
  return policies.filter(p => p.policyType === type);
}

export function getPoliciesByState(stateName) {
  return policies.filter(p => p.state === stateName);
}

export function getPoliciesByStatus(status) {
  return policies.filter(p => p.currentStatus === status);
}

export function getActivePolicies() {
  return policies.filter(p => p.currentStatus !== STATUS.REPEALED);
}

export function getUniqueStates() {
  return [...new Set(policies.map(p => p.state))].sort();
}

export function getStatePolicyType(stateAbbr) {
  const statePolicies = policies.filter(p => p.stateAbbr === stateAbbr && p.currentStatus !== STATUS.REPEALED);
  if (statePolicies.length === 0) return POLICY_TYPES.NO_STATUTE;
  // Return the most significant active policy type
  for (const type of [POLICY_TYPES.MANDATE, POLICY_TYPES.DUAL_LANGUAGE, POLICY_TYPES.RESTRICTIVE, POLICY_TYPES.PERMISSIVE, POLICY_TYPES.NO_STATUTE]) {
    if (statePolicies.some(p => p.policyType === type)) return type;
  }
  return POLICY_TYPES.PERMISSIVE;
}

export function getTimeline() {
  return policies
    .filter(p => p.year)
    .sort((a, b) => a.year - b.year);
}

export function getStats() {
  const active = getActivePolicies();
  const uniqueStates = getUniqueStates();
  const byType = {};
  for (const type of Object.values(POLICY_TYPES)) {
    byType[type] = new Set(active.filter(p => p.policyType === type).map(p => p.state)).size;
  }
  return {
    totalStates: uniqueStates.length,
    totalPolicies: policies.length,
    activePolicies: active.length,
    repealedPolicies: policies.filter(p => p.currentStatus === STATUS.REPEALED).length,
    byType,
  };
}
