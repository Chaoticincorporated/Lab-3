import ColorBoxesContainer from '../Components/ColorBoxesContainer';
import ColorBox from '../Components/ColorBox';
import data from "./data/data";
import './App.css';

function App() {

  return (
    <>
      <ColorBoxesContainer colors={data}/>
    </>
  )
}

export default App
