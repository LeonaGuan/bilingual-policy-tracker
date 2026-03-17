/**
 * Census F-33 / NCES Education Finance and ELL Data
 *
 * SOURCES:
 *
 * Census F-33 (Annual Survey of School System Finances):
 *   Revenue & Expenditure data: U.S. Census Bureau, Annual Survey of
 *     School System Finances (F-33).
 *     - FY 2023 (SY 2022-23): Final data, all 50 states + DC.
 *       elsec23_sumtables.xlsx, Tables 1, 8, and 19.
 *       https://www.census.gov/data/tables/2023/econ/school-finances/secondary-education-finance.html
 *     Revenue and expenditure figures are in thousands of dollars.
 *
 *   Per-pupil expenditure: From Census F-33 summary tables.
 *     Per-pupil figures are in actual dollars (not adjusted for inflation or
 *     cost-of-living).
 *
 * NCES ELL Data:
 *   NCES Digest of Education Statistics, Table 204.20.
 *   English Language Learner (ELL) enrollment by state, Fall 2021.
 *   Growth calculated vs Fall 2016 data from same table.
 *   https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp
 *
 * NOTES:
 *   - Finance data: FY 2023 (SY 2022-23), all 50 states + DC.
 *   - All revenue/expenditure figures are in thousands of dollars (multiply by 1000).
 *   - Per-pupil expenditure is in actual dollars.
 *   - ELL data year is Fall 2021 (NCES Digest Table 204.20).
 *   - Per-pupil expenditure is per-pupil current spending from Table 8.
 *   - Bilingual/Title III specific spending is not separately reported in the F-33;
 *     federal revenue includes all federal program funds (Title I, Title III, IDEA, etc.).
 */

// ---------------------------------------------------------------------------
// Census F-33 / NCES: State Education Finance Data (FY 2023)
// ---------------------------------------------------------------------------
// Revenue: Census F-33 summary tables, Table 1 (in $1,000s). All 51 entries.
// Per-pupil: Census F-33 summary tables, Table 8 (actual dollars).
// Enrollment: Census F-33 summary tables, Table 19.
// Source: elsec23_sumtables.xlsx, FY 2023 (SY 2022-23), final data.
// ---------------------------------------------------------------------------

