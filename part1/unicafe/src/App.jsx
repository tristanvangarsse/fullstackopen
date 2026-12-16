import { useState } from 'react'

const Button = (props) => {
    return (
        <button onClick={props.onClick}>
            {props.text}
        </button>
    )
}

const Statistics = (props) => {
    const all = props.good + props.neutral + props.bad

    if (all === 0) {
        return (
            <div>
                <h1>Statistics</h1>
                <p>No feedback given</p>
            </div>
        )
    }
    
    return (
        <div>
            <h1>Statistics</h1>
            <StatisticLine text="Good" value={props.good} />
            <StatisticLine text="Neutral" value={props.neutral} />
            <StatisticLine text="Bad" value={props.bad} />
            <StatisticLine text="All" value={all} />
            <StatisticLine text="Average" value={(props.good - props.bad) / all}/>
            <StatisticLine text="Positive" value={`${(props.good / all) * 100} %`}/>
        </div>
    )
}

const StatisticLine = (props) => {
    return <p>{props.text}: {props.value}</p>
}

const App = () => {
    const [good, setGood] = useState(0)
    const [neutral, setNeutral] = useState(0)
    const [bad, setBad] = useState(0)

    return (
        <div>
            <h1>Give feedback</h1>
            <Button text="Good" onClick={() => setGood(good + 1)} />
            <Button text="Neutral" onClick={() => setNeutral(neutral + 1)} />
            <Button text="Bad" onClick={() => setBad(bad + 1)} />
            <Statistics good={good} neutral={neutral} bad={bad} />
        </div>
    )
}

export default App