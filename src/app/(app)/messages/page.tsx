import { getConversations } from "@/lib/data";
import { MessagesView } from "./messages-view";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  const conversations = await getConversations();
  return <MessagesView initialConversations={conversations} />;
}
