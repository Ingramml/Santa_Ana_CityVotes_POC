import { Vote } from '@/lib/types'

interface VoteCardProps {
  vote: Vote
  onClick?: () => void
}

export function VoteCard({ vote, onClick }: VoteCardProps) {
  const getOutcomeStyle = (outcome: string) => {
    switch (outcome) {
      case 'Pass':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'Fail':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'Tie':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getOutcomeText = (outcome: string) => {
    const tally = `${vote.tallyAyes}-${vote.tallyNoes}`
    switch (outcome) {
      case 'Pass':
        return `PASSED ${tally}`
      case 'Fail':
        return `FAILED ${tally}`
      case 'Tie':
        return `TIE ${tally}`
      default:
        return outcome.toUpperCase()
    }
  }

  return (
    <div
      className={`border border-gray-200 rounded-lg p-4 transition-all duration-200 ${
        onClick ? 'hover:bg-gray-50 cursor-pointer hover:shadow-md' : ''
      }`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-gray-900 flex-1 mr-4">
          {vote.title}
        </h3>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getOutcomeStyle(vote.outcome)}`}>
          {getOutcomeText(vote.outcome)}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
        {vote.description}
      </p>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-4">
          <span>📅 {new Date(vote.date).toLocaleDateString()}</span>
          <span>🗳️ {vote.agendaItemNumber}</span>
          {vote.category && (
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {vote.category}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-green-600">👍 {vote.tallyAyes}</span>
          <span className="text-red-600">👎 {vote.tallyNoes}</span>
          {vote.tallyAbstain > 0 && (
            <span className="text-gray-500">🤷 {vote.tallyAbstain}</span>
          )}
        </div>
      </div>
    </div>
  )
}