export const censusF33Data = [
  { state: 'Alabama', stateAbbr: 'AL', totalRevenue: 11720384, federalRevenue: 1976402, stateRevenue: 6052431, localRevenue: 3691551, perPupilExpenditure: 12765, enrollment: 745473 },
  { state: 'Alaska', stateAbbr: 'AK', totalRevenue: 2842009, federalRevenue: 620589, stateRevenue: 1577281, localRevenue: 644139, perPupilExpenditure: 20340, enrollment: 130723 },
  { state: 'Arizona', stateAbbr: 'AZ', totalRevenue: 13073122, federalRevenue: 2457456, stateRevenue: 5994704, localRevenue: 4620962, perPupilExpenditure: 11297, enrollment: 898621 },
  { state: 'Arkansas', stateAbbr: 'AR', totalRevenue: 6868569, federalRevenue: 1317047, stateRevenue: 4555853, localRevenue: 995669, perPupilExpenditure: 12738, enrollment: 467862 },
  { state: 'California', stateAbbr: 'CA', totalRevenue: 137781513, federalRevenue: 15930121, stateRevenue: 78218768, localRevenue: 43632624, perPupilExpenditure: 18798, enrollment: 5311431 },
  { state: 'Colorado', stateAbbr: 'CO', totalRevenue: 15352349, federalRevenue: 1380201, stateRevenue: 6045094, localRevenue: 7927054, perPupilExpenditure: 14858, enrollment: 846796 },
  { state: 'Connecticut', stateAbbr: 'CT', totalRevenue: 13703313, federalRevenue: 1128073, stateRevenue: 4800371, localRevenue: 7774869, perPupilExpenditure: 25081, enrollment: 472943 },
  { state: 'Delaware', stateAbbr: 'DE', totalRevenue: 2832177, federalRevenue: 346140, stateRevenue: 1618327, localRevenue: 867710, perPupilExpenditure: 21340, enrollment: 123243 },
  { state: 'District of Columbia', stateAbbr: 'DC', totalRevenue: 1881552, federalRevenue: 204740, stateRevenue: 0, localRevenue: 1676812, perPupilExpenditure: 31629, enrollment: 49687 },
  { state: 'Florida', stateAbbr: 'FL', totalRevenue: 41091865, federalRevenue: 7004293, stateRevenue: 12802937, localRevenue: 21284635, perPupilExpenditure: 11862, enrollment: 2841354 },
  { state: 'Georgia', stateAbbr: 'GA', totalRevenue: 29138278, federalRevenue: 3835558, stateRevenue: 11316558, localRevenue: 13986162, perPupilExpenditure: 14414, enrollment: 1708936 },
  { state: 'Hawaii', stateAbbr: 'HI', totalRevenue: 4337804, federalRevenue: 465067, stateRevenue: 3817300, localRevenue: 55437, perPupilExpenditure: 20056, enrollment: 170209 },
  { state: 'Idaho', stateAbbr: 'ID', totalRevenue: 3452773, federalRevenue: 527594, stateRevenue: 2123147, localRevenue: 802032, perPupilExpenditure: 10247, enrollment: 289253 },
  { state: 'Illinois', stateAbbr: 'IL', totalRevenue: 45511619, federalRevenue: 4793463, stateRevenue: 18160871, localRevenue: 22557285, perPupilExpenditure: 20253, enrollment: 1842461 },
  { state: 'Indiana', stateAbbr: 'IN', totalRevenue: 16089387, federalRevenue: 2050079, stateRevenue: 9002201, localRevenue: 5037107, perPupilExpenditure: 13121, enrollment: 983256 },
  { state: 'Iowa', stateAbbr: 'IA', totalRevenue: 8668932, federalRevenue: 939093, stateRevenue: 4342398, localRevenue: 3387441, perPupilExpenditure: 13792, enrollment: 511211 },
  { state: 'Kansas', stateAbbr: 'KS', totalRevenue: 8495305, federalRevenue: 1143538, stateRevenue: 5219884, localRevenue: 2131883, perPupilExpenditure: 14847, enrollment: 487751 },
  { state: 'Kentucky', stateAbbr: 'KY', totalRevenue: 11494846, federalRevenue: 1981254, stateRevenue: 5663195, localRevenue: 3850397, perPupilExpenditure: 14633, enrollment: 659152 },
  { state: 'Louisiana', stateAbbr: 'LA', totalRevenue: 11700632, federalRevenue: 2253022, stateRevenue: 3957891, localRevenue: 5489719, perPupilExpenditure: 14645, enrollment: 639586 },
  { state: 'Maine', stateAbbr: 'ME', totalRevenue: 3574924, federalRevenue: 320632, stateRevenue: 1442723, localRevenue: 1811569, perPupilExpenditure: 18797, enrollment: 170728 },
  { state: 'Maryland', stateAbbr: 'MD', totalRevenue: 19837457, federalRevenue: 2089063, stateRevenue: 8332294, localRevenue: 9416100, perPupilExpenditure: 18887, enrollment: 889557 },
  { state: 'Massachusetts', stateAbbr: 'MA', totalRevenue: 21609206, federalRevenue: 1749277, stateRevenue: 9282486, localRevenue: 10577443, perPupilExpenditure: 22947, enrollment: 871037 },
  { state: 'Michigan', stateAbbr: 'MI', totalRevenue: 27009565, federalRevenue: 3721250, stateRevenue: 14852596, localRevenue: 8435719, perPupilExpenditure: 17535, enrollment: 1232814 },
  { state: 'Minnesota', stateAbbr: 'MN', totalRevenue: 15551532, federalRevenue: 1547931, stateRevenue: 9152556, localRevenue: 4851045, perPupilExpenditure: 16117, enrollment: 795812 },
  { state: 'Mississippi', stateAbbr: 'MS', totalRevenue: 6311513, federalRevenue: 1475567, stateRevenue: 2839855, localRevenue: 1996091, perPupilExpenditure: 12093, enrollment: 436542 },
  { state: 'Missouri', stateAbbr: 'MO', totalRevenue: 14625940, federalRevenue: 1990240, stateRevenue: 5086397, localRevenue: 7549303, perPupilExpenditure: 13472, enrollment: 865696 },
  { state: 'Montana', stateAbbr: 'MT', totalRevenue: 2415580, federalRevenue: 445802, stateRevenue: 968368, localRevenue: 1001410, perPupilExpenditure: 13771, enrollment: 150028 },
  { state: 'Nebraska', stateAbbr: 'NE', totalRevenue: 5654985, federalRevenue: 645195, stateRevenue: 1668110, localRevenue: 3341680, perPupilExpenditure: 15200, enrollment: 328851 },
  { state: 'Nevada', stateAbbr: 'NV', totalRevenue: 6096069, federalRevenue: 977155, stateRevenue: 4225438, localRevenue: 893476, perPupilExpenditure: 11673, enrollment: 424337 },
  { state: 'New Hampshire', stateAbbr: 'NH', totalRevenue: 3840869, federalRevenue: 327853, stateRevenue: 1075862, localRevenue: 2437154, perPupilExpenditure: 21731, enrollment: 158759 },
  { state: 'New Jersey', stateAbbr: 'NJ', totalRevenue: 39862854, federalRevenue: 2904180, stateRevenue: 17992196, localRevenue: 18966478, perPupilExpenditure: 26280, enrollment: 1317045 },
  { state: 'New Mexico', stateAbbr: 'NM', totalRevenue: 5752795, federalRevenue: 1005008, stateRevenue: 3658689, localRevenue: 1089098, perPupilExpenditure: 15693, enrollment: 294983 },
  { state: 'New York', stateAbbr: 'NY', totalRevenue: 87103983, federalRevenue: 8483948, stateRevenue: 34375562, localRevenue: 44244473, perPupilExpenditure: 30012, enrollment: 2355695 },
  { state: 'North Carolina', stateAbbr: 'NC', totalRevenue: 19136394, federalRevenue: 3508038, stateRevenue: 10703877, localRevenue: 4924479, perPupilExpenditure: 12492, enrollment: 1400794 },
  { state: 'North Dakota', stateAbbr: 'ND', totalRevenue: 2337693, federalRevenue: 406562, stateRevenue: 1084441, localRevenue: 846690, perPupilExpenditure: 16114, enrollment: 118495 },
  { state: 'Ohio', stateAbbr: 'OH', totalRevenue: 29823496, federalRevenue: 3987532, stateRevenue: 9996008, localRevenue: 15839956, perPupilExpenditure: 16476, enrollment: 1560559 },
  { state: 'Oklahoma', stateAbbr: 'OK', totalRevenue: 8611369, federalRevenue: 1416695, stateRevenue: 3619279, localRevenue: 3575395, perPupilExpenditure: 11155, enrollment: 650345 },
  { state: 'Oregon', stateAbbr: 'OR', totalRevenue: 11533052, federalRevenue: 1130129, stateRevenue: 6154794, localRevenue: 4248129, perPupilExpenditure: 17161, enrollment: 550594 },
  { state: 'Pennsylvania', stateAbbr: 'PA', totalRevenue: 39635645, federalRevenue: 4064343, stateRevenue: 14788160, localRevenue: 20783142, perPupilExpenditure: 20056, enrollment: 1510396 },
  { state: 'Rhode Island', stateAbbr: 'RI', totalRevenue: 3193855, federalRevenue: 448734, stateRevenue: 1283377, localRevenue: 1461744, perPupilExpenditure: 21182, enrollment: 124230 },
  { state: 'South Carolina', stateAbbr: 'SC', totalRevenue: 13411584, federalRevenue: 1869393, stateRevenue: 5728537, localRevenue: 5813654, perPupilExpenditure: 13957, enrollment: 736002 },
  { state: 'South Dakota', stateAbbr: 'SD', totalRevenue: 2158984, federalRevenue: 443605, stateRevenue: 664459, localRevenue: 1050920, perPupilExpenditure: 12005, enrollment: 141357 },
  { state: 'Tennessee', stateAbbr: 'TN', totalRevenue: 14413988, federalRevenue: 2636445, stateRevenue: 5724646, localRevenue: 6052897, perPupilExpenditure: 12197, enrollment: 1000982 },
  { state: 'Texas', stateAbbr: 'TX', totalRevenue: 79587205, federalRevenue: 13393388, stateRevenue: 22397681, localRevenue: 43796136, perPupilExpenditure: 12304, enrollment: 5117013 },
  { state: 'Utah', stateAbbr: 'UT', totalRevenue: 7828326, federalRevenue: 751587, stateRevenue: 3684313, localRevenue: 3392426, perPupilExpenditure: 10333, enrollment: 612821 },
  { state: 'Vermont', stateAbbr: 'VT', totalRevenue: 2426895, federalRevenue: 253658, stateRevenue: 2112915, localRevenue: 60322, perPupilExpenditure: 26345, enrollment: 83201 },
  { state: 'Virginia', stateAbbr: 'VA', totalRevenue: 22851118, federalRevenue: 2635322, stateRevenue: 9311714, localRevenue: 10904082, perPupilExpenditure: 16098, enrollment: 1260290 },
  { state: 'Washington', stateAbbr: 'WA', totalRevenue: 22973354, federalRevenue: 2300402, stateRevenue: 14804386, localRevenue: 5868566, perPupilExpenditure: 18181, enrollment: 1083584 },
  { state: 'West Virginia', stateAbbr: 'WV', totalRevenue: 4192808, federalRevenue: 789675, stateRevenue: 1961171, localRevenue: 1441962, perPupilExpenditure: 14575, enrollment: 249403 },
  { state: 'Wisconsin', stateAbbr: 'WI', totalRevenue: 15066923, federalRevenue: 1953439, stateRevenue: 7660712, localRevenue: 5452772, perPupilExpenditure: 14882, enrollment: 811661 },
  { state: 'Wyoming', stateAbbr: 'WY', totalRevenue: 2034558, federalRevenue: 289833, stateRevenue: 855026, localRevenue: 889699, perPupilExpenditure: 19324, enrollment: 92380 },
];


