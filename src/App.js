import Header from "./components/Header";
import Profile from "./components/Profile";
import Footer from "./components/Footer";
import Button from "./components/Button";
import './App.css';
import './Practice/practice.js';
import State from "./components/State.jsx";
import ConditionalRendering from "./components/Conditional-Rendering.jsx";
import Map from "./Practice/map.jsx";
import Form from "./components/Form.jsx";
import CLuseffect from "./components/CLuseffect.jsx";

function App() {
    return (
      <div>
        <CLuseffect />
        <Header />
        <State />
        <ConditionalRendering  />

        <h2>Hello Mubashir 👋</h2>
        <p>I am learning ReactJS.</p>

        <Button />
        <Form />
        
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
        <Map />
      </div>
    );
}

export default App;
