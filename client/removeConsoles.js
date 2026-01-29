import fs from "fs";
import path from "path";

const rootDir = process.cwd(); // project root (frontend)
const targetDir = rootDir; // scan entire frontend

// regex: removes console.log, console.error, console.warn
const consoleRegex = /^\s*console\.(log|error|warn)\(.*\);\s*$/gm;

function removeConsoles(dir) {
  fs.readdirSync(dir).forEach((file) => {
    const filePath = path.join(dir, file);

    if (fs.statSync(filePath).isDirectory()) {
      // Skip node_modules
      if (file !== "node_modules" && file !== "build") {
        removeConsoles(filePath);
      }
    } else if (file.endsWith(".js") || file.endsWith(".jsx")) {
      let content = fs.readFileSync(filePath, "utf-8");
      const newContent = content.replace(consoleRegex, "");
      if (content !== newContent) {
        fs.writeFileSync(filePath, newContent, "utf-8");
      }
    }
  });
}

removeConsoles(targetDir);
