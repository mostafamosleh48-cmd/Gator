import { setUser ,readConfig} from "../config.js";
import { deleteUsers, createUser, getUser ,getUsers } from "../lib/db/queries/users.js";


export async function handlerLogin(cmdName: string, ...args: string[]) {
  if (args.length !== 1) throw new Error(`usage: ${cmdName} <name>`);
  const user = await getUser(args[0]);
  if (!user) throw new Error(`User ${args[0]} not found`);
  setUser(user.name);
  console.log("User switched successfully!");
}

export async function handlerRegister(cmdName: string, ...args: string[]) {
  if (args.length !== 1) throw new Error(`usage: ${cmdName} <name>`);
  const user = await createUser(args[0]);
  if (!user) throw new Error(`User ${args[0]} not found`);
  setUser(user.name);
  console.log("User created successfully!");
}

export async function handlerReset(cmdName: string, ...args: string[]) {
  try {
    await deleteUsers();
    console.log("Database reset successfully!");
  } catch (err: any) {
    throw new Error(`Failed to reset database: ${err.message}`);
  }
}

export async function handlerUsers(cmdName: string, ...args: string[]) {
  const allUsers = await getUsers();
  const config = readConfig();

  for (const user of allUsers) {
    
    const isCurrent = user.name === config.currentUserName;
    const output = isCurrent 
      ? `* ${user.name} (current)` 
      : `* ${user.name}`;
    
    console.log(output);
  }
}