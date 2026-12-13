import { useState } from 'react'

const App = () => {
    const [value, setValue] = useState(0)

    return <div>
        <h1>Give feedback</h1>
        <button onClick={() => setValue(value + 1)}>Good</button>
        <p>{value}</p>
    </div>
}

export default App