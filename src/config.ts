import fs from "fs";
import os from "os";
import path from "path";

type Config = {
  dbUrl: string;
  currentUserName: string;
};

export function setUser(userName: string) {
  const config = readConfig();
  config.currentUserName = userName;
  writeConfig(config);
}

function validateConfig(rawConfig: any): Config {
  if (!rawConfig.db_url) throw new Error("db_url is required");
  if (!rawConfig.current_user_name) throw new Error("current_user_name is required");
  return {
    dbUrl: rawConfig.db_url,
    currentUserName: rawConfig.current_user_name,
  };
}

export function readConfig(): Config {
  const filePath = path.join(os.homedir(), ".gatorconfig.json");
  const data = fs.readFileSync(filePath, "utf-8");
  return validateConfig(JSON.parse(data));
}

function writeConfig(config: Config) {
  const filePath = path.join(os.homedir(), ".gatorconfig.json");
  const rawConfig = {
    db_url: config.dbUrl,
    current_user_name: config.currentUserName,
  };
  fs.writeFileSync(filePath, JSON.stringify(rawConfig, null, 2));
}