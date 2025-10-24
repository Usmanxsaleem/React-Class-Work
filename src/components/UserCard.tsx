type UserCardProps = {
    name: string;
    age: number;
    city: string;
}

function UserCard({name,age, city}: UserCardProps){
    return(
        <div>
            <h2>{name}</h2>
            <h3>{age}</h3>
            <p>{city}</p>
        </div>
    );
}

export default UserCard;