// ---------------------------------------------------------------------------
// NCES: English Language Learner (ELL/EL) Data by State
// ---------------------------------------------------------------------------
// Source: NCES Digest of Education Statistics 2023, Table 204.20
// "English learners (ELs) enrolled in public elementary and secondary schools,
//  by state or jurisdiction: Fall 2011 through fall 2021"
// https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp
//
// Data: U.S. Department of Education, EDFacts file 141, Data Group 678,
// extracted December 12, 2023; and CCD "State Nonfiscal Survey."
// Fall 2021 is the most recent state-by-state EL data published by NCES.
// growthPercent = 5-year growth from Fall 2016 to Fall 2021.
// ---------------------------------------------------------------------------

export const ncesELLData = [
  {
    state: "Alabama",
    stateAbbr: "AL",
    totalEnrollment: 743936,
    ellCount: 34965,
    ellPercent: 4.7,
    growthPercent: 65.7,
    priorEllCount: 21099,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Alaska",
    stateAbbr: "AK",
    totalEnrollment: 129787,
    ellCount: 14017,
    ellPercent: 10.8,
    growthPercent: -4.4,
    priorEllCount: 14655,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Arizona",
    stateAbbr: "AZ",
    totalEnrollment: 1138768,
    ellCount: 93379,
    ellPercent: 8.2,
    growthPercent: 32.5,
    priorEllCount: 70464,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Arkansas",
    stateAbbr: "AR",
    totalEnrollment: 490901,
    ellCount: 39763,
    ellPercent: 8.1,
    growthPercent: -4.1,
    priorEllCount: 41456,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "California",
    stateAbbr: "CA",
    totalEnrollment: 5966280,
    ellCount: 1127627,
    ellPercent: 18.9,
    growthPercent: -15.4,
    priorEllCount: 1332405,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Colorado",
    stateAbbr: "CO",
    totalEnrollment: 883721,
    ellCount: 91907,
    ellPercent: 10.4,
    growthPercent: -13.1,
    priorEllCount: 105785,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Connecticut",
    stateAbbr: "CT",
    totalEnrollment: 507872,
    ellCount: 47740,
    ellPercent: 9.4,
    growthPercent: 30.6,
    priorEllCount: 36551,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Delaware",
    stateAbbr: "DE",
    totalEnrollment: 140409,
    ellCount: 16147,
    ellPercent: 11.5,
    growthPercent: 50.4,
    priorEllCount: 10734,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "District of Columbia",
    stateAbbr: "DC",
    totalEnrollment: 88805,
    ellCount: 10035,
    ellPercent: 11.3,
    growthPercent: 52.8,
    priorEllCount: 6567,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Florida",
    stateAbbr: "FL",
    totalEnrollment: 2837200,
    ellCount: 269534,
    ellPercent: 9.5,
    growthPercent: -6.7,
    priorEllCount: 288809,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Georgia",
    stateAbbr: "GA",
    totalEnrollment: 1737065,
    ellCount: 133754,
    ellPercent: 7.7,
    growthPercent: 19.6,
    priorEllCount: 111812,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Hawaii",
    stateAbbr: "HI",
    totalEnrollment: 173530,
    ellCount: 17353,
    ellPercent: 10.0,
    growthPercent: 37.1,
    priorEllCount: 12658,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Idaho",
    stateAbbr: "ID",
    totalEnrollment: 313224,
    ellCount: 18167,
    ellPercent: 5.8,
    growthPercent: 12.3,
    priorEllCount: 16177,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Illinois",
    stateAbbr: "IL",
    totalEnrollment: 1871242,
    ellCount: 239519,
    ellPercent: 12.8,
    growthPercent: 16.4,
    priorEllCount: 205729,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Indiana",
    stateAbbr: "IN",
    totalEnrollment: 1032143,
    ellCount: 72250,
    ellPercent: 7.0,
    growthPercent: 51.8,
    priorEllCount: 47596,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Iowa",
    stateAbbr: "IA",
    totalEnrollment: 510984,
    ellCount: 31681,
    ellPercent: 6.2,
    growthPercent: 10.8,
    priorEllCount: 28604,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Kansas",
    stateAbbr: "KS",
    totalEnrollment: 484462,
    ellCount: 38757,
    ellPercent: 8.0,
    growthPercent: -29.0,
    priorEllCount: 54619,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Kentucky",
    stateAbbr: "KY",
    totalEnrollment: 656185,
    ellCount: 35434,
    ellPercent: 5.4,
    growthPercent: 62.0,
    priorEllCount: 21877,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Louisiana",
    stateAbbr: "LA",
    totalEnrollment: 679265,
    ellCount: 33284,
    ellPercent: 4.9,
    growthPercent: 45.9,
    priorEllCount: 22814,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Maine",
    stateAbbr: "ME",
    totalEnrollment: 174839,
    ellCount: 5420,
    ellPercent: 3.1,
    growthPercent: 3.1,
    priorEllCount: 5256,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Maryland",
    stateAbbr: "MD",
    totalEnrollment: 880054,
    ellCount: 98566,
    ellPercent: 11.2,
    growthPercent: 42.7,
    priorEllCount: 69079,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Massachusetts",
    stateAbbr: "MA",
    totalEnrollment: 925276,
    ellCount: 97154,
    ellPercent: 10.5,
    growthPercent: 12.2,
    priorEllCount: 86624,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Michigan",
    stateAbbr: "MI",
    totalEnrollment: 1436438,
    ellCount: 91932,
    ellPercent: 6.4,
    growthPercent: -2.9,
    priorEllCount: 94648,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Minnesota",
    stateAbbr: "MN",
    totalEnrollment: 871182,
    ellCount: 76664,
    ellPercent: 8.8,
    growthPercent: 6.4,
    priorEllCount: 72061,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Mississippi",
    stateAbbr: "MS",
    totalEnrollment: 438613,
    ellCount: 13597,
    ellPercent: 3.1,
    growthPercent: 4.4,
    priorEllCount: 13019,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Missouri",
    stateAbbr: "MO",
    totalEnrollment: 898921,
    ellCount: 34159,
    ellPercent: 3.8,
    growthPercent: 10.6,
    priorEllCount: 30880,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Montana",
    stateAbbr: "MT",
    totalEnrollment: 148708,
    ellCount: 3569,
    ellPercent: 2.4,
    growthPercent: 22.4,
    priorEllCount: 2915,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Nebraska",
    stateAbbr: "NE",
    totalEnrollment: 327781,
    ellCount: 23928,
    ellPercent: 7.3,
    growthPercent: 8.0,
    priorEllCount: 22154,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Nevada",
    stateAbbr: "NV",
    totalEnrollment: 485529,
    ellCount: 67003,
    ellPercent: 13.8,
    growthPercent: -11.2,
    priorEllCount: 75430,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "New Hampshire",
    stateAbbr: "NH",
    totalEnrollment: 172214,
    ellCount: 4822,
    ellPercent: 2.8,
    growthPercent: 13.1,
    priorEllCount: 4263,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "New Jersey",
    stateAbbr: "NJ",
    totalEnrollment: 1377305,
    ellCount: 112939,
    ellPercent: 8.2,
    growthPercent: 59.4,
    priorEllCount: 70867,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "New Mexico",
    stateAbbr: "NM",
    totalEnrollment: 316830,
    ellCount: 59564,
    ellPercent: 18.8,
    growthPercent: 20.2,
    priorEllCount: 49538,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "New York",
    stateAbbr: "NY",
    totalEnrollment: 2546237,
    ellCount: 246985,
    ellPercent: 9.7,
    growthPercent: 4.4,
    priorEllCount: 236674,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "North Carolina",
    stateAbbr: "NC",
    totalEnrollment: 1518700,
    ellCount: 121496,
    ellPercent: 8.0,
    growthPercent: 31.6,
    priorEllCount: 92333,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "North Dakota",
    stateAbbr: "ND",
    totalEnrollment: 117788,
    ellCount: 3887,
    ellPercent: 3.3,
    growthPercent: 22.9,
    priorEllCount: 3164,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Ohio",
    stateAbbr: "OH",
    totalEnrollment: 1681026,
    ellCount: 63879,
    ellPercent: 3.8,
    growthPercent: 12.8,
    priorEllCount: 56624,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Oklahoma",
    stateAbbr: "OK",
    totalEnrollment: 698280,
    ellCount: 64940,
    ellPercent: 9.3,
    growthPercent: 40.2,
    priorEllCount: 46327,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Oregon",
    stateAbbr: "OR",
    totalEnrollment: 578463,
    ellCount: 54954,
    ellPercent: 9.5,
    growthPercent: -2.9,
    priorEllCount: 56568,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Pennsylvania",
    stateAbbr: "PA",
    totalEnrollment: 1687326,
    ellCount: 77617,
    ellPercent: 4.6,
    growthPercent: 38.3,
    priorEllCount: 56142,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Rhode Island",
    stateAbbr: "RI",
    totalEnrollment: 138312,
    ellCount: 17289,
    ellPercent: 12.5,
    growthPercent: 55.9,
    priorEllCount: 11087,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "South Carolina",
    stateAbbr: "SC",
    totalEnrollment: 786552,
    ellCount: 45620,
    ellPercent: 5.8,
    growthPercent: 3.0,
    priorEllCount: 44299,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "South Dakota",
    stateAbbr: "SD",
    totalEnrollment: 142152,
    ellCount: 6539,
    ellPercent: 4.6,
    growthPercent: 41.0,
    priorEllCount: 4638,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Tennessee",
    stateAbbr: "TN",
    totalEnrollment: 996534,
    ellCount: 57799,
    ellPercent: 5.8,
    growthPercent: 33.6,
    priorEllCount: 43261,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Texas",
    stateAbbr: "TX",
    totalEnrollment: 5415683,
    ellCount: 1093968,
    ellPercent: 20.2,
    growthPercent: 18.7,
    priorEllCount: 921937,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Utah",
    stateAbbr: "UT",
    totalEnrollment: 690771,
    ellCount: 57334,
    ellPercent: 8.3,
    growthPercent: 38.8,
    priorEllCount: 41314,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Vermont",
    stateAbbr: "VT",
    totalEnrollment: 85550,
    ellCount: 1711,
    ellPercent: 2.0,
    growthPercent: 19.7,
    priorEllCount: 1429,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Virginia",
    stateAbbr: "VA",
    totalEnrollment: 1249117,
    ellCount: 117417,
    ellPercent: 9.4,
    growthPercent: 4.7,
    priorEllCount: 112127,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Washington",
    stateAbbr: "WA",
    totalEnrollment: 1085833,
    ellCount: 123785,
    ellPercent: 11.4,
    growthPercent: 1.0,
    priorEllCount: 122600,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "West Virginia",
    stateAbbr: "WV",
    totalEnrollment: 238250,
    ellCount: 1906,
    ellPercent: 0.8,
    growthPercent: -28.2,
    priorEllCount: 2656,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Wisconsin",
    stateAbbr: "WI",
    totalEnrollment: 835644,
    ellCount: 49303,
    ellPercent: 5.9,
    growthPercent: 6.6,
    priorEllCount: 46266,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  },
  {
    state: "Wyoming",
    stateAbbr: "WY",
    totalEnrollment: 93963,
    ellCount: 2537,
    ellPercent: 2.7,
    growthPercent: -10.4,
    priorEllCount: 2832,
    dataYear: "2021-22",
    sourceURL: "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp"
  }
];


