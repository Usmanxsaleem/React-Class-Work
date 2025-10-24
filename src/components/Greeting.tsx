type GreetingProps = {
    name: string;
};

function Greeting({name}: GreetingProps){
    return <h2>Welcome, {name}</h2>;
}

export default Greeting;