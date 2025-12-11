import {Component} from 'react'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import TeamCard from '../TeamCard'

import './index.css'

class Home extends Component {
  state = {listIPLIeams: [], isLoader: true}

  componentDidMount() {
    this.getIPLTeamsList()
  }

  getIPLTeamsList = async () => {
    const response = await fetch('https://apis.ccbp.in/ipl')
    const data = await response.json()
    const newData = data.teams.map(eachTeam => ({
      name: eachTeam.name,
      id: eachTeam.id,
      teamImageUrl: eachTeam.team_image_url,
    }))
    this.setState({listIPLIeams: newData, isLoader: false})
  }

  render() {
    const {listIPLIeams, isLoader} = this.state
    console.log(listIPLIeams)
    return (
      <div className="IPL-bg">
        <div className="titel-card">
          <img
            src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
            alt="ipl logo"
            className="titel-img"
          />
          <h1 className="titel">IPL Dashboard</h1>
        </div>
        {isLoader ? (
          <div>
            <Loader type="Oval" color="#ffffff" height={50} width={50} />
          </div>
        ) : (
          <ul className="team-card">
            {listIPLIeams.map(eachTeam => (
              <TeamCard key={eachTeam.id} teamData={eachTeam} />
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default Home
