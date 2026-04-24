import chalk from "chalk";
import handle from "./handle.js";

async function createEmail() {
  console.log(chalk.green("email"));
  const email = await handle();
  console.log(email);
}

export default createEmail;