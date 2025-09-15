import Contact from "./component/Contact/contact";
import Footer from "./component/footer/footer";
import Intro from "./component/intro/intro";
import Navbar from "./component/navbar/navbar";
import Skill from "./component/skills/skill";
import Work from "./component/Works/work";
function App() {
  return (
    <div className="App">
     <Navbar />
     <Intro />
     <Skill />
     <Work/> 
     <Contact/>
     <Footer/>
    </div>
  );
}

export default App;
