import { getPostsForUser } from "../lib/db/queries/posts.js";
import { User } from "./commands.js";

export async function handlerBrowse(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  const limit = args.length > 0 ? parseInt(args[0]) : 2; // القيمة الافتراضية 2
  const postsList = await getPostsForUser(user.id, limit);

  if (postsList.length === 0) {
    console.log("No posts found. Try following some feeds first!");
    return;
  }

  for (const post of postsList) {
    console.log(`--- ${post.title} ---`);
    console.log(
      `Source: ${post.feedName} | Published: ${post.publishedAt.toLocaleString()}`,
    );
    console.log(`Link:   ${post.url}`);
    console.log(`${post.description?.slice(0, 100)}...`);
    console.log("");
  }
}
