import Header from './components/components-jsx/Header'
import Main from './components/components-jsx/Main'
import languages from './components/languages'
import './App.css'

const App = () => {
  return (

    <>
      <Header />
      <Main languages= {languages} />
    </>

  );
}

export default App
