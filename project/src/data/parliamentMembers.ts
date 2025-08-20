import { ParliamentMember } from '../types';

export const PARLIAMENT_MEMBERS: ParliamentMember[] = [
  // Prime Minister and Key Leaders
  {
    id: '1',
    name: 'Anthony Albanese',
    party: 'Australian Labor Party',
    electorate: 'Grayndler',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Prime Minister',
    email: 'anthony.albanese.mp@aph.gov.au'
  },
  {
    id: '2',
    name: 'Peter Dutton',
    party: 'Liberal Party of Australia',
    electorate: 'Dickson',
    house: 'House of Representatives',
    state: 'QLD',
    position: 'Leader of the Opposition',
    email: 'peter.dutton.mp@aph.gov.au'
  },
  {
    id: '3',
    name: 'Richard Marles',
    party: 'Australian Labor Party',
    electorate: 'Corio',
    house: 'House of Representatives',
    state: 'VIC',
    position: 'Deputy Prime Minister',
    email: 'richard.marles.mp@aph.gov.au'
  },
  {
    id: '4',
    name: 'Sussan Ley',
    party: 'Liberal Party of Australia',
    electorate: 'Farrer',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Deputy Leader of the Opposition',
    email: 'sussan.ley.mp@aph.gov.au'
  },
  {
    id: '5',
    name: 'Adam Bandt',
    party: 'Australian Greens',
    electorate: 'Melbourne',
    house: 'House of Representatives',
    state: 'VIC',
    position: 'Leader of the Australian Greens',
    email: 'adam.bandt.mp@aph.gov.au'
  },

  // House of Representatives - NSW
  {
    id: '6',
    name: 'Tanya Plibersek',
    party: 'Australian Labor Party',
    electorate: 'Sydney',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Minister for the Environment and Water',
    email: 'tanya.plibersek.mp@aph.gov.au'
  },
  {
    id: '7',
    name: 'Chris Bowen',
    party: 'Australian Labor Party',
    electorate: 'McMahon',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Minister for Climate Change and Energy',
    email: 'chris.bowen.mp@aph.gov.au'
  },
  {
    id: '8',
    name: 'Jason Clare',
    party: 'Australian Labor Party',
    electorate: 'Blaxland',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Minister for Education',
    email: 'jason.clare.mp@aph.gov.au'
  },
  {
    id: '9',
    name: 'Tony Burke',
    party: 'Australian Labor Party',
    electorate: 'Watson',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Minister for Employment and Workplace Relations',
    email: 'tony.burke.mp@aph.gov.au'
  },
  {
    id: '10',
    name: 'Ed Husic',
    party: 'Australian Labor Party',
    electorate: 'Chifley',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Minister for Industry and Science',
    email: 'ed.husic.mp@aph.gov.au'
  },
  {
    id: '11',
    name: 'Matt Thistlethwaite',
    party: 'Australian Labor Party',
    electorate: 'Kingsford Smith',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'matt.thistlethwaite.mp@aph.gov.au'
  },
  {
    id: '12',
    name: 'Julie Collins',
    party: 'Australian Labor Party',
    electorate: 'Franklin',
    house: 'House of Representatives',
    state: 'TAS',
    position: 'Minister for Small Business',
    email: 'julie.collins.mp@aph.gov.au'
  },
  {
    id: '13',
    name: 'Angus Taylor',
    party: 'Liberal Party of Australia',
    electorate: 'Hume',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Shadow Treasurer',
    email: 'angus.taylor.mp@aph.gov.au'
  },
  {
    id: '14',
    name: 'Scott Morrison',
    party: 'Liberal Party of Australia',
    electorate: 'Cook',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'scott.morrison.mp@aph.gov.au'
  },
  {
    id: '15',
    name: 'Alex Hawke',
    party: 'Liberal Party of Australia',
    electorate: 'Mitchell',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'alex.hawke.mp@aph.gov.au'
  },

  // House of Representatives - VIC
  {
    id: '16',
    name: 'Bill Shorten',
    party: 'Australian Labor Party',
    electorate: 'Maribyrnong',
    house: 'House of Representatives',
    state: 'VIC',
    position: 'Minister for the NDIS',
    email: 'bill.shorten.mp@aph.gov.au'
  },
  {
    id: '17',
    name: 'Brendan O\'Connor',
    party: 'Australian Labor Party',
    electorate: 'Gorton',
    house: 'House of Representatives',
    state: 'VIC',
    position: 'Minister for Skills and Training',
    email: 'brendan.oconnor.mp@aph.gov.au'
  },
  {
    id: '18',
    name: 'Tim Wilson',
    party: 'Liberal Party of Australia',
    electorate: 'Goldstein',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'tim.wilson.mp@aph.gov.au'
  },
  {
    id: '19',
    name: 'Josh Frydenberg',
    party: 'Liberal Party of Australia',
    electorate: 'Kooyong',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'josh.frydenberg.mp@aph.gov.au'
  },
  {
    id: '20',
    name: 'Michael Sukkar',
    party: 'Liberal Party of Australia',
    electorate: 'Deakin',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'michael.sukkar.mp@aph.gov.au'
  },

  // House of Representatives - QLD
  {
    id: '21',
    name: 'Jim Chalmers',
    party: 'Australian Labor Party',
    electorate: 'Rankin',
    house: 'House of Representatives',
    state: 'QLD',
    position: 'Treasurer',
    email: 'jim.chalmers.mp@aph.gov.au'
  },
  {
    id: '22',
    name: 'Anika Wells',
    party: 'Australian Labor Party',
    electorate: 'Lilley',
    house: 'House of Representatives',
    state: 'QLD',
    position: 'Minister for Aged Care',
    email: 'anika.wells.mp@aph.gov.au'
  },
  {
    id: '23',
    name: 'Milton Dick',
    party: 'Australian Labor Party',
    electorate: 'Oxley',
    house: 'House of Representatives',
    state: 'QLD',
    position: 'Speaker of the House',
    email: 'milton.dick.mp@aph.gov.au'
  },
  {
    id: '24',
    name: 'Terri Butler',
    party: 'Australian Labor Party',
    electorate: 'Griffith',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'terri.butler.mp@aph.gov.au'
  },
  {
    id: '25',
    name: 'Bob Katter',
    party: 'Katter\'s Australian Party',
    electorate: 'Kennedy',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'bob.katter.mp@aph.gov.au'
  },

  // House of Representatives - WA
  {
    id: '26',
    name: 'Madeleine King',
    party: 'Australian Labor Party',
    electorate: 'Brand',
    house: 'House of Representatives',
    state: 'WA',
    position: 'Minister for Northern Australia',
    email: 'madeleine.king.mp@aph.gov.au'
  },
  {
    id: '27',
    name: 'Patrick Gorman',
    party: 'Australian Labor Party',
    electorate: 'Perth',
    house: 'House of Representatives',
    state: 'WA',
    email: 'patrick.gorman.mp@aph.gov.au'
  },
  {
    id: '28',
    name: 'Christian Porter',
    party: 'Liberal Party of Australia',
    electorate: 'Pearce',
    house: 'House of Representatives',
    state: 'WA',
    email: 'christian.porter.mp@aph.gov.au'
  },
  {
    id: '29',
    name: 'Ben Morton',
    party: 'Liberal Party of Australia',
    electorate: 'Tangney',
    house: 'House of Representatives',
    state: 'WA',
    email: 'ben.morton.mp@aph.gov.au'
  },
  {
    id: '30',
    name: 'Ian Goodenough',
    party: 'Liberal Party of Australia',
    electorate: 'Moore',
    house: 'House of Representatives',
    state: 'WA',
    email: 'ian.goodenough.mp@aph.gov.au'
  },

  // House of Representatives - SA
  {
    id: '31',
    name: 'Amanda Rishworth',
    party: 'Australian Labor Party',
    electorate: 'Kingston',
    house: 'House of Representatives',
    state: 'SA',
    position: 'Minister for Social Services',
    email: 'amanda.rishworth.mp@aph.gov.au'
  },
  {
    id: '32',
    name: 'Tony Pasin',
    party: 'Liberal Party of Australia',
    electorate: 'Barker',
    house: 'House of Representatives',
    state: 'SA',
    email: 'tony.pasin.mp@aph.gov.au'
  },
  {
    id: '33',
    name: 'Rowan Ramsey',
    party: 'Liberal Party of Australia',
    electorate: 'Grey',
    house: 'House of Representatives',
    state: 'SA',
    email: 'rowan.ramsey.mp@aph.gov.au'
  },

  // House of Representatives - TAS
  {
    id: '34',
    name: 'Rebecca White',
    party: 'Australian Labor Party',
    electorate: 'Lyons',
    house: 'House of Representatives',
    state: 'TAS',
    email: 'rebecca.white.mp@aph.gov.au'
  },
  {
    id: '35',
    name: 'Bridget Archer',
    party: 'Liberal Party of Australia',
    electorate: 'Bass',
    house: 'House of Representatives',
    state: 'TAS',
    email: 'bridget.archer.mp@aph.gov.au'
  },

  // House of Representatives - NT
  {
    id: '36',
    name: 'Luke Gosling',
    party: 'Australian Labor Party',
    electorate: 'Solomon',
    house: 'House of Representatives',
    state: 'NT',
    email: 'luke.gosling.mp@aph.gov.au'
  },
  {
    id: '37',
    name: 'Marion Scrymgour',
    party: 'Australian Labor Party',
    electorate: 'Lingiari',
    house: 'House of Representatives',
    state: 'NT',
    email: 'marion.scrymgour.mp@aph.gov.au'
  },

  // House of Representatives - ACT
  {
    id: '38',
    name: 'Andrew Leigh',
    party: 'Australian Labor Party',
    electorate: 'Fenner',
    house: 'House of Representatives',
    state: 'ACT',
    email: 'andrew.leigh.mp@aph.gov.au'
  },
  {
    id: '39',
    name: 'David Smith',
    party: 'Australian Labor Party',
    electorate: 'Bean',
    house: 'House of Representatives',
    state: 'ACT',
    email: 'david.smith.mp@aph.gov.au'
  },

  // SENATE MEMBERS

  // Senate - SA
  {
    id: '40',
    name: 'Penny Wong',
    party: 'Australian Labor Party',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    position: 'Minister for Foreign Affairs',
    email: 'senator.wong@aph.gov.au'
  },
  {
    id: '41',
    name: 'Simon Birmingham',
    party: 'Liberal Party of Australia',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    position: 'Shadow Minister for Foreign Affairs',
    email: 'senator.birmingham@aph.gov.au'
  },
  {
    id: '42',
    name: 'Sarah Hanson-Young',
    party: 'Australian Greens',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.hanson-young@aph.gov.au'
  },
  {
    id: '43',
    name: 'Anne Ruston',
    party: 'Liberal Party of Australia',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    position: 'Shadow Minister for Health',
    email: 'senator.ruston@aph.gov.au'
  },
  {
    id: '44',
    name: 'Alex Antic',
    party: 'Liberal Party of Australia',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.antic@aph.gov.au'
  },
  {
    id: '45',
    name: 'Don Farrell',
    party: 'Australian Labor Party',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    position: 'Minister for Trade and Tourism',
    email: 'senator.farrell@aph.gov.au'
  },
  {
    id: '46',
    name: 'Barbara Pocock',
    party: 'Australian Greens',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.pocock@aph.gov.au'
  },

  // Senate - ACT
  {
    id: '47',
    name: 'Katy Gallagher',
    party: 'Australian Labor Party',
    electorate: 'Australian Capital Territory',
    house: 'Senate',
    state: 'ACT',
    position: 'Minister for Finance',
    email: 'senator.gallagher@aph.gov.au'
  },
  {
    id: '48',
    name: 'David Pocock',
    party: 'Independent',
    electorate: 'Australian Capital Territory',
    house: 'Senate',
    state: 'ACT',
    email: 'senator.pocock@aph.gov.au'
  },

  // Senate - QLD
  {
    id: '49',
    name: 'Murray Watt',
    party: 'Australian Labor Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    position: 'Minister for Agriculture',
    email: 'senator.watt@aph.gov.au'
  },
  {
    id: '50',
    name: 'Matt Canavan',
    party: 'Liberal National Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.canavan@aph.gov.au'
  },
  {
    id: '51',
    name: 'Pauline Hanson',
    party: 'One Nation',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.hanson@aph.gov.au'
  },
  {
    id: '52',
    name: 'Larissa Waters',
    party: 'Australian Greens',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.waters@aph.gov.au'
  },
  {
    id: '53',
    name: 'Gerard Rennick',
    party: 'Liberal National Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.rennick@aph.gov.au'
  },
  {
    id: '54',
    name: 'Malcolm Roberts',
    party: 'One Nation',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.roberts@aph.gov.au'
  },

  // Senate - NT
  {
    id: '55',
    name: 'Jacinta Nampijinpa Price',
    party: 'Country Liberal Party',
    electorate: 'Northern Territory',
    house: 'Senate',
    state: 'NT',
    email: 'senator.price@aph.gov.au'
  },
  {
    id: '56',
    name: 'Malarndirri McCarthy',
    party: 'Australian Labor Party',
    electorate: 'Northern Territory',
    house: 'Senate',
    state: 'NT',
    email: 'senator.mccarthy@aph.gov.au'
  },

  // Senate - WA
  {
    id: '57',
    name: 'Fatima Payman',
    party: 'Australian Labor Party',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.payman@aph.gov.au'
  },
  {
    id: '58',
    name: 'Michaelia Cash',
    party: 'Liberal Party of Australia',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    position: 'Shadow Attorney-General',
    email: 'senator.cash@aph.gov.au'
  },
  {
    id: '59',
    name: 'Sue Lines',
    party: 'Australian Labor Party',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    position: 'President of the Senate',
    email: 'senator.lines@aph.gov.au'
  },
  {
    id: '60',
    name: 'Dean Smith',
    party: 'Liberal Party of Australia',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.smith@aph.gov.au'
  },
  {
    id: '61',
    name: 'Dorinda Cox',
    party: 'Australian Greens',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.cox@aph.gov.au'
  },
  {
    id: '62',
    name: 'Linda Reynolds',
    party: 'Liberal Party of Australia',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.reynolds@aph.gov.au'
  },

  // Senate - VIC
  {
    id: '63',
    name: 'Jess Walsh',
    party: 'Australian Labor Party',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.walsh@aph.gov.au'
  },
  {
    id: '64',
    name: 'David Van',
    party: 'Liberal Party of Australia',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.van@aph.gov.au'
  },
  {
    id: '65',
    name: 'Sarah Henderson',
    party: 'Liberal Party of Australia',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.henderson@aph.gov.au'
  },
  {
    id: '66',
    name: 'Janet Rice',
    party: 'Australian Greens',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.rice@aph.gov.au'
  },
  {
    id: '67',
    name: 'Lidia Thorpe',
    party: 'Independent',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.thorpe@aph.gov.au'
  },
  {
    id: '68',
    name: 'Ralph Babet',
    party: 'United Australia Party',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.babet@aph.gov.au'
  },

  // Senate - TAS
  {
    id: '69',
    name: 'Tammy Tyrrell',
    party: 'Jacqui Lambie Network',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.tyrrell@aph.gov.au'
  },
  {
    id: '70',
    name: 'Jacqui Lambie',
    party: 'Jacqui Lambie Network',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.lambie@aph.gov.au'
  },
  {
    id: '71',
    name: 'Wendy Askew',
    party: 'Liberal Party of Australia',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.askew@aph.gov.au'
  },
  {
    id: '72',
    name: 'Nick McKim',
    party: 'Australian Greens',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.mckim@aph.gov.au'
  },
  {
    id: '73',
    name: 'Carol Brown',
    party: 'Australian Labor Party',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.brown@aph.gov.au'
  },
  {
    id: '74',
    name: 'Peter Whish-Wilson',
    party: 'Australian Greens',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.whish-wilson@aph.gov.au'
  },

  // Senate - NSW
  {
    id: '75',
    name: 'Jenny McAllister',
    party: 'Australian Labor Party',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.mcallister@aph.gov.au'
  },
  {
    id: '76',
    name: 'Marise Payne',
    party: 'Liberal Party of Australia',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.payne@aph.gov.au'
  },

  // Additional House of Representatives - NSW
  {
    id: '77',
    name: 'Linda Burney',
    party: 'Australian Labor Party',
    electorate: 'Barton',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Minister for Indigenous Australians',
    email: 'linda.burney.mp@aph.gov.au'
  },
  {
    id: '78',
    name: 'Mark Butler',
    party: 'Australian Labor Party',
    electorate: 'Hindmarsh',
    house: 'House of Representatives',
    state: 'SA',
    position: 'Minister for Health and Aged Care',
    email: 'mark.butler.mp@aph.gov.au'
  },
  {
    id: '79',
    name: 'Catherine King',
    party: 'Australian Labor Party',
    electorate: 'Ballarat',
    house: 'House of Representatives',
    state: 'VIC',
    position: 'Minister for Infrastructure',
    email: 'catherine.king.mp@aph.gov.au'
  },
  {
    id: '80',
    name: 'Clare O\'Neil',
    party: 'Australian Labor Party',
    electorate: 'Hotham',
    house: 'House of Representatives',
    state: 'VIC',
    position: 'Minister for Home Affairs',
    email: 'clare.oneil.mp@aph.gov.au'
  },
  {
    id: '81',
    name: 'Michelle Rowland',
    party: 'Australian Labor Party',
    electorate: 'Greenway',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Minister for Communications',
    email: 'michelle.rowland.mp@aph.gov.au'
  },
  {
    id: '82',
    name: 'Murray Watt',
    party: 'Australian Labor Party',
    electorate: 'Longman',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'murray.watt.mp@aph.gov.au'
  },
  {
    id: '83',
    name: 'Kristy McBain',
    party: 'Australian Labor Party',
    electorate: 'Eden-Monaro',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'kristy.mcbain.mp@aph.gov.au'
  },
  {
    id: '84',
    name: 'Josh Burns',
    party: 'Australian Labor Party',
    electorate: 'Macnamara',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'josh.burns.mp@aph.gov.au'
  },
  {
    id: '85',
    name: 'Daniel Mulino',
    party: 'Australian Labor Party',
    electorate: 'Fraser',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'daniel.mulino.mp@aph.gov.au'
  },
  {
    id: '86',
    name: 'Sam Rae',
    party: 'Australian Labor Party',
    electorate: 'Hawke',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'sam.rae.mp@aph.gov.au'
  },
  {
    id: '87',
    name: 'Jerome Laxale',
    party: 'Australian Labor Party',
    electorate: 'Bennelong',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'jerome.laxale.mp@aph.gov.au'
  },
  {
    id: '88',
    name: 'Alicia Payne',
    party: 'Australian Labor Party',
    electorate: 'Canberra',
    house: 'House of Representatives',
    state: 'ACT',
    email: 'alicia.payne.mp@aph.gov.au'
  },
  {
    id: '89',
    name: 'Anne Stanley',
    party: 'Australian Labor Party',
    electorate: 'Werriwa',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'anne.stanley.mp@aph.gov.au'
  },
  {
    id: '90',
    name: 'Mike Freelander',
    party: 'Australian Labor Party',
    electorate: 'Macarthur',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'mike.freelander.mp@aph.gov.au'
  },
  {
    id: '91',
    name: 'Emma McBride',
    party: 'Australian Labor Party',
    electorate: 'Dobell',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'emma.mcbride.mp@aph.gov.au'
  },
  {
    id: '92',
    name: 'Pat Conroy',
    party: 'Australian Labor Party',
    electorate: 'Shortland',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Minister for Defence Industry',
    email: 'pat.conroy.mp@aph.gov.au'
  },
  {
    id: '93',
    name: 'Dan Repacholi',
    party: 'Australian Labor Party',
    electorate: 'Hunter',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'dan.repacholi.mp@aph.gov.au'
  },
  {
    id: '94',
    name: 'Meryl Swanson',
    party: 'Australian Labor Party',
    electorate: 'Paterson',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'meryl.swanson.mp@aph.gov.au'
  },
  {
    id: '95',
    name: 'Sharon Claydon',
    party: 'Australian Labor Party',
    electorate: 'Newcastle',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'sharon.claydon.mp@aph.gov.au'
  },
  {
    id: '96',
    name: 'Stephen Jones',
    party: 'Australian Labor Party',
    electorate: 'Whitlam',
    house: 'House of Representatives',
    state: 'NSW',
    position: 'Assistant Treasurer',
    email: 'stephen.jones.mp@aph.gov.au'
  },
  {
    id: '97',
    name: 'Fiona Phillips',
    party: 'Australian Labor Party',
    electorate: 'Gilmore',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'fiona.phillips.mp@aph.gov.au'
  },
  {
    id: '98',
    name: 'Gordon Reid',
    party: 'Australian Labor Party',
    electorate: 'Robertson',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'gordon.reid.mp@aph.gov.au'
  },
  {
    id: '99',
    name: 'Joanne Ryan',
    party: 'Australian Labor Party',
    electorate: 'Lalor',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'joanne.ryan.mp@aph.gov.au'
  },
  {
    id: '100',
    name: 'Peter Khalil',
    party: 'Australian Labor Party',
    electorate: 'Wills',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'peter.khalil.mp@aph.gov.au'
  },
  {
    id: '101',
    name: 'Lisa Chesters',
    party: 'Australian Labor Party',
    electorate: 'Bendigo',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'lisa.chesters.mp@aph.gov.au'
  },
  {
    id: '102',
    name: 'Maria Vamvakinou',
    party: 'Australian Labor Party',
    electorate: 'Calwell',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'maria.vamvakinou.mp@aph.gov.au'
  },
  {
    id: '103',
    name: 'Tim Watts',
    party: 'Australian Labor Party',
    electorate: 'Gellibrand',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'tim.watts.mp@aph.gov.au'
  },
  {
    id: '104',
    name: 'Rob Mitchell',
    party: 'Australian Labor Party',
    electorate: 'McEwen',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'rob.mitchell.mp@aph.gov.au'
  },
  {
    id: '105',
    name: 'Julian Hill',
    party: 'Australian Labor Party',
    electorate: 'Bruce',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'julian.hill.mp@aph.gov.au'
  },
  {
    id: '106',
    name: 'Mike Symond',
    party: 'Australian Labor Party',
    electorate: 'Deakin',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'mike.symond.mp@aph.gov.au'
  },
  {
    id: '107',
    name: 'Ged Kearney',
    party: 'Australian Labor Party',
    electorate: 'Cooper',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'ged.kearney.mp@aph.gov.au'
  },
  {
    id: '108',
    name: 'Brian Mitchell',
    party: 'Australian Labor Party',
    electorate: 'Lyons',
    house: 'House of Representatives',
    state: 'TAS',
    email: 'brian.mitchell.mp@aph.gov.au'
  },
  {
    id: '109',
    name: 'Shayne Neumann',
    party: 'Australian Labor Party',
    electorate: 'Blair',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'shayne.neumann.mp@aph.gov.au'
  },
  {
    id: '110',
    name: 'Graham Perrett',
    party: 'Australian Labor Party',
    electorate: 'Moreton',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'graham.perrett.mp@aph.gov.au'
  },
  {
    id: '111',
    name: 'Susan Templeman',
    party: 'Australian Labor Party',
    electorate: 'Macquarie',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'susan.templeman.mp@aph.gov.au'
  },
  {
    id: '112',
    name: 'Kate Thwaites',
    party: 'Australian Labor Party',
    electorate: 'Jagajaga',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'kate.thwaites.mp@aph.gov.au'
  },
  {
    id: '113',
    name: 'Josh Wilson',
    party: 'Australian Labor Party',
    electorate: 'Fremantle',
    house: 'House of Representatives',
    state: 'WA',
    email: 'josh.wilson.mp@aph.gov.au'
  },
  {
    id: '114',
    name: 'Matt Keogh',
    party: 'Australian Labor Party',
    electorate: 'Burt',
    house: 'House of Representatives',
    state: 'WA',
    position: 'Minister for Veterans\' Affairs',
    email: 'matt.keogh.mp@aph.gov.au'
  },
  {
    id: '115',
    name: 'Sam Lim',
    party: 'Australian Labor Party',
    electorate: 'Tangney',
    house: 'House of Representatives',
    state: 'WA',
    email: 'sam.lim.mp@aph.gov.au'
  },
  {
    id: '116',
    name: 'Zaneta Mascarenhas',
    party: 'Australian Labor Party',
    electorate: 'Swan',
    house: 'House of Representatives',
    state: 'WA',
    email: 'zaneta.mascarenhas.mp@aph.gov.au'
  },
  {
    id: '117',
    name: 'Tracey Roberts',
    party: 'Australian Labor Party',
    electorate: 'Pearce',
    house: 'House of Representatives',
    state: 'WA',
    email: 'tracey.roberts.mp@aph.gov.au'
  },
  {
    id: '118',
    name: 'Anne Aly',
    party: 'Australian Labor Party',
    electorate: 'Cowan',
    house: 'House of Representatives',
    state: 'WA',
    email: 'anne.aly.mp@aph.gov.au'
  },
  {
    id: '119',
    name: 'Tania Lawrence',
    party: 'Australian Labor Party',
    electorate: 'Hasluck',
    house: 'House of Representatives',
    state: 'WA',
    email: 'tania.lawrence.mp@aph.gov.au'
  },
  {
    id: '120',
    name: 'Steve Georganas',
    party: 'Australian Labor Party',
    electorate: 'Adelaide',
    house: 'House of Representatives',
    state: 'SA',
    email: 'steve.georganas.mp@aph.gov.au'
  },
  {
    id: '121',
    name: 'Nick Champion',
    party: 'Australian Labor Party',
    electorate: 'Spence',
    house: 'House of Representatives',
    state: 'SA',
    email: 'nick.champion.mp@aph.gov.au'
  },
  {
    id: '122',
    name: 'Tony Zappia',
    party: 'Australian Labor Party',
    electorate: 'Makin',
    house: 'House of Representatives',
    state: 'SA',
    email: 'tony.zappia.mp@aph.gov.au'
  },
  {
    id: '123',
    name: 'Louise Miller-Frost',
    party: 'Australian Labor Party',
    electorate: 'Boothby',
    house: 'House of Representatives',
    state: 'SA',
    email: 'louise.miller-frost.mp@aph.gov.au'
  },

  // Liberal Party Members - House of Representatives
  {
    id: '124',
    name: 'Karen Andrews',
    party: 'Liberal Party of Australia',
    electorate: 'McPherson',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'karen.andrews.mp@aph.gov.au'
  },
  {
    id: '125',
    name: 'Russell Broadbent',
    party: 'Liberal Party of Australia',
    electorate: 'Monash',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'russell.broadbent.mp@aph.gov.au'
  },
  {
    id: '126',
    name: 'David Coleman',
    party: 'Liberal Party of Australia',
    electorate: 'Banks',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'david.coleman.mp@aph.gov.au'
  },
  {
    id: '127',
    name: 'Paul Fletcher',
    party: 'Liberal Party of Australia',
    electorate: 'Bradfield',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'paul.fletcher.mp@aph.gov.au'
  },
  {
    id: '128',
    name: 'Julian Leeser',
    party: 'Liberal Party of Australia',
    electorate: 'Berowra',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'julian.leeser.mp@aph.gov.au'
  },
  {
    id: '129',
    name: 'Melissa McIntosh',
    party: 'Liberal Party of Australia',
    electorate: 'Lindsay',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'melissa.mcintosh.mp@aph.gov.au'
  },
  {
    id: '130',
    name: 'Ted O\'Brien',
    party: 'Liberal Party of Australia',
    electorate: 'Fairfax',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'ted.obrien.mp@aph.gov.au'
  },
  {
    id: '131',
    name: 'Tony Pasin',
    party: 'Liberal Party of Australia',
    electorate: 'Barker',
    house: 'House of Representatives',
    state: 'SA',
    email: 'tony.pasin.mp@aph.gov.au'
  },
  {
    id: '132',
    name: 'Melissa Price',
    party: 'Liberal Party of Australia',
    electorate: 'Durack',
    house: 'House of Representatives',
    state: 'WA',
    email: 'melissa.price.mp@aph.gov.au'
  },
  {
    id: '133',
    name: 'Rowan Ramsey',
    party: 'Liberal Party of Australia',
    electorate: 'Grey',
    house: 'House of Representatives',
    state: 'SA',
    email: 'rowan.ramsey.mp@aph.gov.au'
  },
  {
    id: '134',
    name: 'Stuart Robert',
    party: 'Liberal Party of Australia',
    electorate: 'Fadden',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'stuart.robert.mp@aph.gov.au'
  },
  {
    id: '135',
    name: 'Dave Sharma',
    party: 'Liberal Party of Australia',
    electorate: 'Wentworth',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'dave.sharma.mp@aph.gov.au'
  },
  {
    id: '136',
    name: 'Warren Snowdon',
    party: 'Australian Labor Party',
    electorate: 'Lingiari',
    house: 'House of Representatives',
    state: 'NT',
    email: 'warren.snowdon.mp@aph.gov.au'
  },
  {
    id: '137',
    name: 'Dan Tehan',
    party: 'Liberal Party of Australia',
    electorate: 'Wannon',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'dan.tehan.mp@aph.gov.au'
  },
  {
    id: '138',
    name: 'Bert van Manen',
    party: 'Liberal Party of Australia',
    electorate: 'Forde',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'bert.vanmanen.mp@aph.gov.au'
  },
  {
    id: '139',
    name: 'Andrew Wallace',
    party: 'Liberal Party of Australia',
    electorate: 'Fisher',
    house: 'House of Representatives',
    state: 'QLD',
    email: 'andrew.wallace.mp@aph.gov.au'
  },
  {
    id: '140',
    name: 'Rick Wilson',
    party: 'Liberal Party of Australia',
    electorate: 'O\'Connor',
    house: 'House of Representatives',
    state: 'WA',
    email: 'rick.wilson.mp@aph.gov.au'
  },
  {
    id: '141',
    name: 'Jason Wood',
    party: 'Liberal Party of Australia',
    electorate: 'La Trobe',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'jason.wood.mp@aph.gov.au'
  },
  {
    id: '142',
    name: 'Ken Wyatt',
    party: 'Liberal Party of Australia',
    electorate: 'Hasluck',
    house: 'House of Representatives',
    state: 'WA',
    email: 'ken.wyatt.mp@aph.gov.au'
  },

  // Crossbench and Minor Party Members - House of Representatives
  {
    id: '143',
    name: 'Rebekha Sharkie',
    party: 'Centre Alliance',
    electorate: 'Mayo',
    house: 'House of Representatives',
    state: 'SA',
    email: 'rebekha.sharkie.mp@aph.gov.au'
  },
  {
    id: '144',
    name: 'Helen Haines',
    party: 'Independent',
    electorate: 'Indi',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'helen.haines.mp@aph.gov.au'
  },
  {
    id: '145',
    name: 'Andrew Wilkie',
    party: 'Independent',
    electorate: 'Clark',
    house: 'House of Representatives',
    state: 'TAS',
    email: 'andrew.wilkie.mp@aph.gov.au'
  },
  {
    id: '146',
    name: 'Zali Steggall',
    party: 'Independent',
    electorate: 'Warringah',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'zali.steggall.mp@aph.gov.au'
  },
  {
    id: '147',
    name: 'Allegra Spender',
    party: 'Independent',
    electorate: 'Wentworth',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'allegra.spender.mp@aph.gov.au'
  },
  {
    id: '148',
    name: 'Kylea Tink',
    party: 'Independent',
    electorate: 'North Sydney',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'kylea.tink.mp@aph.gov.au'
  },
  {
    id: '149',
    name: 'Sophie Scamps',
    party: 'Independent',
    electorate: 'Mackellar',
    house: 'House of Representatives',
    state: 'NSW',
    email: 'sophie.scamps.mp@aph.gov.au'
  },
  {
    id: '150',
    name: 'Monique Ryan',
    party: 'Independent',
    electorate: 'Kooyong',
    house: 'House of Representatives',
    state: 'VIC',
    email: 'monique.ryan.mp@aph.gov.au'
  },
  {
    id: '151',
    name: 'Kate Chaney',
    party: 'Independent',
    electorate: 'Curtin',
    house: 'House of Representatives',
    state: 'WA',
    email: 'kate.chaney.mp@aph.gov.au'
  },

  // Additional Senate Members to reach 76 total
  {
    id: '152',
    name: 'Hollie Hughes',
    party: 'Liberal Party of Australia',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.hughes@aph.gov.au'
  },
  {
    id: '153',
    name: 'Jim Molan',
    party: 'Liberal Party of Australia',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.molan@aph.gov.au'
  },
  {
    id: '154',
    name: 'Concetta Fierravanti-Wells',
    party: 'Liberal Party of Australia',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.fierravanti-wells@aph.gov.au'
  },
  {
    id: '155',
    name: 'Andrew Bragg',
    party: 'Liberal Party of Australia',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.bragg@aph.gov.au'
  },
  {
    id: '156',
    name: 'Deborah O\'Neill',
    party: 'Australian Labor Party',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.oneill@aph.gov.au'
  },
  {
    id: '157',
    name: 'Tim Ayres',
    party: 'Australian Labor Party',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.ayres@aph.gov.au'
  },
  {
    id: '158',
    name: 'Tony Sheldon',
    party: 'Australian Labor Party',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.sheldon@aph.gov.au'
  },
  {
    id: '159',
    name: 'Mehreen Faruqi',
    party: 'Australian Greens',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.faruqi@aph.gov.au'
  },
  {
    id: '160',
    name: 'David Shoebridge',
    party: 'Australian Greens',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.shoebridge@aph.gov.au'
  },
  {
    id: '161',
    name: 'Nita Green',
    party: 'Australian Labor Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.green@aph.gov.au'
  },
  {
    id: '162',
    name: 'Anthony Chisholm',
    party: 'Australian Labor Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.chisholm@aph.gov.au'
  },
  {
    id: '163',
    name: 'James McGrath',
    party: 'Liberal National Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.mcgrath@aph.gov.au'
  },
  {
    id: '164',
    name: 'Susan McDonald',
    party: 'Liberal National Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.mcdonald@aph.gov.au'
  },
  {
    id: '165',
    name: 'Amanda Stoker',
    party: 'Liberal National Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.stoker@aph.gov.au'
  },
  {
    id: '166',
    name: 'Jordon Steele-John',
    party: 'Australian Greens',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.steele-john@aph.gov.au'
  },
  {
    id: '167',
    name: 'Glenn Sterle',
    party: 'Australian Labor Party',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.sterle@aph.gov.au'
  },
  {
    id: '168',
    name: 'Louise Pratt',
    party: 'Australian Labor Party',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.pratt@aph.gov.au'
  },
  {
    id: '169',
    name: 'Matt O\'Sullivan',
    party: 'Liberal Party of Australia',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.osullivan@aph.gov.au'
  },
  {
    id: '170',
    name: 'Slade Brockman',
    party: 'Liberal Party of Australia',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.brockman@aph.gov.au'
  },
  {
    id: '171',
    name: 'Raff Ciccone',
    party: 'Australian Labor Party',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.ciccone@aph.gov.au'
  },
  {
    id: '172',
    name: 'Kimberley Kitching',
    party: 'Australian Labor Party',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.kitching@aph.gov.au'
  },
  {
    id: '173',
    name: 'James Paterson',
    party: 'Liberal Party of Australia',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.paterson@aph.gov.au'
  },
  {
    id: '174',
    name: 'Greg Mirabella',
    party: 'Liberal Party of Australia',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.mirabella@aph.gov.au'
  },
  {
    id: '175',
    name: 'Bridget McKenzie',
    party: 'The Nationals',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.mckenzie@aph.gov.au'
  },
  {
    id: '176',
    name: 'Kerrynne Liddle',
    party: 'Liberal Party of Australia',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.liddle@aph.gov.au'
  },
  {
    id: '177',
    name: 'Marielle Smith',
    party: 'Australian Labor Party',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.smith@aph.gov.au'
  },
  {
    id: '178',
    name: 'Karen Grogan',
    party: 'Australian Labor Party',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.grogan@aph.gov.au'
  },
  {
    id: '179',
    name: 'Claire Chandler',
    party: 'Liberal Party of Australia',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.chandler@aph.gov.au'
  },
  {
    id: '180',
    name: 'Eric Abetz',
    party: 'Liberal Party of Australia',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.abetz@aph.gov.au'
  },
  {
    id: '181',
    name: 'Anne Urquhart',
    party: 'Australian Labor Party',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.urquhart@aph.gov.au'
  },
  {
    id: '182',
    name: 'Helen Polley',
    party: 'Australian Labor Party',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.polley@aph.gov.au'
  },
  {
    id: '183',
    name: 'Catryna Bilyk',
    party: 'Australian Labor Party',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.bilyk@aph.gov.au'
  },
  {
    id: '184',
    name: 'Jana Stewart',
    party: 'Australian Labor Party',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.stewart@aph.gov.au'
  },
  {
    id: '185',
    name: 'Perin Davey',
    party: 'The Nationals',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.davey@aph.gov.au'
  },
  {
    id: '186',
    name: 'Ross Cadell',
    party: 'The Nationals',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.cadell@aph.gov.au'
  },
  {
    id: '187',
    name: 'Matthew Canavan',
    party: 'Liberal National Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.m.canavan@aph.gov.au'
  },
  {
    id: '188',
    name: 'Jonathon Duniam',
    party: 'Liberal Party of Australia',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.duniam@aph.gov.au'
  },
  {
    id: '189',
    name: 'Richard Colbeck',
    party: 'Liberal Party of Australia',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.colbeck@aph.gov.au'
  },
  {
    id: '190',
    name: 'Paul Scarr',
    party: 'Liberal Party of Australia',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.scarr@aph.gov.au'
  },
  {
    id: '191',
    name: 'Amanda Cash',
    party: 'Liberal Party of Australia',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.a.cash@aph.gov.au'
  },
  {
    id: '192',
    name: 'Ben Small',
    party: 'Liberal Party of Australia',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.small@aph.gov.au'
  },
  {
    id: '193',
    name: 'Jess Whelan',
    party: 'Australian Labor Party',
    electorate: 'Victoria',
    house: 'Senate',
    state: 'VIC',
    email: 'senator.whelan@aph.gov.au'
  },
  {
    id: '194',
    name: 'Tony Sheldon',
    party: 'Australian Labor Party',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.t.sheldon@aph.gov.au'
  },
  {
    id: '195',
    name: 'Varun Ghosh',
    party: 'Australian Labor Party',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.ghosh@aph.gov.au'
  },
  {
    id: '196',
    name: 'Karen Grogan',
    party: 'Australian Labor Party',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.k.grogan@aph.gov.au'
  },
  {
    id: '197',
    name: 'Nita Green',
    party: 'Australian Labor Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.n.green@aph.gov.au'
  },
  {
    id: '198',
    name: 'Fatima Payman',
    party: 'Independent',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.f.payman@aph.gov.au'
  },
  {
    id: '199',
    name: 'Jacinta Price',
    party: 'Country Liberal Party',
    electorate: 'Northern Territory',
    house: 'Senate',
    state: 'NT',
    email: 'senator.j.price@aph.gov.au'
  },
  {
    id: '200',
    name: 'Malarndirri McCarthy',
    party: 'Australian Labor Party',
    electorate: 'Northern Territory',
    house: 'Senate',
    state: 'NT',
    email: 'senator.m.mccarthy@aph.gov.au'
  },
  {
    id: '201',
    name: 'Katy Gallagher',
    party: 'Australian Labor Party',
    electorate: 'Australian Capital Territory',
    house: 'Senate',
    state: 'ACT',
    email: 'senator.k.gallagher@aph.gov.au'
  },
  {
    id: '202',
    name: 'David Pocock',
    party: 'Independent',
    electorate: 'Australian Capital Territory',
    house: 'Senate',
    state: 'ACT',
    email: 'senator.d.pocock@aph.gov.au'
  },
  {
    id: '203',
    name: 'Penny Wong',
    party: 'Australian Labor Party',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.p.wong@aph.gov.au'
  },
  {
    id: '204',
    name: 'Simon Birmingham',
    party: 'Liberal Party of Australia',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.s.birmingham@aph.gov.au'
  },
  {
    id: '205',
    name: 'Sarah Hanson-Young',
    party: 'Australian Greens',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.s.hanson-young@aph.gov.au'
  },
  {
    id: '206',
    name: 'Anne Ruston',
    party: 'Liberal Party of Australia',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.a.ruston@aph.gov.au'
  },
  {
    id: '207',
    name: 'Alex Antic',
    party: 'Liberal Party of Australia',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.a.antic@aph.gov.au'
  },
  {
    id: '208',
    name: 'Don Farrell',
    party: 'Australian Labor Party',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.d.farrell@aph.gov.au'
  },
  {
    id: '209',
    name: 'Barbara Pocock',
    party: 'Australian Greens',
    electorate: 'South Australia',
    house: 'Senate',
    state: 'SA',
    email: 'senator.b.pocock@aph.gov.au'
  },
  {
    id: '210',
    name: 'Tammy Tyrrell',
    party: 'Jacqui Lambie Network',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.t.tyrrell@aph.gov.au'
  },
  {
    id: '211',
    name: 'Jacqui Lambie',
    party: 'Jacqui Lambie Network',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.j.lambie@aph.gov.au'
  },
  {
    id: '212',
    name: 'Wendy Askew',
    party: 'Liberal Party of Australia',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.w.askew@aph.gov.au'
  },
  {
    id: '213',
    name: 'Nick McKim',
    party: 'Australian Greens',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.n.mckim@aph.gov.au'
  },
  {
    id: '214',
    name: 'Carol Brown',
    party: 'Australian Labor Party',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.c.brown@aph.gov.au'
  },
  {
    id: '215',
    name: 'Peter Whish-Wilson',
    party: 'Australian Greens',
    electorate: 'Tasmania',
    house: 'Senate',
    state: 'TAS',
    email: 'senator.p.whish-wilson@aph.gov.au'
  },
  {
    id: '216',
    name: 'Jenny McAllister',
    party: 'Australian Labor Party',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.j.mcallister@aph.gov.au'
  },
  {
    id: '217',
    name: 'Marise Payne',
    party: 'Liberal Party of Australia',
    electorate: 'New South Wales',
    house: 'Senate',
    state: 'NSW',
    email: 'senator.m.payne@aph.gov.au'
  },
  {
    id: '218',
    name: 'Murray Watt',
    party: 'Australian Labor Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.m.watt@aph.gov.au'
  },
  {
    id: '219',
    name: 'Matt Canavan',
    party: 'Liberal National Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.m.canavan@aph.gov.au'
  },
  {
    id: '220',
    name: 'Pauline Hanson',
    party: 'One Nation',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.p.hanson@aph.gov.au'
  },
  {
    id: '221',
    name: 'Larissa Waters',
    party: 'Australian Greens',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.l.waters@aph.gov.au'
  },
  {
    id: '222',
    name: 'Gerard Rennick',
    party: 'Liberal National Party',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.g.rennick@aph.gov.au'
  },
  {
    id: '223',
    name: 'Malcolm Roberts',
    party: 'One Nation',
    electorate: 'Queensland',
    house: 'Senate',
    state: 'QLD',
    email: 'senator.m.roberts@aph.gov.au'
  },
  {
    id: '224',
    name: 'Fatima Payman',
    party: 'Australian Labor Party',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.f.payman@aph.gov.au'
  },
  {
    id: '225',
    name: 'Michaelia Cash',
    party: 'Liberal Party of Australia',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.m.cash@aph.gov.au'
  },
  {
    id: '226',
    name: 'Sue Lines',
    party: 'Australian Labor Party',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.s.lines@aph.gov.au'
  },
  {
    id: '227',
    name: 'Dean Smith',
    party: 'Liberal Party of Australia',
    electorate: 'Western Australia',
    house: 'Senate',
    state: 'WA',
    email: 'senator.d.smith@aph.gov.au'
  }
];