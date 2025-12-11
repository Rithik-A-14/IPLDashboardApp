import './index.css'

const MatchCard = props => {
  const {recent} = props
  const {result, competingTeam, competingTeamLogo, matchStatus} = recent

  return (
    <li className="recent-match-list-item">
      <img
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
        className="competing-team-logo img-team"
      />
      <p className="team-date text-heading">{competingTeam}</p>
      <p className="team-venue-result text-heading">{result}</p>
      <p className={matchStatus === 'Won' ? 'green' : 'red'}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
