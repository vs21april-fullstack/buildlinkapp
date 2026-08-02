"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import type { Conversation, ChatMessage } from "@/lib/types";
import { sendMessage as sendMessageAction } from "@/lib/actions";

import { ChatThread } from "./chat-thread";
import { ConversationList } from "./conversation-list";

const TOTAL_CONVERSATIONS = 24;

type MessagesViewProps = {
  initialConversations: Conversation[];
};

export function MessagesView({ initialConversations }: MessagesViewProps) {
  const [activeId, setActiveId] = useState<string | null>(
    initialConversations[0]?.id ?? null,
  );
  const [search, setSearch] = useState("");
  const [extraMessages, setExtraMessages] = useState<Record<string, ChatMessage[]>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return initialConversations;
    return initialConversations.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.lastMessage.toLowerCase().includes(q),
    );
  }, [search, initialConversations]);

  const active = initialConversations.find((c) => c.id === activeId) ?? null;
  const thread = active ? [...active.thread, ...(extraMessages[active.id] ?? [])] : [];

  const sendMessage = (text: string) => {
    if (!activeId) return;
    setExtraMessages((prev) => ({
      ...prev,
      [activeId]: [
        ...(prev[activeId] ?? []),
        {
          id: `new-${(prev[activeId]?.length ?? 0) + 1}`,
          from: "me",
          text,
          time: "Just now",
        },
      ],
    }));
    sendMessageAction(activeId, text);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8.5rem)] max-w-7xl flex-col">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="rounded-lg bg-white pl-9"
          />
        </div>
      </div>

      <Card className="mt-4 flex min-h-0 flex-1 flex-row overflow-hidden p-0">
        <ConversationList
          conversations={filtered}
          totalCount={TOTAL_CONVERSATIONS}
          activeId={activeId ?? ""}
          onSelect={setActiveId}
        />
        {active ? (
          <ChatThread conversation={active} thread={thread} onSend={sendMessage} />
        ) : (
          <div className="hidden min-w-0 flex-1 items-center justify-center border-l bg-muted/20 md:flex">
            <div className="max-w-sm px-6 text-center">
              <p className="text-base font-semibold">No conversations yet</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Your messages will appear here once you connect with contractors.
              </p>
            </div>
          </div>
        )}
      </Card>

      <p className="mt-3 text-xs text-muted-foreground md:hidden">
        Open on a larger screen to view the conversation thread.
      </p>
    </div>
  );
}
