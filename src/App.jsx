import Header from './components/components-jsx/Header'
import Main from './components/components-jsx/Main'
import {buttons, languages} from './components/data'
import './App.css'

const App = () => {
  return (

    <>
      <Header />
      <Main languages= {languages} buttons= {buttons} />
    </>

  );
}

export default App
