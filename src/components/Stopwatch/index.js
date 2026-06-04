// Write your code here
import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  state = {
    seconds: 0,
  }

  timerId = null

  startTimer = () => {
    if (this.timerId === null) {
      this.timerId = setInterval(() => {
        this.setState(prevState => ({
          seconds: prevState.seconds + 1,
        }))
      }, 1000)
    }
  }

  stopTimer = () => {
    clearInterval(this.timerId)
    this.timerId = null
  }

  resetTimer = () => {
    clearInterval(this.timerId)
    this.timerId = null
    this.setState({seconds: 0})
  }

  formatTime = () => {
    const {seconds} = this.state
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60

    const formattedMinutes = minutes > 9 ? minutes : `0${minutes}`
    const formattedSeconds =
      remainingSeconds > 9 ? remainingSeconds : `0${remainingSeconds}`

    return `${formattedMinutes}:${formattedSeconds}`
  }

  render() {
    return (
      <div className="stopwatch-bg-container">
        <div className="stopwatch-content-container">
          <h1 className="heading">Stopwatch</h1>

          <div className="stopwatch-card">
            <div className="timer-heading-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png"
                alt="stopwatch"
                className="timer-icon"
              />
              <p className="timer-title">Timer</p>
            </div>

            <h1 className="timer-text">{this.formatTime()}</h1>

            <div className="buttons-container">
              <button
                type="button"
                className="button start-button"
                onClick={this.startTimer}
              >
                Start
              </button>
              <button
                type="button"
                className="button stop-button"
                onClick={this.stopTimer}
              >
                Stop
              </button>
              <button
                type="button"
                className="button reset-button"
                onClick={this.resetTimer}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Stopwatch
