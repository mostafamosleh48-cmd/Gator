import fs from "fs";
import os from "os";
import path from "path";
const CONFIG_FILE_NAME = ".gatorconfig.json";
function getConfigFilePath() {
    return path.join(os.homedir(), CONFIG_FILE_NAME);
}
function writeConfig(cfg) {
    const filePath = getConfigFilePath();
    const data = JSON.stringify({
        db_url: cfg.dbUrl,
        current_user_name: cfg.currentUserName,
    }, null, 2);
    fs.writeFileSync(filePath, data, "utf-8");
}
export function readConfig() {
    const filePath = getConfigFilePath();
    const rawData = fs.readFileSync(filePath, "utf-8");
    const json = JSON.parse(rawData);
    return {
        dbUrl: json.db_url,
        currentUserName: json.current_user_name,
    };
}
export function setUser(userName) {
    const cfg = readConfig();
    cfg.currentUserName = userName;
    writeConfig(cfg);
}
