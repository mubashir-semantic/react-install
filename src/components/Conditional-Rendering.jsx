import React, { useState } from 'react';

// function App() {

//     const [age, setAge] = useState(17);
//     return(
//         <>
//         {age >= 18 ?
//         <h1> Adult</h1>
//         :
//         <h1> Not Adult</h1> 
//         }
//         </>
//     )
// }
function App() {
const [isAdmin, setIsAdmin] = useState(true);

return (
    <>
        <h1>Home Page</h1>

        {
            isAdmin && <h2>Admin Panel</h2>
        }
    </>
);
}

export default App;