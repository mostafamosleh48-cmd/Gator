import { createFeed, getAllFeeds } from "../lib/db/queries/feeds.js";
import { createFeedFollow } from "../lib/db/queries/feed_follows.js";
import { User } from "./commands.js";

export async function handlerAddFeed(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length !== 2) throw new Error(`usage: ${cmdName} <name> <url>`);

  const [name, url] = args;
  const feed = await createFeed(name, url, user.id);
  await createFeedFollow(user.id, feed.id);

  console.log("Feed created successfully!");
  console.log(JSON.stringify(feed, null, 2));
}

export async function handlerListFeeds(cmdName: string, ...args: string[]) {
  const feedsList = await getAllFeeds();
  for (const feed of feedsList) {
    console.log(`* Name:          ${feed.name}`);
    console.log(`* URL:           ${feed.url}`);
    console.log(`* User:          ${feed.userName}`);
  }
}
