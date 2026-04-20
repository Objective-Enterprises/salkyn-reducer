import { useReducer, useState } from 'react'

const INCREMENT = 'INCREMENT'
const RESET = 'RESET'
const CHANGE = 'CHANGE'

export default function App() {
  // const [count, setCount] = useState(0)
  // const [newCount, setNewCount] = useState('')
  // return (
  //   <>
  //     <button
  //       onClick={() => setCount(count + 1)}
  //     >
  //       {count}
  //     </button>
  //     <button onClick={() => setCount(0)}>Reset</button>
  //     <form
  //       onSubmit={e => {
  //         e.preventDefault()
  //         setCount(Number(newCount))
  //       }}
  //     >
  //       <input
  //         placeholder='Change count'
  //         value={newCount}
  //         onChange={e => setNewCount(e.target.value)}
  //       />
  //       <button>Submit</button>
  //     </form>
  //   </>
  // )

  // WHATEVER THE REDUCER RETURNS IS THE NEW STATE
  function reducer (currentState, action) {
    // if (action.type === INCREMENT) {
    //   return currentState + 1
    // } else if (action.type === RESET) {
    //   return 5
    // } else {
    //   return currentState
    // }

    switch (action.type) {
      case INCREMENT: {
        return currentState + 1
      }
      case RESET: {
        return 5
      }
      case CHANGE: {
        return action.payload
      }
      default: {
        return currentState
      }
    }
  }
  const [state, dispatch] = useReducer(reducer, 5)
  const [newCount, setNewCount] = useState('')
  return (
    <>
      <button
        onClick={() => {
          const action = { type: INCREMENT }
          dispatch(action)
        }}
      >
        {state}
      </button>
      <button
        onClick={() => {
          const action = { type: RESET }
          dispatch(action)
        }}
      >
        RESET
      </button>
      <form
        onSubmit={e => {
          e.preventDefault()
          const action = { type: CHANGE, payload: Number(newCount) }
          dispatch(action)
        }}
      >
        <input
          placeholder='Change count'
          value={newCount}
          onChange={e => setNewCount(e.target.value)}
        />
        <button>Submit</button>
      </form>
    </>
  )
}
