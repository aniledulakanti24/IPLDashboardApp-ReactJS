import './index.css'

const MatchCard = props => {
  const {matchDetails} = props
  const {competingTeamLogo, competingTeam, result, matchStatus} = matchDetails
  const isWonClassName = matchStatus === 'Won' ? 'match-won' : 'match-lost'
  return (
    <li className="match-card-container">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="MatchCard-competingTeam-logo"
      />
      <p className="matchDetails-team-name">{competingTeam}</p>
      <p className="matchDetails-team-result">{result}</p>
      <p className={`matchDetails-status ${isWonClassName}`}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
