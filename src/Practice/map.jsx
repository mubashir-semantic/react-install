function App() {
    const fruits = ["Apple", "Banana", "Mango"];

return (
    <>
        {
            fruits.map((fruit) => {
                return <h1>{fruit}</h1>;
            })
        }
    </>
);
}

export default App;