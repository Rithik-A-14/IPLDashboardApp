import './index.css'

const LatestMatch = props => {
  const {latestMatch} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
  } = latestMatch

  return (
    <div className="match-card">
      <div className="team-with-logo">
        <div className="match-details-card">
          <p className="team-competing">{competingTeam}</p>
          <p className="team-date">{date}</p>
          <p className="team-venue-result">{venue}</p>
          <p className="team-venue-result">{result}</p>
        </div>
        <img
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
          className="competing-team-logo hide-logo-2"
        />
      </div>
      <img
        src={competingTeamLogo}
        alt={competingTeam}
        className="competing-team-logo hide-logo-1"
      />
      <div className="match-details-card">
        <h3 className="team-additional">First Innings</h3>
        <p className="team-additional-result">{firstInnings}</p>
        <h3 className="team-additional">Second Innings</h3>
        <p className="team-additional-result">{secondInnings}</p>
        <h3 className="team-additional">Man Of The Match</h3>
        <p className="team-additional-result">{manOfTheMatch}</p>
        <h3 className="team-additional">Umpires</h3>
        <p className="team-additional-result">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
