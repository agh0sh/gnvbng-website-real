/**
 * Contact form endpoint — Vercel serverless function (Node.js runtime).
 *
 * Forwards submissions from the /contact form to EmailOctopus:
 *   1. Adds the submitter as a contact to the "submissions" list
 *      (EMAILOCTOPUS_SUBMISSIONS_LIST_ID) with custom fields Name + Message.
 *   2. Best-effort emails the association's inbox by creating and sending a
 *      plain-text campaign to the "inbox" list (EMAILOCTOPUS_INBOX_LIST_ID).
 *      Create that list in EmailOctopus and add RECIPIENT_EMAIL to it once.
 *
 * Required env vars (set in the Vercel project / Keys tab):
 *   EMAILOCTOPUS_API_KEY             — your EmailOctopus API key
 *   EMAILOCTOPUS_SUBMISSIONS_LIST_ID — list id that records submissions
 *   EMAILOCTOPUS_INBOX_LIST_ID       — list id that contains the inbox email
 *
 * Config constants (edit as needed):
 *   RECIPIENT_EMAIL — the association's inbox that receives the message
 *   FROM_NAME       — sender name shown on the notification email
 */

const RECIPIENT_EMAIL = "helloaarong@gmail.com"; // ← association inbox (config constant)
const FROM_NAME = "GNVBNG Website";
const API_BASE = "https://api.emailoctopus.com/v1";

interface Submission {
  name?: string;
  email?: string;
  message?: string;
}

function json(res: unknown, status = 200) {
  return new Response(JSON.stringify(res), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function addContactToSubmissions(apiKey: string, listId: string, data: Submission) {
  const body = {
    email_address: data.email,
    status: "subscribed",
    fields: {
      Name: data.name ?? "",
      Message: data.message ?? "",
    },
  };
  const res = await fetch(`${API_BASE}/lists/${listId}/contacts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`EmailOctopus add-contact failed (${res.status}): ${text}`);
  }
}

async function notifyInbox(apiKey: string, inboxListId: string, data: Submission) {
  // Create a plain-text campaign…
  const createBody = {
    name: `Contact form: ${data.name ?? "New message"}`,
    subject: `New message from ${data.name ?? "your website"}`,
    from_name: FROM_NAME,
    from_email: RECIPIENT_EMAIL,
    plain_content: [
      `Name: ${data.name ?? "(not provided)"}`,
      `Email: ${data.email ?? "(not provided)"}`,
      "",
      "Message:",
      data.message ?? "(no message)",
    ].join("\n"),
  };
  const createRes = await fetch(`${API_BASE}/campaigns`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(createBody),
  });
  if (!createRes.ok) {
    const text = await createRes.text();
    throw new Error(`EmailOctopus create-campaign failed (${createRes.status}): ${text}`);
  }
  const campaign = (await createRes.json()) as { id: string };

  // …then send it to the inbox list (the list contains RECIPIENT_EMAIL).
  const sendRes = await fetch(`${API_BASE}/campaigns/${campaign.id}/send`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ recipients: { list_ids: [inboxListId] } }),
  });
  if (!sendRes.ok) {
    const text = await sendRes.text();
    throw new Error(`EmailOctopus send-campaign failed (${sendRes.status}): ${text}`);
  }
}

export default async function handler(req: Request): Promise<Response> {
  if (req.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, 405);
  }

  const apiKey = process.env.EMAILOCTOPUS_API_KEY;
  const submissionsListId = process.env.EMAILOCTOPUS_SUBMISSIONS_LIST_ID;
  const inboxListId = process.env.EMAILOCTOPUS_INBOX_LIST_ID;

  if (!apiKey) {
    return json(
      { ok: false, error: "EMAILOCTOPUS_API_KEY is not configured." },
      500,
    );
  }

  let data: Submission;
  try {
    data = (await req.json()) as Submission;
  } catch {
    return json({ ok: false, error: "Invalid JSON body." }, 400);
  }

  const email = (data.email ?? "").trim();
  const name = (data.name ?? "").trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "A valid email address is required." }, 400);
  }

  const results: { recorded: boolean; notified: boolean } = {
    recorded: false,
    notified: false,
  };

  try {
    if (submissionsListId) {
      await addContactToSubmissions(apiKey, submissionsListId, { name, email, message: data.message });
      results.recorded = true;
    }
    if (inboxListId) {
      try {
        await notifyInbox(apiKey, inboxListId, { name, email, message: data.message });
        results.notified = true;
      } catch (err) {
        console.error("[contact] inbox notification failed:", err);
      }
    }
  } catch (err) {
    console.error("[contact] EmailOctopus error:", err);
    return json({ ok: false, error: "Could not record the submission." }, 502);
  }

  return json({ ok: true, ...results });
}
