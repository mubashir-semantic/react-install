function Button() {
    function handleClick() {
        alert("Welcome to ReactJS Environment Setup");
    }

    return (
        <button onClick={handleClick}>Click Me</button>
    );
}

export default Button;