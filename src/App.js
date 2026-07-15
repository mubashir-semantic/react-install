import Header from "./components/Header";
import Profile from "./components/Profile";
import Footer from "./components/Footer";
import Button from "./components/Button";
import './App.css';
import './Practice/practice.js';


function App() {
  return (
    <div>
      <Header />

      <h2>Hello Mubashir 👋</h2>
      <p>I am learning ReactJS.</p>
      <Button />

      <Profile 
      name="Mubashir"
      age={23}
      qualification="BSCS"
      hobbies="Playing Cricket"
      />

      <Profile 
      name="Ali"
      age={25}
      qualification="BSSE"
      hobbies="Playing Football"
      />

      <Profile
      name="Ahmed"
      age={22}
      qualification="BSIT"
      hobbies="Playing Badminton"
      />

      <Footer />
    </div>
  );
}

export default App;