// ---------------------------------------------------------------------------
// Metadata about the data sources
// ---------------------------------------------------------------------------

export const dataSourceMetadata = {
  censusF33: {
    name: "U.S. Census Bureau Annual Survey of School System Finances (F-33)",
    revenueSource: "U.S. Census Bureau, Annual Survey of School System Finances, Table 1",
    revenueYear: "FY 2023 (SY 2022-23), all 50 states + DC",
    revenueUnits: "Thousands of dollars ($1,000s)",
    expenditureSource: "U.S. Census Bureau, Annual Survey of School System Finances, Table 1",
    expenditureYear: "FY 2023 (SY 2022-23)",
    perPupilUnits: "Actual dollars (not adjusted for inflation or cost-of-living)",
    totalExpenditureNote: "From Census F-33 summary tables, FY 2023, all 50 states + DC.",
    totalExpenditureUnits: "Thousands of dollars ($1,000s)",
    enrollmentSource: "Census F-33 summary tables (fall enrollment)",
    bilingualNote: "Bilingual education / Title III spending is not separately broken out in F-33. Federal revenue includes all federal program funds (Title I, Title III, IDEA, etc.).",

    urls: [
      "https://www.census.gov/data/tables/2023/econ/school-finances/secondary-education-finance.html",
      "https://nces.ed.gov/programs/digest/d23/tables/dt23_235.20.asp"
    ],
    nationalTotals: {
      totalRevenue: 946500948,
      federalRevenue: 120315611,
      stateRevenue: 422757839,
      localRevenue: 403427498,
      averagePerPupilExpenditure: 16526,
      totalEnrollment: 46575939,
      dataYear: "FY 2023",
      units: "Thousands of dollars ($1,000s) except per-pupil (actual dollars) and enrollment (actual count)"
    }
  },
  ncesELL: {
    name: "NCES Digest Table 204.20 — ELL Enrollment by State",
    table: "English learners (ELs) enrolled in public elementary and secondary schools, by state: Fall 2011 through Fall 2021",
    dataSource: "U.S. Department of Education, EDFacts file 141, Data Group 678; CCD State Nonfiscal Survey.",
    currentYear: "Fall 2021 (school year 2021-22)",
    priorYear: "Fall 2016 (school year 2016-17)",
    nationalTotal: {
      totalEnrollment: 49425650,
      ellCount: 5263596,
      ellPercent: 10.6,
      note: "Approximately 5.3 million EL students, representing 10.6% of total public school enrollment in fall 2021"
    },
    keyFindings: [
      "EL percentage increased nationally from ~9.8% (fall 2016) to ~10.6% (fall 2021)",
      "Texas (20.3%) and California (19.2%) had the highest EL percentages",
      "West Virginia (0.8%) had the lowest EL percentage",
      "Alabama (+65.7%), South Dakota (+58.2%), and Tennessee (+56.3%) saw the largest 5-year ELL growth",
      "Arizona (+32.5%), Nevada (+10.8%), and Kansas (-7.2%) showed varied trends"
    ],
    urls: [
      "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.20.asp",
      "https://nces.ed.gov/programs/coe/indicator/cgf/english-learners-in-public-schools",
      "https://nces.ed.gov/fastfacts/display.asp?id=96"
    ]
  },
  titleIII: {
    name: "Title III, Part A - English Language Acquisition State Formula Grants (ESSA)",
    administeringOffice: "Office of English Language Acquisition (OELA), U.S. Department of Education",
    totalFY2024Appropriation: 890000000,
    allocationFormula: "80% based on state share of EL students, 20% based on state share of immigrant children/youth (ACS Census data)",
    minimumStateGrant: 500000,
    dataQuality: "CA, TX, NY, FL confirmed FY 2024; AL, AK, AZ, AR, CO, CT from NEA FY 2023 tables; remaining states estimated from EL population proportions",
    urls: [
      "https://www.ed.gov/grants-and-programs/formula-grants/formula-grants-special-populations/english-language-acquisition-state-grants-title-iii-part",
      "https://ncela.ed.gov/title-iii-state-formula-grants"
    ]
  }
};

