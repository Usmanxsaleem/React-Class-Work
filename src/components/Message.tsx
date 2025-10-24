type MessageProps = {
    text : string;
};

function Message({text}: MessageProps){
    return <h2>{text}</h2>;
}
export default Message;