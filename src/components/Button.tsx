type ButtonProps = {
    onClickHandler: () => void;
};

function Button({onClickHandler}: ButtonProps){
    return <button onClick={onClickHandler}>Click me</button>;
}

export default Button;