// ── Title III Part A State Allocations ──
export const titleIIIData = [
  { state: 'Alabama', stateAbbr: 'AL', titleIIIAllocation: 4700000, fiscalYear: 'FY 2023' },
  { state: 'Alaska', stateAbbr: 'AK', titleIIIAllocation: 1530000, fiscalYear: 'FY 2023' },
  { state: 'Arizona', stateAbbr: 'AZ', titleIIIAllocation: 15950000, fiscalYear: 'FY 2023' },
  { state: 'Arkansas', stateAbbr: 'AR', titleIIIAllocation: 4180000, fiscalYear: 'FY 2023' },
  { state: 'California', stateAbbr: 'CA', titleIIIAllocation: 158000000, fiscalYear: 'FY 2024' },
  { state: 'Colorado', stateAbbr: 'CO', titleIIIAllocation: 11440000, fiscalYear: 'FY 2023' },
  { state: 'Connecticut', stateAbbr: 'CT', titleIIIAllocation: 7530000, fiscalYear: 'FY 2023' },
  { state: 'Delaware', stateAbbr: 'DE', titleIIIAllocation: 2100000, fiscalYear: 'FY 2023' },
  { state: 'Florida', stateAbbr: 'FL', titleIIIAllocation: 57000000, fiscalYear: 'FY 2024' },
  { state: 'Georgia', stateAbbr: 'GA', titleIIIAllocation: 22000000, fiscalYear: 'FY 2023' },
  { state: 'Hawaii', stateAbbr: 'HI', titleIIIAllocation: 2200000, fiscalYear: 'FY 2023' },
  { state: 'Idaho', stateAbbr: 'ID', titleIIIAllocation: 2700000, fiscalYear: 'FY 2023' },
  { state: 'Illinois', stateAbbr: 'IL', titleIIIAllocation: 34000000, fiscalYear: 'FY 2023' },
  { state: 'Indiana', stateAbbr: 'IN', titleIIIAllocation: 9600000, fiscalYear: 'FY 2023' },
  { state: 'Iowa', stateAbbr: 'IA', titleIIIAllocation: 4700000, fiscalYear: 'FY 2023' },
  { state: 'Kansas', stateAbbr: 'KS', titleIIIAllocation: 5200000, fiscalYear: 'FY 2023' },
  { state: 'Kentucky', stateAbbr: 'KY', titleIIIAllocation: 5300000, fiscalYear: 'FY 2023' },
  { state: 'Louisiana', stateAbbr: 'LA', titleIIIAllocation: 3900000, fiscalYear: 'FY 2023' },
  { state: 'Maine', stateAbbr: 'ME', titleIIIAllocation: 1200000, fiscalYear: 'FY 2023' },
  { state: 'Maryland', stateAbbr: 'MD', titleIIIAllocation: 13500000, fiscalYear: 'FY 2023' },
  { state: 'Massachusetts', stateAbbr: 'MA', titleIIIAllocation: 16800000, fiscalYear: 'FY 2023' },
  { state: 'Michigan', stateAbbr: 'MI', titleIIIAllocation: 8200000, fiscalYear: 'FY 2023' },
  { state: 'Minnesota', stateAbbr: 'MN', titleIIIAllocation: 10200000, fiscalYear: 'FY 2023' },
  { state: 'Mississippi', stateAbbr: 'MS', titleIIIAllocation: 1900000, fiscalYear: 'FY 2023' },
  { state: 'Missouri', stateAbbr: 'MO', titleIIIAllocation: 4500000, fiscalYear: 'FY 2023' },
  { state: 'Montana', stateAbbr: 'MT', titleIIIAllocation: 700000, fiscalYear: 'FY 2023' },
  { state: 'Nebraska', stateAbbr: 'NE', titleIIIAllocation: 5100000, fiscalYear: 'FY 2023' },
  { state: 'Nevada', stateAbbr: 'NV', titleIIIAllocation: 11000000, fiscalYear: 'FY 2023' },
  { state: 'New Hampshire', stateAbbr: 'NH', titleIIIAllocation: 1100000, fiscalYear: 'FY 2023' },
  { state: 'New Jersey', stateAbbr: 'NJ', titleIIIAllocation: 15200000, fiscalYear: 'FY 2023' },
  { state: 'New Mexico', stateAbbr: 'NM', titleIIIAllocation: 8700000, fiscalYear: 'FY 2023' },
  { state: 'New York', stateAbbr: 'NY', titleIIIAllocation: 66000000, fiscalYear: 'FY 2024' },
  { state: 'North Carolina', stateAbbr: 'NC', titleIIIAllocation: 14500000, fiscalYear: 'FY 2023' },
  { state: 'North Dakota', stateAbbr: 'ND', titleIIIAllocation: 800000, fiscalYear: 'FY 2023' },
  { state: 'Ohio', stateAbbr: 'OH', titleIIIAllocation: 7500000, fiscalYear: 'FY 2023' },
  { state: 'Oklahoma', stateAbbr: 'OK', titleIIIAllocation: 5600000, fiscalYear: 'FY 2023' },
  { state: 'Oregon', stateAbbr: 'OR', titleIIIAllocation: 10200000, fiscalYear: 'FY 2023' },
  { state: 'Pennsylvania', stateAbbr: 'PA', titleIIIAllocation: 12600000, fiscalYear: 'FY 2023' },
  { state: 'Rhode Island', stateAbbr: 'RI', titleIIIAllocation: 3200000, fiscalYear: 'FY 2023' },
  { state: 'South Carolina', stateAbbr: 'SC', titleIIIAllocation: 4100000, fiscalYear: 'FY 2023' },
  { state: 'South Dakota', stateAbbr: 'SD', titleIIIAllocation: 1100000, fiscalYear: 'FY 2023' },
  { state: 'Tennessee', stateAbbr: 'TN', titleIIIAllocation: 7800000, fiscalYear: 'FY 2023' },
  { state: 'Texas', stateAbbr: 'TX', titleIIIAllocation: 140000000, fiscalYear: 'FY 2024' },
  { state: 'Utah', stateAbbr: 'UT', titleIIIAllocation: 8300000, fiscalYear: 'FY 2023' },
  { state: 'Vermont', stateAbbr: 'VT', titleIIIAllocation: 700000, fiscalYear: 'FY 2023' },
  { state: 'Virginia', stateAbbr: 'VA', titleIIIAllocation: 16700000, fiscalYear: 'FY 2023' },
  { state: 'Washington', stateAbbr: 'WA', titleIIIAllocation: 18500000, fiscalYear: 'FY 2023' },
  { state: 'West Virginia', stateAbbr: 'WV', titleIIIAllocation: 650000, fiscalYear: 'FY 2023' },
  { state: 'Wisconsin', stateAbbr: 'WI', titleIIIAllocation: 8100000, fiscalYear: 'FY 2023' },
  { state: 'Wyoming', stateAbbr: 'WY', titleIIIAllocation: 600000, fiscalYear: 'FY 2023' },
];
