import { getFeedByUrl } from "../lib/db/queries/feeds.js";
import {
  createFeedFollow,
  getFeedFollowsForUser,
  deleteFeedFollow,
} from "../lib/db/queries/feed_follows.js";
import { User } from "./commands.js";

export async function handlerFollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length !== 1) throw new Error(`usage: ${cmdName} <url>`);

  const feed = await getFeedByUrl(args[0]);
  if (!feed) throw new Error("Feed not found");

  const follow = await createFeedFollow(user.id, feed.id);
  console.log(`User ${follow.userName} is now following ${follow.feedName}`);
}

export async function handlerFollowing(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  const follows = await getFeedFollowsForUser(user.id);
  if (follows.length === 0) {
    console.log("Not following any feeds.");
    return;
  }
  for (const f of follows) {
    console.log(`* ${f.feedName}`);
  }
}

export async function handlerUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length !== 1) {
    throw new Error(`usage: ${cmdName} <url>`);
  }

  const url = args[0];
  await deleteFeedFollow(user.id, url);

  console.log(`Successfully unfollowed feed: ${url}`);
}
