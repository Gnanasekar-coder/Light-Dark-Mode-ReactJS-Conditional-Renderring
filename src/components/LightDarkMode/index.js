// Write your code here
import {Component} from 'react'
import './index.css'

class LightDark extends Component {
  state = {isDark: true}

  onClickBut = () => {
    this.setState(preState => ({isDark: !preState.isDark}))
  }

  render() {
    const {isDark} = this.state
    const color = isDark ? 'dark-node' : 'light-node'
    const buttonText = isDark ? 'Light Mode' : 'Dark Mode'

    return (
      <div>
        <div className={`container ${color}`}>
          <h1>Click To Change Mode</h1>
          <button type="button" onClick={this.onClickBut}>
            {buttonText}
          </button>
        </div>
      </div>
    )
  }
}

export default LightDark
