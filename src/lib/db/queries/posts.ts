import { db } from "../index.js";
import { posts, feedFollows, feeds } from "../schema.js";
import { desc, eq } from "drizzle-orm";

export async function createPost(post: {
  title: string;
  url: string;
  description: string;
  publishedAt: Date;
  feedId: string;
}) {
  await db.insert(posts).values(post).onConflictDoNothing();
}

export async function getPostsForUser(userId: string, limit = 2) {
  return await db
    .select({
      title: posts.title,
      url: posts.url,
      description: posts.description,
      publishedAt: posts.publishedAt,
      feedName: feeds.name,
    })
    .from(posts)
    .innerJoin(feeds, eq(posts.feedId, feeds.id))
    .innerJoin(feedFollows, eq(feeds.id, feedFollows.feedId))
    .where(eq(feedFollows.userId, userId))
    .orderBy(desc(posts.publishedAt))
    .limit(limit);
}
