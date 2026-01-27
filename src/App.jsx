import { App1 } from './pages/GestionComentArticulos/App1'
import { Provider } from 'react-redux';
import { store } from './store/store';
import './App.css'
// import {App} from './pages/GestionComentArticulos/App1'
export const App = ()=>{
  return (
    <>
    <Provider store={store}>
      <App1/>
    </Provider>
    </>
  )
}
