import { ArchiveCategory } from '../types';

export const MOCK_ARCHIVE_DATA: ArchiveCategory[] = [
  {
    id: 'hansard-records',
    title: 'Hansard Records',
    description: 'Official parliamentary debate transcripts and proceedings',
    icon: '📜',
    documents: [
      {
        id: 'hansard-001',
        title: 'House of Representatives Debate - Climate Policy',
        type: 'hansard',
        date: '2025-01-15',
        summary: 'Parliamentary debate on new climate change legislation and carbon emission targets.',
        content: 'Mr. ALBANESE (Grayndler—Prime Minister): Mr Speaker, this government is committed to achieving net zero emissions by 2050...',
        tags: ['climate', 'environment', 'legislation']
      },
      {
        id: 'hansard-002',
        title: 'Senate Estimates - Defence Budget',
        type: 'hansard',
        date: '2025-01-12',
        summary: 'Senate committee questioning on defence spending and military procurement.',
        content: 'Senator WONG: Minister, can you explain the $2.3 billion increase in defence spending...',
        tags: ['defence', 'budget', 'estimates']
      }
    ]
  },
  {
    id: 'parliamentary-bills',
    title: 'Parliamentary Bills',
    description: 'Current and historical legislation before Parliament',
    icon: '📋',
    documents: [
      {
        id: 'bill-001',
        title: 'Housing Affordability Amendment Bill 2025',
        type: 'bill',
        date: '2025-01-10',
        summary: 'Proposed amendments to housing policy to address affordability crisis.',
        content: 'A Bill for an Act to amend the National Housing Finance and Investment Corporation Act 2018...',
        tags: ['housing', 'affordability', 'amendment']
      }
    ]
  },
  {
    id: 'committee-reports',
    title: 'Committee Reports',
    description: 'Parliamentary committee findings and recommendations',
    icon: '📊',
    documents: [
      {
        id: 'report-001',
        title: 'Education Funding Inquiry Report',
        type: 'report',
        date: '2025-01-08',
        summary: 'Parliamentary committee report on education funding distribution across states.',
        content: 'The committee finds that current education funding mechanisms require significant reform...',
        tags: ['education', 'funding', 'inquiry']
      }
    ]
  },
  {
    id: 'ministerial-speeches',
    title: 'Ministerial Speeches',
    description: 'Important speeches and statements from government ministers',
    icon: '🎤',
    documents: [
      {
        id: 'speech-001',
        title: 'PM Address on Economic Recovery',
        type: 'speech',
        date: '2025-01-05',
        summary: 'Prime Minister\'s address to the National Press Club on economic recovery plans.',
        content: 'Fellow Australians, our nation stands at a crossroads of economic opportunity...',
        tags: ['economy', 'recovery', 'address']
      }
    ]
  }
];