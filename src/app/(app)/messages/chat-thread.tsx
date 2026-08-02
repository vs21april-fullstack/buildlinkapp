"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCheck,
  Download,
  FileText,
  MoreHorizontal,
  Paperclip,
  Send,
  Smile,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { ChatMessage, Conversation } from "@/lib/types";
import { cn } from "@/lib/utils";

type ChatThreadProps = {
  conversation: Conversation;
  thread: ChatMessage[];
  onSend: (text: string) => void;
};

function AttachmentCard({ attachment }: { attachment: NonNullable<ChatMessage["attachment"]> }) {
  return (
    <div className="flex w-76 max-w-full items-center gap-3 rounded-xl border bg-white p-2.5 shadow-xs">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-red-50">
        <FileText className="size-4.5 text-red-500" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-foreground">
          {attachment.name}
        </span>
        <span className="block text-xs text-muted-foreground">{attachment.size}</span>
      </span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-8 shrink-0 text-primary hover:text-primary"
        aria-label={`Download ${attachment.name}`}
      >
        <Download className="size-4.5" />
      </Button>
    </div>
  );
}

function ReactionsRow({ reactions }: { reactions: string[] }) {
  return (
    <div className="flex items-center gap-0.5 rounded-full border bg-white px-1.5 py-0.5 shadow-xs">
      {reactions.map((reaction) => (
        <button
          key={reaction}
          type="button"
          className="rounded-full px-0.5 text-sm transition-transform hover:scale-115"
          aria-label={`React with ${reaction}`}
        >
          {reaction}
        </button>
      ))}
      <button
        type="button"
        className="flex size-6 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
        aria-label="Add reaction"
      >
        <Smile className="size-3.5" />
      </button>
      <button
        type="button"
        className="flex size-6 items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
        aria-label="More options"
      >
        <MoreHorizontal className="size-3.5" />
      </button>
    </div>
  );
}

export function ChatThread({ conversation, thread, onSend }: ChatThreadProps) {
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [conversation.id, thread.length]);

  const submit = () => {
    const text = draft.trim();
    if (!text) return;
    onSend(text);
    setDraft("");
  };

  return (
    <div className="hidden min-w-0 flex-1 flex-col md:flex">
      {/* Conversation header */}
      <div className="flex items-center gap-3 border-b p-4">
        <span className="relative shrink-0">
          <Avatar className="size-10">
            <AvatarFallback className={cn("text-xs font-bold", conversation.tint)}>
              {conversation.initials}
            </AvatarFallback>
          </Avatar>
          {conversation.online && (
            <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-emerald-500 ring-2 ring-white" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{conversation.name}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              className={cn(
                "size-1.5 rounded-full",
                conversation.online ? "bg-emerald-500" : "bg-slate-300",
              )}
            />
            {conversation.online ? "Active now" : "Offline"}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="rounded-lg border-primary/50 text-primary hover:bg-primary/5 hover:text-primary"
          asChild
        >
          <Link href={`/contractors/${conversation.contractorId}`}>
            View Contractor Profile
          </Link>
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="size-8 rounded-lg text-muted-foreground"
          aria-label="Conversation options"
        >
          <MoreHorizontal className="size-4" />
        </Button>
      </div>

      {/* Thread */}
      <div ref={scrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto p-5">
        {/* Date divider */}
        <div className="flex items-center gap-3 text-[11px] font-medium text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          Today
          <span className="h-px flex-1 bg-border" />
        </div>

        {thread.map((message) =>
          message.from === "me" ? (
            <div key={message.id} className="flex justify-end">
              <div className="flex max-w-[75%] flex-col items-end gap-1.5">
                <div className="rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm leading-relaxed text-white">
                  <p>{message.text}</p>
                  <p className="mt-1 flex items-center justify-end gap-1 text-[10px] text-white/75">
                    {message.time}
                    <CheckCheck className="size-3.5" />
                  </p>
                </div>
                {message.attachment && <AttachmentCard attachment={message.attachment} />}
                {message.reactions && <ReactionsRow reactions={message.reactions} />}
              </div>
            </div>
          ) : (
            <div key={message.id} className="flex items-start gap-2.5">
              <Avatar className="mt-0.5 size-8 shrink-0">
                <AvatarFallback className={cn("text-[10px] font-bold", conversation.tint)}>
                  {conversation.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex max-w-[75%] flex-col items-start gap-1.5">
                <div className="rounded-2xl rounded-tl-md bg-muted px-4 py-2.5 text-sm leading-relaxed">
                  {message.text}
                </div>
                {message.attachment && <AttachmentCard attachment={message.attachment} />}
                {message.reactions && <ReactionsRow reactions={message.reactions} />}
                <span className="text-[10px] text-muted-foreground">{message.time}</span>
              </div>
            </div>
          ),
        )}
      </div>

      {/* Composer */}
      <form
        className="flex items-center gap-2 border-t p-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="flex min-w-0 flex-1 items-center gap-1 rounded-xl border bg-white px-1.5 transition-[color,box-shadow] focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 shrink-0 text-muted-foreground"
            aria-label="Attach a file"
          >
            <Paperclip className="size-4.5" />
          </Button>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Type a message..."
            className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            aria-label="Type a message"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8 shrink-0 text-muted-foreground"
            aria-label="Insert emoji"
          >
            <Smile className="size-4.5" />
          </Button>
        </div>
        <Button
          type="submit"
          size="icon"
          className="size-10.5 shrink-0 rounded-xl"
          disabled={!draft.trim()}
          aria-label="Send message"
        >
          <Send className="size-4.5" />
        </Button>
      </form>
    </div>
  );
}
