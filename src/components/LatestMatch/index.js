import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    competingTeam,
    date,
    venue,
    result,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatchDetails

  return (
    <div className="match-container">
      <h1 className="match-heading">Latest Matches</h1>
      <div className="match-card">
        <div className="match-details-logo-wrapper">
          <div className="match-details-left">
            <p className="latest-match-team-name">{competingTeam}</p>
            <p className="match-date">{date}</p>
            <p className="match-venue">{venue}</p>
            <p className="match-result">{result}</p>
          </div>
          <img
            src={competingTeamLogo}
            className="team-logo"
            alt={`latest match ${competingTeam}`}
          />
        </div>
        <hr className="divider" />
        <div className="match-details-right">
          <p className="details-label">First Innings</p>
          <p className="details-value">{firstInnings}</p>
          <p className="details-label">Second Innings</p>
          <p className="details-value">{secondInnings}</p>
          <p className="details-label">Man Of The Match</p>
          <p className="details-value">{manOfTheMatch}</p>
          <p className="details-label">Umpires</p>
          <p className="details-value">{umpires}</p>
        </div>
      </div>
    </div>
  )
}

export default LatestMatch
