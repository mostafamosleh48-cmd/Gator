import { setUser } from "./config.js";
import { createUser, getUserByName } from "./db/queries/users.js";
async function handlerLogin(cmdName, ...args) {
    const username = args[0];
    if (!username) {
        console.error("Error: A username is required.");
        process.exit(1);
    }
    const user = await getUserByName(username);
    if (!user) {
        console.error(`Error: User "${username}" does not exist.`);
        process.exit(1);
    }
    setUser(username);
    console.log(`User switched to: ${username}`);
}
async function handlerRegister(cmdName, ...args) {
    const username = args[0];
    if (!username) {
        console.error("Error: A username is required to register.");
        process.exit(1);
    }
    try {
        const user = await createUser(username);
        setUser(user.name);
        console.log("User created successfully!");
        console.log(user);
    }
    catch (err) {
        console.error(`Error: Could not create user. Maybe it already exists?`);
        process.exit(1);
    }
}
async function runCommand(registry, cmdName, ...args) {
    const handler = registry[cmdName];
    if (!handler) {
        console.error(`Error: Unknown command "${cmdName}"`);
        process.exit(1);
    }
    await handler(cmdName, ...args);
}
async function main() {
    const registry = {};
    registry["login"] = handlerLogin;
    registry["register"] = handlerRegister;
    const args = process.argv.slice(2);
    if (args.length < 1) {
        console.error("Error: Command required.");
        process.exit(1);
    }
    await runCommand(registry, args[0], ...args.slice(1));
    process.exit(0);
}
main();
