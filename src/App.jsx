import { useState } from 'react'
import { ChatInput } from './components/ChatInput.jsx';
import { ChatMessages } from './components/ChatMessages.jsx';
import './App.css';

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: 'Hello chatbot',
      sender: 'user',
      id: '1'
    },
    {
      message: 'Hello, how can i help you?',
      sender: 'bot',
      id: '2'
    },
    {
      message: 'can you get me todays date?',
      sender: 'user',
      id: '3'
    },
    {
      message: `Today is ${new Date().toLocaleDateString()}`,
      sender: 'bot',
      id: '4'
    }
  ]);
  //const chatMessages = array[0];
  //const setChatMessages = array[1];
  //const [chatMessages, setChatMessages] = array;


  return(
    <div className="app-container">
      <ChatMessages 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
        <ChatInput 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App
