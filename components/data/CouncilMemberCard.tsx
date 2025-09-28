import { CouncilMember } from '@/lib/types'

interface CouncilMemberCardProps {
  member: CouncilMember
  onClick?: () => void
}

export function CouncilMemberCard({ member, onClick }: CouncilMemberCardProps) {
  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'Mayor':
        return '👑'
      case 'Mayor Pro Tem':
        return '🎭'
      default:
        return '🏛️'
    }
  }

  const getVillainEmoji = (villainName: string) => {
    switch (villainName) {
      case 'Dr. Budget Buster':
        return '👑'
      case 'The Zoning Zealot':
        return '🏗️'
      case 'Tax Tornado':
        return '💰'
      case 'Commissioner Concrete':
        return '🚧'
      case 'Bureaucrat Supreme':
        return '📋'
      case 'The Spin Doctor':
        return '🎭'
      case 'Captain Controversy':
        return '⚡'
      default:
        return '🦹‍♀️'
    }
  }

  const villainEmoji = member.villainPersona
    ? getVillainEmoji(member.villainPersona.villainName)
    : getRoleIcon(member.role)

  const displayName = member.villainPersona?.villainName || member.name

  return (
    <div
      className={`bg-white border-2 border-purple-200 rounded-lg p-6 transition-all duration-300 ${
        onClick ? 'hover:bg-purple-50 cursor-pointer hover:shadow-lg hover:border-purple-300' : ''
      }`}
      onClick={onClick}
    >
      {/* Header */}
      <div className="text-center mb-4">
        <div className="text-4xl mb-3">{villainEmoji}</div>
        <h3 className="text-lg font-bold text-purple-900 mb-1">
          {displayName}
        </h3>
        <div className="text-sm text-purple-700 mb-2">
          {member.role}{member.district && ` - District ${member.district}`}
        </div>
        {member.villainPersona && (
          <div className="text-xs text-gray-600 italic">
            &quot;{member.villainPersona.catchphrase}&quot;
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Term:</span>
          <span className="font-medium">#{member.termNumber}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Active:</span>
          <span className={`font-medium ${member.active ? 'text-green-600' : 'text-red-600'}`}>
            {member.active ? '✓ Active' : '✗ Inactive'}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Term Ends:</span>
          <span className="font-medium">
            {new Date(member.termEnd).getFullYear()}
          </span>
        </div>
      </div>

      {/* Committees */}
      <div className="mb-4">
        <div className="text-xs font-semibold text-gray-700 mb-2">COMMITTEES</div>
        <div className="space-y-1">
          {member.committees.chair.map((committee, index) => (
            <div key={index} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
              Chair: {committee}
            </div>
          ))}
          {member.committees.member.slice(0, 2).map((committee, index) => (
            <div key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              Member: {committee}
            </div>
          ))}
        </div>
      </div>

      {/* Villain Info */}
      {member.villainPersona && (
        <div className="border-t border-purple-200 pt-4">
          <div className="text-xs font-semibold text-purple-700 mb-2">VILLAIN PROFILE</div>
          <div className="space-y-1 text-xs">
            <div>
              <span className="text-gray-600">Type:</span> {member.villainPersona.villainType}
            </div>
            <div>
              <span className="text-gray-600">Evil Plan:</span>
              <div className="text-gray-700 italic text-xs mt-1">
                {member.villainPersona.evilPlan}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contact Info */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="text-xs text-gray-600">
          📧 {member.contactInfo.email}
        </div>
        <div className="text-xs text-gray-600">
          📞 {member.contactInfo.phone}
        </div>
      </div>
    </div>
  )
}