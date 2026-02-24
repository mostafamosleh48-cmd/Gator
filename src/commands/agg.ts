// src/commands/agg.ts
import { fetchFeed } from "../rss.js";
import {
  getNextFeedToFetch,
  markFeedFetched,
} from "../lib/db/queries/feeds.js";
import { createPost } from "../lib/db/queries/posts.js";

function parseDuration(durationStr: string): number {
  const regex = /^(\d+)(ms|s|m|h)$/;
  const match = durationStr.match(regex);
  if (!match) throw new Error(`Invalid duration: ${durationStr}`);

  const value = parseInt(match[1]);
  const unit = match[2];

  switch (unit) {
    case "ms":
      return value;
    case "s":
      return value * 1000;
    case "m":
      return value * 60000;
    case "h":
      return value * 3600000;
    default:
      throw new Error("Invalid unit");
  }
}

async function scrapeFeeds() {
  const feed = await getNextFeedToFetch();
  if (!feed) return;

  await markFeedFetched(feed.id);
  const rssData = await fetchFeed(feed.url);

  for (const item of rssData.channel.item) {
    await createPost({
      title: item.title,
      url: item.link,
      description: item.description,
      publishedAt: new Date(item.pubDate), 
      feedId: feed.id,
    });
  }
  console.log(`* Saved ${rssData.channel.item.length} posts from ${feed.name}`);
}

export async function handlerAgg(cmdName: string, ...args: string[]) {
  if (args.length !== 1)
    throw new Error(`usage: ${cmdName} <time_between_reqs>`);

  const timeBetweenRequests = parseDuration(args[0]);
  console.log(`Collecting feeds every ${args[0]}`);

  scrapeFeeds().catch((err) => console.error(err));

  const interval = setInterval(() => {
    scrapeFeeds().catch((err) => console.error(err));
  }, timeBetweenRequests);

  await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
      console.log("\nShutting down feed aggregator...");
      clearInterval(interval);
      resolve();
    });
  });
}


