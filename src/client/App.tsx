import "./App.css";

import { AssistantRuntimeProvider } from "@assistant-ui/react";
import { useChatRuntime, AssistantChatTransport } from "@assistant-ui/react-ai-sdk";
import { Thread } from "@/components/assistant-ui/thread";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThreadListSidebar } from "@/components/assistant-ui/threadlist-sidebar";

function App() {

  const runtime = useChatRuntime({
    transport: new AssistantChatTransport({
      api: "http://localhost:3000/chat",
    }),
  });

  return (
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
