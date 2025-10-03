import botProfileImage from '../assets/bot.png';
import userProfileImage from '../assets/user.png';
import './ChatMessage.css'

export function ChatMessage(props){
    const {message, sender} = props;

    if(sender != "user" && sender != "bot"){
        throw new Error("Invalid sender");
    }

    return(
        <div className={sender == 'bot' ? 'chat-message-bot' : 'chat-message-user'}>
        {sender == 'bot' && <img src={botProfileImage} className="chat-message-profile" />}
        <div className="chat-message-text">{message}</div>
        {sender == 'user' && <img src={userProfileImage} className="chat-message-profile" />}
        
        </div>
    );
}