function Profile(props) {
    return (
        <div>
            <h1>Name: {props.name}</h1>
            <h3>Age: {props.age}</h3>
            <h3>Qualification: {props.qualification}</h3>
            <h3>Hobbies: {props.hobbies}</h3>
        </div>
    );
}

export default Profile;