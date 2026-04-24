import createEmail from "./create.js";

async function handle() {
  const names = ["yurin", "bleach", "jonh", "jonny", "ycaro", "zendaya"];
  const domains = ["gmail.com", "hotmail.com", "outlook.com", "yahoo.com"];

  const name = names[Math.floor(Math.random() * names.length)];
  const number = Math.floor(Math.random() * 1000);
  const domain = domains[Math.floor(Math.random() * domains.length)];

  const email = `${name}${number}@${domain}`;

  return email.toLowerCase();
}

export default handle;