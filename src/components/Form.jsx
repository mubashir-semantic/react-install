import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [SubmittedName, setSubmittedName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedName(name);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        placeholder="Enter your name"
        onChange={(event) => {
          setName(event.target.value);
        }}
      />

      <button type="submit">Submit</button>

      {/* <h1>Hello {name}</h1> */}
      <h2>Submitted Name: {SubmittedName}</h2>
    </form>
  );
}

export default App;