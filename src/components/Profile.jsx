function Profile({ name, age, qualification, hobbies }) {
    return (
        <div>
            <h1>Name: {name}</h1>
            <h3>Age: {age}</h3>
            <h3>Qualification: {qualification}</h3>
            <h3>Hobbies: {hobbies}</h3>
        </div>
    );
}

export default Profile;