import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from '../redux/actions/counterAction';

const Counter = () => {

    // how to access the state from the store
    // React-Redux gives a fn called useSelector
    // useSelector provides access to the store or subscribes to the store

    const count = useSelector((state) => state.count)
    const dispatch = useDispatch();
  return (
    <div>
        <h3>{count}</h3>
        <button onClick={() => dispatch(increment())}>Increase Count</button>
        <button onClick={() => dispatch(decrement())}>Decrease Count</button>
    </div>
  )
}

export default Counter