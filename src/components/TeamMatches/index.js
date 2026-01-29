// Write your code here

import {Component} from 'react'
import Loader from 'react-loader-spinner'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

const teamGradients = {
  RCB: 'linear-gradient(to bottom, #a4261d, #1e293b)',
  KKR: 'linear-gradient(to bottom, #5755a7, #1e293b)',
  CSK: 'linear-gradient(to bottom, #f7db00, #1e293b)',
  MI: 'linear-gradient(to bottom, #13418b, #1e293b)',
  SRH: 'linear-gradient(to bottom, #f26d22, #1e293b)',
  RR: 'linear-gradient(to bottom, #da237b, #1e293b)',
  DC: 'linear-gradient(to bottom, #4f5db0, #1e293b)',
  LSG: 'linear-gradient(to bottom, #0f172a, #1e293b)',
  GT: 'linear-gradient(to bottom, #1e293b, #0f172a)',
  PBKS: 'linear-gradient(to bottom, #d91c1f, #1e293b)',
}

class TeamMatches extends Component {
  state = {
    teamBannerUrl: '',
    latestMatchDetails: {},
    recentMatchesDetails: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamDetails()
  }

  getTeamDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(`https://apis.ccbp.in/ipl/${id}`)
    const data = await response.json()
    this.setState({teamBannerUrl: data.team_banner_url})

    const each = data.latest_match_details
    const formattedLatestMatchDetails = {
      umpires: each.umpires,
      result: each.result,
      manOfTheMatch: each.man_of_the_match,
      id: each.id,
      date: each.date,
      venue: each.venue,
      competingTeam: each.competing_team,
      competingTeamLogo: each.competing_team_logo,
      firstInnings: each.first_innings,
      secondInnings: each.second_innings,
      matchStatus: each.match_status,
    }

    const formattedRecentMatchesDetails = data.recent_matches.map(
      eachMatch => ({
        umpires: eachMatch.umpires,
        result: eachMatch.result,
        manOfTheMatch: eachMatch.man_of_the_match,
        id: eachMatch.id,
        date: eachMatch.date,
        venue: eachMatch.venue,
        competingTeam: eachMatch.competing_team,
        competingTeamLogo: eachMatch.competing_team_logo,
        firstInnings: eachMatch.first_innings,
        secondInnings: eachMatch.second_innings,
        matchStatus: eachMatch.match_status,
      }),
    )
    this.setState({
      latestMatchDetails: formattedLatestMatchDetails,
      recentMatchesDetails: formattedRecentMatchesDetails,
      isLoading: false,
    })
  }

  render() {
    const {teamBannerUrl, latestMatchDetails, recentMatchesDetails, isLoading} =
      this.state
    const {match} = this.props
    const {id} = match.params
    return (
      <div
        className="team-matches-container"
        style={{backgroundImage: teamGradients[id]}}
      >
        {isLoading ? (
          <div testid="loader" className="loader-icon">
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <>
            <img
              src={teamBannerUrl}
              alt="team banner"
              className="team-banner-image"
            />
            <LatestMatch latestMatchDetails={latestMatchDetails} />
            <ul className="recent-Matches-Details-container">
              {recentMatchesDetails.map(eachMatch => (
                <MatchCard key={eachMatch.id} matchDetails={eachMatch} />
              ))}
            </ul>
          </>
        )}
      </div>
    )
  }
}

export default TeamMatches
