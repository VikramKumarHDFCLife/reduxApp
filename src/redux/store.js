/// creete store and attach the reducer here
import counterReducer from './reducers/counter';
 import { createStore } from 'redux'

const store = createStore(counterReducer)

export default store;