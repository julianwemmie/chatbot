import "./App.css";
import { useState } from "react";
import { ContentBlock, ContentBlockParam, Message, MessageParam } from "@anthropic-ai/sdk/resources";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

import { AssistantRuntimeProvider } from "@assistant-ui/react";
import { useChatRuntime, AssistantChatTransport } from "@assistant-ui/react-ai-sdk";
import { ThreadList } from "@/components/assistant-ui/thread-list";
import { Thread } from "@/components/assistant-ui/thread";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThreadListSidebar } from "@/components/assistant-ui/threadlist-sidebar";

/*
export interface MessageParam {
  content: string | Array<ContentBlockParam>;

  role: 'user' | 'assistant';
}
*/

function App() {
  // const [inputValue, setInputValue] = useState("");
  // const [conversation, setConversation] = useState<MessageParam[]>([]);

  // const sendMessage = () => {
  //   console.log('fetching')
  //   const newConversation = [...conversation, { role: 'user' as const, content: inputValue }];
  //   setConversation(newConversation);
  //   const res = fetch('http://localhost:3000/chat', {
  //     method: 'POST',
  //     headers: {
  //       'Content-Type': 'application/json'
  //     },
  //     body: JSON.stringify({ content: newConversation })
  //   }).then(res => res.json())
  //     .then(data => {
  //       console.log('response:', data)
  //       const assistantMessage = getMessageParamFromMessage(data);
  //       setConversation(prev => [...prev, assistantMessage])
  //     })
  // }

  // const handleClick = () => {
  //   sendMessage();
  //   setInputValue('');
  // }

  // const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
  //   if (e.key === 'Enter') {
  //     sendMessage();
  //     setInputValue('');
  //   }
  // }

  // const getMessageParamFromMessage = (message: Message): MessageParam => {
  //   const content = message.content.at(-1);
  //   if (content?.type === 'text') {
  //     return { role: message.role, content: content.text }
  //   }
  //   return { role: message.role, content: '' }
  // }

  // const renderContentBlock = (contentBlock: ContentBlockParam[] | string) => {
  //   if (typeof contentBlock === 'string') {
  //     return contentBlock;
  //   }
  //   return contentBlock.map((block, index) => {
  //     if (block.type === 'text') {
  //       return <p key={index}>{block.text}</p>
  //     }
  //     return null;
  //   })
  // }

  const runtime = useChatRuntime({
    transport: new AssistantChatTransport({
      api: "http://localhost:3000/chat",
    }),
  });

  return (
    // <Card className="max-w-md mx-auto mt-20 ">
    //   <CardHeader>
    //     <CardTitle>Fractal Chat</CardTitle>
    //   </CardHeader>
    //   <CardContent>
    //     <div className="flex">
    //       <Textarea
    //         className="resize-none min-h-10 max-h-40"
    //         value={inputValue}
    //         onChange={(e) => setInputValue(e.target.value)}
    //         onKeyDown={handleKeyDown}
    //       />
    //       <Button onClick={handleClick}>go</Button>
    //       <Button onClick={() => setConversation([])}>reset</Button>
    //     </div>
    //     <div>{conversation.map((item: MessageParam) => <p key={`${item.role}-${item.content}`}>{item.role}: {renderContentBlock(item.content)}</p>)}</div>
    //   </CardContent>
    // </Card>
    <div className="flex h-screen">
      <AssistantRuntimeProvider runtime={runtime}>
        <SidebarProvider>
          <ThreadListSidebar />
          <SidebarInset>
            <SidebarTrigger className="absolute top-4 left-4 z-1" />
            <div className="flex-1 min-h-0">
              <Thread />
            </div>
          </SidebarInset>
        </SidebarProvider>
      </AssistantRuntimeProvider>
    </div>
  );
}

export default App;
