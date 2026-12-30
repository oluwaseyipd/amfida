import { readFile } from "node:fs/promises";

const { NOTION_TOKEN, TASKS_SOURCE_ID, LOG_SOURCE_ID, GITHUB_EVENT_PATH } = process.env;
if (!NOTION_TOKEN) throw new Error("NOTION_TOKEN secret is missing");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function notion(path, method, body) {
  await sleep(350); // stay under Notion's rate limit
  const res = await fetch(`https://api.notion.com/v1/${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${NOTION_TOKEN}`,
      "Notion-Version": "2025-09-03",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

const find = async (sourceId, filter) =>
  (await notion(`data_sources/${sourceId}/query`, "POST", { filter, page_size: 1 })).results[0];

const text = (content) => [{ text: { content: content.slice(0, 2000) } }];

const event = JSON.parse(await readFile(GITHUB_EVENT_PATH, "utf8"));
const branch = event.ref.replace("refs/heads/", "");
const isMain = branch === event.repository.default_branch;

for (const commit of event.commits ?? []) {
  const message = commit.message.split("\n")[0];
  const taskId = message.match(/^AMF-\d+/)?.[0];

  const logged = await find(LOG_SOURCE_ID, { property: "Link", url: { equals: commit.url } });
  if (!logged) {
    await notion("pages", "POST", {
      parent: { type: "data_source_id", data_source_id: LOG_SOURCE_ID },
      properties: {
        Message: { title: text(message) },
        "Task ID": { rich_text: text(taskId ?? "") },
        Author: { rich_text: text(commit.author.name) },
        Branch: { rich_text: text(branch) },
        Date: { date: { start: commit.timestamp } },
        Link: { url: commit.url },
      },
    });
  }

  // Only work on the default branch counts as done.
  // Add "[wip]" to a message to log it without closing the task.
  if (!taskId || !isMain) continue;
  const task = await find(TASKS_SOURCE_ID, { property: "Task ID", rich_text: { equals: taskId } });
  if (!task) {
    console.warn(`No task found for ${taskId}`);
    continue;
  }
  const done = !/\[wip\]/i.test(message);
  await notion(`pages/${task.id}`, "PATCH", {
    properties: {
      Status: { select: { name: done ? "Done" : "In progress" } },
      Commit: { url: commit.url },
      ...(done && { Completed: { date: { start: commit.timestamp } } }),
    },
  });
  console.log(`${taskId}: ${done ? "Done" : "In progress"}`);
}
