import { Judge } from '../types';

export const AUSTRALIAN_JUDGES: Judge[] = [
  // High Court of Australia
  {
    id: 'hc-1',
    name: 'Susan Kiefel',
    court: 'High Court of Australia',
    position: 'Chief Justice',
    state: 'QLD',
    appointedBy: 'Tony Abbott',
    appointedDate: '2017',
    previousRole: 'Federal Court Judge',
    email: 'enquiries@hcourt.gov.au'
  },
  {
    id: 'hc-2',
    name: 'Patrick Keane',
    court: 'High Court of Australia',
    position: 'Justice',
    state: 'QLD',
    appointedBy: 'Tony Abbott',
    appointedDate: '2013',
    previousRole: 'Queensland Court of Appeal'
  },
  {
    id: 'hc-3',
    name: 'Michelle Gordon',
    court: 'High Court of Australia',
    position: 'Justice',
    state: 'VIC',
    appointedBy: 'Tony Abbott',
    appointedDate: '2015',
    previousRole: 'Federal Court Judge'
  },
  {
    id: 'hc-4',
    name: 'James Edelman',
    court: 'High Court of Australia',
    position: 'Justice',
    state: 'WA',
    appointedBy: 'Malcolm Turnbull',
    appointedDate: '2017',
    previousRole: 'Federal Court Judge'
  },
  {
    id: 'hc-5',
    name: 'Simon Steward',
    court: 'High Court of Australia',
    position: 'Justice',
    state: 'VIC',
    appointedBy: 'Scott Morrison',
    appointedDate: '2020',
    previousRole: 'Federal Court Judge'
  },
  {
    id: 'hc-6',
    name: 'Jacqueline Gleeson',
    court: 'High Court of Australia',
    position: 'Justice',
    state: 'NSW',
    appointedBy: 'Scott Morrison',
    appointedDate: '2021',
    previousRole: 'Federal Court Judge'
  },
  {
    id: 'hc-7',
    name: 'Jayne Jagot',
    court: 'High Court of Australia',
    position: 'Justice',
    state: 'NSW',
    appointedBy: 'Anthony Albanese',
    appointedDate: '2022',
    previousRole: 'Federal Court Judge'
  },

  // Federal Court of Australia - Chief Justice
  {
    id: 'fc-1',
    name: 'Debra Mortimer',
    court: 'Federal Court of Australia',
    position: 'Chief Justice',
    state: 'NSW',
    appointedBy: 'Anthony Albanese',
    appointedDate: '2023',
    previousRole: 'Federal Court Judge'
  },

  // Federal Court of Australia - NSW
  {
    id: 'fc-nsw-1',
    name: 'Arthur Emmett',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'NSW',
    appointedBy: 'John Howard',
    appointedDate: '2001',
    previousRole: 'NSW Supreme Court'
  },
  {
    id: 'fc-nsw-2',
    name: 'Michael Lee',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'NSW',
    appointedBy: 'Julia Gillard',
    appointedDate: '2013',
    previousRole: 'NSW Bar'
  },
  {
    id: 'fc-nsw-3',
    name: 'Sarah Derrington',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'NSW',
    appointedBy: 'Malcolm Turnbull',
    appointedDate: '2017',
    previousRole: 'Queensland Supreme Court'
  },

  // Federal Court of Australia - VIC
  {
    id: 'fc-vic-1',
    name: 'David Beach',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'VIC',
    appointedBy: 'John Howard',
    appointedDate: '2006',
    previousRole: 'Victorian Bar'
  },
  {
    id: 'fc-vic-2',
    name: 'John Middleton',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'VIC',
    appointedBy: 'Kevin Rudd',
    appointedDate: '2009',
    previousRole: 'Victorian Supreme Court'
  },
  {
    id: 'fc-vic-3',
    name: 'Melissa Perry',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'VIC',
    appointedBy: 'Julia Gillard',
    appointedDate: '2013',
    previousRole: 'Victorian Bar'
  },

  // Federal Court of Australia - QLD
  {
    id: 'fc-qld-1',
    name: 'John Logan',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'QLD',
    appointedBy: 'John Howard',
    appointedDate: '2005',
    previousRole: 'Queensland Supreme Court'
  },
  {
    id: 'fc-qld-2',
    name: 'Berna Collier',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'QLD',
    appointedBy: 'Julia Gillard',
    appointedDate: '2012',
    previousRole: 'Queensland Supreme Court'
  },
  {
    id: 'fc-qld-3',
    name: 'Darryl Rangiah',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'QLD',
    appointedBy: 'Malcolm Turnbull',
    appointedDate: '2017',
    previousRole: 'Queensland Bar'
  },

  // Federal Court of Australia - WA
  {
    id: 'fc-wa-1',
    name: 'John Gilmour',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'WA',
    appointedBy: 'John Howard',
    appointedDate: '2004',
    previousRole: 'WA Supreme Court'
  },
  {
    id: 'fc-wa-2',
    name: 'Antony Siopis',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'WA',
    appointedBy: 'Julia Gillard',
    appointedDate: '2012',
    previousRole: 'WA Bar'
  },

  // Federal Court of Australia - SA
  {
    id: 'fc-sa-1',
    name: 'David Bleby',
    court: 'Federal Court of Australia',
    position: 'Justice',
    state: 'SA',
    appointedBy: 'John Howard',
    appointedDate: '2003',
    previousRole: 'SA Supreme Court'
  },

  // Federal Circuit and Family Court of Australia - Chief Judges
  {
    id: 'fcfc-1',
    name: 'William Alstergren',
    court: 'Federal Circuit and Family Court of Australia',
    position: 'Chief Justice',
    state: 'NSW',
    appointedBy: 'Scott Morrison',
    appointedDate: '2021',
    previousRole: 'Federal Circuit Court'
  },
  {
    id: 'fcfc-2',
    name: 'Helen Steer',
    court: 'Federal Circuit and Family Court of Australia',
    position: 'Deputy Chief Justice',
    state: 'VIC',
    appointedBy: 'Scott Morrison',
    appointedDate: '2021',
    previousRole: 'Family Court Judge'
  },

  // Federal Circuit and Family Court - Selected Judges
  {
    id: 'fcfc-nsw-1',
    name: 'Garry Watts',
    court: 'Federal Circuit and Family Court of Australia',
    position: 'Judge',
    state: 'NSW',
    appointedBy: 'John Howard',
    appointedDate: '2005',
    previousRole: 'NSW Bar'
  },
  {
    id: 'fcfc-vic-1',
    name: 'Jennifer Boland',
    court: 'Federal Circuit and Family Court of Australia',
    position: 'Judge',
    state: 'VIC',
    appointedBy: 'Kevin Rudd',
    appointedDate: '2009',
    previousRole: 'Victorian Bar'
  },
  {
    id: 'fcfc-qld-1',
    name: 'Salvatore Vasta',
    court: 'Federal Circuit and Family Court of Australia',
    position: 'Judge',
    state: 'QLD',
    appointedBy: 'John Howard',
    appointedDate: '2003',
    previousRole: 'Queensland Bar'
  },

  // NSW Supreme Court
  {
    id: 'nsw-sc-1',
    name: 'Andrew Bell',
    court: 'NSW Supreme Court',
    position: 'Chief Justice',
    state: 'NSW',
    appointedBy: 'NSW Government',
    appointedDate: '2022',
    previousRole: 'NSW Court of Appeal'
  },
  {
    id: 'nsw-sc-2',
    name: 'Julie Ward',
    court: 'NSW Supreme Court',
    position: 'President of Court of Appeal',
    state: 'NSW',
    appointedBy: 'NSW Government',
    appointedDate: '2021',
    previousRole: 'NSW Supreme Court Judge'
  },
  {
    id: 'nsw-sc-3',
    name: 'Robert Beech-Jones',
    court: 'NSW Supreme Court',
    position: 'Justice of Appeal',
    state: 'NSW',
    appointedBy: 'NSW Government',
    appointedDate: '2018',
    previousRole: 'NSW Supreme Court Judge'
  },
  {
    id: 'nsw-sc-4',
    name: 'Stephen Rothman',
    court: 'NSW Supreme Court',
    position: 'Justice',
    state: 'NSW',
    appointedBy: 'NSW Government',
    appointedDate: '2007',
    previousRole: 'NSW Bar'
  },
  {
    id: 'nsw-sc-5',
    name: 'Ian Harrison',
    court: 'NSW Supreme Court',
    position: 'Justice',
    state: 'NSW',
    appointedBy: 'NSW Government',
    appointedDate: '2008',
    previousRole: 'NSW Bar'
  },

  // Victorian Supreme Court
  {
    id: 'vic-sc-1',
    name: 'Anne Ferguson',
    court: 'Victorian Supreme Court',
    position: 'Chief Justice',
    state: 'VIC',
    appointedBy: 'Victorian Government',
    appointedDate: '2017',
    previousRole: 'Victorian Court of Appeal'
  },
  {
    id: 'vic-sc-2',
    name: 'Chris Maxwell',
    court: 'Victorian Supreme Court',
    position: 'President of Court of Appeal',
    state: 'VIC',
    appointedBy: 'Victorian Government',
    appointedDate: '2005',
    previousRole: 'Victorian Bar'
  },
  {
    id: 'vic-sc-3',
    name: 'Phillip Priest',
    court: 'Victorian Supreme Court',
    position: 'Justice of Appeal',
    state: 'VIC',
    appointedBy: 'Victorian Government',
    appointedDate: '2008',
    previousRole: 'Victorian Supreme Court'
  },
  {
    id: 'vic-sc-4',
    name: 'John Dixon',
    court: 'Victorian Supreme Court',
    position: 'Justice',
    state: 'VIC',
    appointedBy: 'Victorian Government',
    appointedDate: '2006',
    previousRole: 'Victorian Bar'
  },
  {
    id: 'vic-sc-5',
    name: 'Lex Lasry',
    court: 'Victorian Supreme Court',
    position: 'Justice',
    state: 'VIC',
    appointedBy: 'Victorian Government',
    appointedDate: '2007',
    previousRole: 'Victorian Bar'
  },

  // Queensland Supreme Court
  {
    id: 'qld-sc-1',
    name: 'Helen Bowskill',
    court: 'Queensland Supreme Court',
    position: 'Chief Justice',
    state: 'QLD',
    appointedBy: 'Queensland Government',
    appointedDate: '2022',
    previousRole: 'Queensland Court of Appeal'
  },
  {
    id: 'qld-sc-2',
    name: 'Debra Mullins',
    court: 'Queensland Supreme Court',
    position: 'President of Court of Appeal',
    state: 'QLD',
    appointedBy: 'Queensland Government',
    appointedDate: '2017',
    previousRole: 'Queensland Supreme Court'
  },
  {
    id: 'qld-sc-3',
    name: 'Philip Morrison',
    court: 'Queensland Supreme Court',
    position: 'Justice of Appeal',
    state: 'QLD',
    appointedBy: 'Queensland Government',
    appointedDate: '2009',
    previousRole: 'Queensland Supreme Court'
  },
  {
    id: 'qld-sc-4',
    name: 'Peter Applegarth',
    court: 'Queensland Supreme Court',
    position: 'Justice',
    state: 'QLD',
    appointedBy: 'Queensland Government',
    appointedDate: '2010',
    previousRole: 'Queensland Bar'
  },
  {
    id: 'qld-sc-5',
    name: 'David Boddice',
    court: 'Queensland Supreme Court',
    position: 'Justice',
    state: 'QLD',
    appointedBy: 'Queensland Government',
    appointedDate: '2012',
    previousRole: 'Queensland Bar'
  },

  // Western Australia Supreme Court
  {
    id: 'wa-sc-1',
    name: 'Peter Quinlan',
    court: 'WA Supreme Court',
    position: 'Chief Justice',
    state: 'WA',
    appointedBy: 'WA Government',
    appointedDate: '2018',
    previousRole: 'WA Supreme Court'
  },
  {
    id: 'wa-sc-2',
    name: 'Michael Buss',
    court: 'WA Supreme Court',
    position: 'President of Court of Appeal',
    state: 'WA',
    appointedBy: 'WA Government',
    appointedDate: '2015',
    previousRole: 'WA Supreme Court'
  },
  {
    id: 'wa-sc-3',
    name: 'Robert Mitchell',
    court: 'WA Supreme Court',
    position: 'Justice of Appeal',
    state: 'WA',
    appointedBy: 'WA Government',
    appointedDate: '2010',
    previousRole: 'WA Supreme Court'
  },
  {
    id: 'wa-sc-4',
    name: 'Stephen Hall',
    court: 'WA Supreme Court',
    position: 'Justice',
    state: 'WA',
    appointedBy: 'WA Government',
    appointedDate: '2008',
    previousRole: 'WA Bar'
  },

  // South Australia Supreme Court
  {
    id: 'sa-sc-1',
    name: 'Chris Kourakis',
    court: 'SA Supreme Court',
    position: 'Chief Justice',
    state: 'SA',
    appointedBy: 'SA Government',
    appointedDate: '2012',
    previousRole: 'SA Supreme Court'
  },
  {
    id: 'sa-sc-2',
    name: 'Tim Stanley',
    court: 'SA Supreme Court',
    position: 'Justice',
    state: 'SA',
    appointedBy: 'SA Government',
    appointedDate: '2008',
    previousRole: 'SA Bar'
  },
  {
    id: 'sa-sc-3',
    name: 'David Lovell',
    court: 'SA Supreme Court',
    position: 'Justice',
    state: 'SA',
    appointedBy: 'SA Government',
    appointedDate: '2010',
    previousRole: 'SA Bar'
  },

  // Tasmania Supreme Court
  {
    id: 'tas-sc-1',
    name: 'Alan Blow',
    court: 'Tasmanian Supreme Court',
    position: 'Chief Justice',
    state: 'TAS',
    appointedBy: 'Tasmanian Government',
    appointedDate: '2013',
    previousRole: 'Tasmanian Supreme Court'
  },
  {
    id: 'tas-sc-2',
    name: 'Helen Wood',
    court: 'Tasmanian Supreme Court',
    position: 'Justice',
    state: 'TAS',
    appointedBy: 'Tasmanian Government',
    appointedDate: '2009',
    previousRole: 'Tasmanian Bar'
  },
  {
    id: 'tas-sc-3',
    name: 'Stephen Estcourt',
    court: 'Tasmanian Supreme Court',
    position: 'Justice',
    state: 'TAS',
    appointedBy: 'Tasmanian Government',
    appointedDate: '2011',
    previousRole: 'Tasmanian Bar'
  },

  // Northern Territory Supreme Court
  {
    id: 'nt-sc-1',
    name: 'Michael Grant',
    court: 'NT Supreme Court',
    position: 'Chief Justice',
    state: 'NT',
    appointedBy: 'NT Government',
    appointedDate: '2017',
    previousRole: 'NT Supreme Court'
  },
  {
    id: 'nt-sc-2',
    name: 'Judith Kelly',
    court: 'NT Supreme Court',
    position: 'Justice',
    state: 'NT',
    appointedBy: 'NT Government',
    appointedDate: '2010',
    previousRole: 'NT Bar'
  },

  // ACT Supreme Court
  {
    id: 'act-sc-1',
    name: 'Lucy McCallum',
    court: 'ACT Supreme Court',
    position: 'Chief Justice',
    state: 'ACT',
    appointedBy: 'ACT Government',
    appointedDate: '2016',
    previousRole: 'NSW Supreme Court'
  },
  {
    id: 'act-sc-2',
    name: 'David Mossop',
    court: 'ACT Supreme Court',
    position: 'Justice',
    state: 'ACT',
    appointedBy: 'ACT Government',
    appointedDate: '2013',
    previousRole: 'ACT Bar'
  }
];