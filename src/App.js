import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import Social from './Social';
import Footer from './Footer';
import Content from './Content';
import AnotherContent from './AnotherContent';
import Contacting from './Contacting';

function App() {
  return (
    <div className="App">
      <Navbar/>
      <br/>
      <Home/>
      <br/>
      <Social/>
      <br/>
      <Content/>
      <br/>
      <AnotherContent/>
      <br/>
      <Contacting/>
      <br/>
      <Footer/>
    </div>
  );
}

export default App;
