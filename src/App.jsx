import { useReducer, useState } from 'react'

const INCREMENT = 'INCREMENT'
const RESET = 'RESET'

export default function App() {
  // const [count, setCount] = useState(0)
  // return (
  //   <>
  //     <button
  //       onClick={() => setCount(count + 1)}
  //     >
  //       {count}
  //     </button>
  //     <button onClick={() => setCount(0)}>Reset</button>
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
      default: {
        return currentState
      }
    }
  }
  const [state, dispatch] = useReducer(reducer, 5)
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
    </>
  )
}
