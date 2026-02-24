import {
  middlewareLoggedIn,
  registerCommand,
  runCommand,
  CommandsRegistry,
} from "./commands/commands.js";
import {
  handlerLogin,
  handlerRegister,
  handlerReset,
  handlerUsers,
} from "./commands/users.js";
import { handlerAddFeed, handlerListFeeds } from "./commands/feeds.js";
import {
  handlerFollow,
  handlerFollowing,
  handlerUnfollow,
} from "./commands/feed_follows.js";
import { handlerAgg } from "./commands/agg.js";
import { handlerBrowse } from "./commands/posts.js";

async function main() {
  const args = process.argv.slice(2);
  const commandsRegistry: CommandsRegistry = {};

  registerCommand(commandsRegistry, "login", handlerLogin);
  registerCommand(commandsRegistry, "register", handlerRegister);
  registerCommand(commandsRegistry, "reset", handlerReset);
  registerCommand(commandsRegistry, "users", handlerUsers);
  registerCommand(commandsRegistry, "feeds", handlerListFeeds);
  registerCommand(commandsRegistry, "agg", handlerAgg);

  registerCommand(
    commandsRegistry,
    "addfeed",
    middlewareLoggedIn(handlerAddFeed),
  );
  registerCommand(
    commandsRegistry,
    "follow",
    middlewareLoggedIn(handlerFollow),
  );
  registerCommand(
    commandsRegistry,
    "following",
    middlewareLoggedIn(handlerFollowing),
  );
  registerCommand(
    commandsRegistry,
    "unfollow",
    middlewareLoggedIn(handlerUnfollow),
  );
  registerCommand(
    commandsRegistry,
    "browse",
    middlewareLoggedIn(handlerBrowse),
  );

  try {
    if (args.length < 1) throw new Error("No command provided");
    await runCommand(commandsRegistry, args[0], ...args.slice(1));
    process.exit(0);
  } catch (err: any) {
    console.log(`Error running command ${args[0]}: ${err.message}`);
    process.exit(1);
  }
}

main();
