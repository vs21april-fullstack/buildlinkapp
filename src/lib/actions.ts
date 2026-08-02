"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import type { ChatMessage } from "@/lib/types";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export type PublishProjectInput = {
  name: string;
  location: string;
  type: "Commercial" | "Residential" | "Industrial";
  budget: string;
  timeline: string;
  trades: string[];
  description: string;
  visibility?: "Public" | "Private";
  files?: { name: string; type: string; size: string }[];
};

export type PublishProjectResult =
  | { ok: true; id: string }
  | { ok: false; error: string };

export async function publishProject(
  input: PublishProjectInput,
): Promise<PublishProjectResult> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false, error: "You must be signed in to post a project." };
  }

  const base = slugify(input.name) || "project";
  // Suffix keeps ids unique without exposing a raw sequence.
  const id = `${base}-${Date.now().toString(36)}`;
  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const { error } = await supabase.from("projects").insert({
    id,
    owner_id: user.id,
    name: input.name,
    location: input.location,
    type: input.type,
    budget: input.budget,
    timeline: input.timeline,
    trades: input.trades,
    status: "Proposals",
    status_step: 1,
    proposals: 0,
    visibility: input.visibility ?? "Public",
    posted: today,
    updated: "Just now",
    description: input.description,
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&auto=format&fit=crop",
    files: input.files ?? [],
    activity: [
      { actor: "You", action: "posted this project", time: "Just now" },
    ],
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/projects");
  revalidatePath("/dashboard");
  return { ok: true, id };
}

export type SendMessageResult = { ok: boolean; error?: string };

export async function sendMessage(
  conversationId: string,
  text: string,
): Promise<SendMessageResult> {
  const trimmed = text.trim();
  if (!trimmed) return { ok: false, error: "Message is empty." };

  const supabase = await createClient();
  const { data: conversation, error: readError } = await supabase
    .from("conversations")
    .select("thread")
    .eq("id", conversationId)
    .maybeSingle();
  if (readError || !conversation) {
    return { ok: false, error: "Conversation not found." };
  }

  const thread = (conversation.thread ?? []) as ChatMessage[];
  const message: ChatMessage = {
    id: `t${thread.length + 1}-${Date.now().toString(36)}`,
    from: "me",
    text: trimmed,
    time: new Date().toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    }),
  };

  const { error } = await supabase
    .from("conversations")
    .update({
      thread: [...thread, message] as unknown as NonNullable<
        typeof conversation.thread
      >,
      last_message: trimmed,
      time: message.time,
    })
    .eq("id", conversationId);

  if (error) return { ok: false, error: error.message };

  revalidatePath("/messages");
  return { ok: true };
}

export type UploadFileResult =
  | { ok: true; url: string; path: string }
  | { ok: false; error: string };

export async function uploadProjectFile(
  projectId: string,
  formData: FormData,
): Promise<UploadFileResult> {
  const file = formData.get("file") as File | null;
  if (!file) return { ok: false, error: "No file provided." };
  if (file.size > 10 * 1024 * 1024) return { ok: false, error: "File exceeds 10 MB limit." };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not authenticated." };

  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${projectId}/${Date.now().toString(36)}.${ext}`;

  const { error } = await supabase.storage
    .from("project-files")
    .upload(path, file, { upsert: false });

  if (error) return { ok: false, error: error.message };

  const { data: { publicUrl } } = supabase.storage
    .from("project-files")
    .getPublicUrl(path);

  revalidatePath(`/projects/${projectId}`);
  return { ok: true, url: publicUrl, path };
}

export async function uploadAvatar(
  formData: FormData,
): Promise<UploadFileResult> {
  const file = formData.get("file") as File | null;
  if (!file) return { ok: false, error: "No file provided." };
  if (file.size > 5 * 1024 * 1024) return { ok: false, error: "File exceeds 5 MB limit." };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "Not authenticated." };

  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `${user.id}/avatar.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("avatars")
    .upload(path, file, { upsert: true });

  if (uploadError) return { ok: false, error: uploadError.message };

  const { data: { publicUrl } } = supabase.storage
    .from("avatars")
    .getPublicUrl(path);

  await supabase.from("profiles").upsert(
    { id: user.id, avatar_url: publicUrl },
    { onConflict: "id" },
  );

  revalidatePath("/settings");
  return { ok: true, url: publicUrl, path };
}
