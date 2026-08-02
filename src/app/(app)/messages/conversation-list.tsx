"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, ListFilter, Plus } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Conversation } from "@/lib/types";
import { cn } from "@/lib/utils";

export const FILTER_TABS = ["Inbox", "Sent", "Archived"] as const;
export type FilterTab = (typeof FILTER_TABS)[number];

const EMPTY_TAB_COPY: Record<Exclude<FilterTab, "Inbox">, string> = {
  Sent: "No sent messages yet.",
  Archived: "No archived conversations.",
};

const PAGES = ["1", "2", "3", "…", "5"] as const;

type ConversationListProps = {
  conversations: Conversation[];
  totalCount: number;
  activeId: string;
  onSelect: (id: string) => void;
};

export function ConversationList({
  conversations,
  totalCount,
  activeId,
  onSelect,
}: ConversationListProps) {
  const [tab, setTab] = useState<FilterTab>("Inbox");
  const [view, setView] = useState("all");

  const visible =
    view === "unread"
      ? conversations.filter((c) => c.unread > 0)
      : conversations;

  return (
    <div
      className={cn(
        "flex w-full flex-col border-r md:w-80 md:shrink-0 lg:w-87.5",
        "max-md:data-[chat-open=true]:hidden",
      )}
      data-chat-open={false}
    >
      {/* New message */}
      <div className="p-3 pb-0">
        <Button className="w-full rounded-lg">
          <Plus className="size-4" />
          New Message
        </Button>
      </div>

      {/* Inbox / Sent / Archived tabs */}
      <div className="mt-1 flex gap-6 border-b px-4">
        {FILTER_TABS.map((label) => (
          <button
            key={label}
            type="button"
            onClick={() => setTab(label)}
            className={cn(
              "-mb-px border-b-2 pb-2.5 pt-2 text-sm transition-colors",
              tab === label
                ? "border-primary font-semibold text-primary"
                : "border-transparent font-medium text-muted-foreground hover:text-foreground",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* View filter */}
      <div className="flex items-center justify-between gap-2 border-b p-3">
        <Select value={view} onValueChange={setView}>
          <SelectTrigger size="sm" className="rounded-lg" aria-label="Filter conversations">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Conversations</SelectItem>
            <SelectItem value="unread">Unread</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="ghost"
          size="icon"
          className="size-8 text-muted-foreground"
          aria-label="More filters"
        >
          <ListFilter className="size-4" />
        </Button>
      </div>

      {/* Conversation items */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab !== "Inbox" ? (
          <p className="p-6 text-center text-sm text-muted-foreground">
            {EMPTY_TAB_COPY[tab]}
          </p>
        ) : visible.length === 0 ? (
          <p className="p-6 text-center text-sm text-muted-foreground">
            No conversations found.
          </p>
        ) : (
          visible.map((conversation) => {
            const selected = conversation.id === activeId;
            return (
              <button
                key={conversation.id}
                type="button"
                onClick={() => onSelect(conversation.id)}
                className={cn(
                  "flex w-full items-start gap-3 border-b border-l-3 p-3.5 text-left transition-colors",
                  selected
                    ? "border-l-primary bg-primary/5"
                    : "border-l-transparent hover:bg-muted/50",
                )}
              >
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
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span
                      className={cn(
                        "truncate text-sm",
                        conversation.unread > 0 ? "font-semibold" : "font-medium",
                      )}
                    >
                      {conversation.name}
                    </span>
                    <span
                      className={cn(
                        "shrink-0 text-xs",
                        conversation.unread > 0
                          ? "font-medium text-primary"
                          : "text-muted-foreground",
                      )}
                    >
                      {conversation.time}
                    </span>
                  </span>
                  <span className="mt-0.5 flex items-start justify-between gap-2">
                    <span className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {conversation.lastMessage}
                    </span>
                    {conversation.unread > 0 && (
                      <span className="mt-0.5 flex size-4.5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                        {conversation.unread}
                      </span>
                    )}
                  </span>
                </span>
              </button>
            );
          })
        )}
      </div>

      {/* Footer: count + pagination */}
      <div className="border-t p-3">
        <p className="text-xs text-muted-foreground">
          Showing 1 to {tab === "Inbox" ? visible.length : 0} of {totalCount}{" "}
          conversations
        </p>
        <div className="mt-2 flex items-center justify-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="size-7 rounded-md text-muted-foreground"
            disabled
            aria-label="Previous page"
          >
            <ChevronLeft className="size-3.5" />
          </Button>
          {PAGES.map((page) => (
            <Button
              key={page}
              variant={page === "1" ? "default" : "ghost"}
              size="icon"
              className={cn(
                "size-7 rounded-md text-xs",
                page !== "1" && "text-muted-foreground",
              )}
              disabled={page === "…"}
              aria-label={page === "…" ? undefined : `Page ${page}`}
            >
              {page}
            </Button>
          ))}
          <Button
            variant="ghost"
            size="icon"
            className="size-7 rounded-md text-muted-foreground"
            aria-label="Next page"
          >
            <ChevronRight className="size-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
