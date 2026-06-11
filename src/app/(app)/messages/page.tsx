"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileText, Paperclip, Search, SendHorizonal } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  conversations as initialConversations,
  type ChatMessage,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export default function MessagesPage() {
  const [activeId, setActiveId] = useState(initialConversations[0].id);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [extraMessages, setExtraMessages] = useState<Record<string, ChatMessage[]>>({});

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return initialConversations;
    return initialConversations.filter((c) =>
      c.name.toLowerCase().includes(q),
    );
  }, [search]);

  const active = initialConversations.find((c) => c.id === activeId)!;
  const thread = [...active.thread, ...(extraMessages[activeId] ?? [])];

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;
    setExtraMessages((prev) => ({
      ...prev,
      [activeId]: [
        ...(prev[activeId] ?? []),
        { id: `new-${(prev[activeId]?.length ?? 0) + 1}`, from: "me", text, time: "Just now" },
      ],
    }));
    setDraft("");
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-8.5rem)] max-w-7xl flex-col">
      <h1 className="text-2xl font-bold tracking-tight">Messages</h1>

      <Card className="mt-4 flex min-h-0 flex-1 flex-row overflow-hidden p-0">
        {/* Conversation list */}
        <div
          className={cn(
            "flex w-full flex-col border-r md:w-80 md:shrink-0",
            "max-md:data-[chat-open=true]:hidden",
          )}
          data-chat-open={false}
        >
          <div className="border-b p-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations"
                className="rounded-full bg-muted/50 pl-9"
              />
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            {filtered.map((conversation) => (
              <button
                key={conversation.id}
                type="button"
                onClick={() => setActiveId(conversation.id)}
                className={cn(
                  "flex w-full items-start gap-3 border-b p-3.5 text-left transition-colors last:border-0",
                  conversation.id === activeId
                    ? "bg-accent/60"
                    : "hover:bg-muted/50",
                )}
              >
                <span className="relative">
                  <Avatar className="size-10">
                    <AvatarFallback className={cn("text-xs font-bold", conversation.tint)}>
                      {conversation.initials}
                    </AvatarFallback>
                  </Avatar>
                  {conversation.online && (
                    <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "truncate text-sm",
                        conversation.unread > 0 ? "font-semibold" : "font-medium",
                      )}
                    >
                      {conversation.name}
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {conversation.time}
                    </span>
                  </span>
                  <span className="mt-0.5 flex items-center justify-between gap-2">
                    <span className="line-clamp-1 text-xs text-muted-foreground">
                      {conversation.lastMessage}
                    </span>
                    {conversation.unread > 0 && (
                      <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                        {conversation.unread}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            ))}
          </div>
          <p className="border-t p-3 text-center text-xs text-muted-foreground">
            Showing {filtered.length} of {initialConversations.length} conversations
          </p>
        </div>

        {/* Thread */}
        <div className="hidden min-w-0 flex-1 flex-col md:flex">
          <div className="flex items-center gap-3 border-b p-4">
            <span className="relative">
              <Avatar className="size-10">
                <AvatarFallback className={cn("text-xs font-bold", active.tint)}>
                  {active.initials}
                </AvatarFallback>
              </Avatar>
              {active.online && (
                <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-emerald-500 ring-2 ring-white" />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{active.name}</p>
              <p className="text-xs text-muted-foreground">
                {active.online ? "Active now" : "Offline"}
              </p>
            </div>
            <Button variant="outline" size="sm" className="rounded-full" asChild>
              <Link href={`/contractors/${active.contractorId}`}>
                View Contractor Profile
              </Link>
            </Button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-slate-50/70 p-5">
            {thread.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex max-w-[78%] flex-col gap-1",
                  message.from === "me" ? "ml-auto items-end" : "items-start",
                )}
              >
                <div
                  className={cn(
                    "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    message.from === "me"
                      ? "rounded-br-md bg-primary text-white"
                      : "rounded-bl-md border bg-white",
                  )}
                >
                  {message.text}
                </div>
                {message.attachment && (
                  <div
                    className={cn(
                      "flex items-center gap-2 rounded-xl border px-3 py-2",
                      message.from === "me" ? "bg-white" : "bg-white",
                    )}
                  >
                    <FileText className="size-4 text-primary" />
                    <div>
                      <p className="text-xs font-medium">{message.attachment.name}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {message.attachment.size}
                      </p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  {message.reactions && (
                    <span className="rounded-full border bg-white px-1.5 py-0.5 text-xs">
                      {message.reactions.join(" ")}
                    </span>
                  )}
                  <span className="text-[10px] text-muted-foreground">
                    {message.time}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <form
            className="flex items-center gap-2 border-t p-3"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
          >
            <Button type="button" variant="ghost" size="icon" aria-label="Attach a file">
              <Paperclip className="size-4.5" />
            </Button>
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message…"
              className="rounded-full bg-muted/50"
            />
            <Button
              type="submit"
              size="icon"
              className="rounded-full"
              disabled={!draft.trim()}
              aria-label="Send message"
            >
              <SendHorizonal className="size-4.5" />
            </Button>
          </form>
        </div>
      </Card>

      <p className="mt-3 text-xs text-muted-foreground md:hidden">
        Open on a larger screen to view the conversation thread.
      </p>
    </div>
  );
}
