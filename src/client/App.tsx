import "./App.css";
import { useState } from "react";
import { ContentBlock, ContentBlockParam, Message, MessageParam } from "@anthropic-ai/sdk/resources";

/*
export interface MessageParam {
  content: string | Array<ContentBlockParam>;

  role: 'user' | 'assistant';
}
*/

function App() {
  const [inputValue, setInputValue] = useState("");
  const [conversation, setConversation] = useState<MessageParam[]>([]);

  const sendMessage = () => {
    console.log('fetching')
    const newConversation = [...conversation, { role: 'user' as const, content: inputValue }];
    setConversation(newConversation);
    const res = fetch('http://localhost:3000/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ content: newConversation })
    }).then(res => res.json())
      .then(data => {
        console.log('response:', data)
        const assistantMessage = getMessageParamFromMessage(data);
        setConversation(prev => [...prev, assistantMessage])
      })
  }

  const handleClick = () => {
    sendMessage();
    setInputValue('');
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMessage();
      setInputValue('');
    }
  }

  const getMessageParamFromMessage = (message: Message): MessageParam => {
    const content = message.content.at(-1);
    if (content?.type === 'text') {
      return { role: message.role, content: content.text }
    }
    return { role: message.role, content: '' }
  }

  const renderContentBlock = (contentBlock: ContentBlockParam[] | string) => {
    if (typeof contentBlock === 'string') {
      return contentBlock;
    }
    return contentBlock.map((block, index) => {
      if (block.type === 'text') {
        return <p key={index}>{block.text}</p>
      }
      return null;
    })
  }


  return (
    <div >
      <div style={{
        display: "flex"
      }}>
        <input
          type="textarea"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleClick}>go</button>
        <button onClick={() => setConversation([])}>reset</button>
      </div>
      <div>{conversation.map((item: MessageParam) => <p key={`${item.role}-${item.content}`}>{item.role}: {renderContentBlock(item.content)}</p>)}</div>
    </div>
  );
}

export default App;
