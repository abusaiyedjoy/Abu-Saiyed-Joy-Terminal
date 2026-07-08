#!/usr/bin/env node

import chalk from "chalk";
import gradient from "gradient-string";
import figlet from "figlet";
import boxen from "boxen";
import Table from "cli-table3";

const profile = {
  name: "Abu Saiyed Joy",
  role: "Full Stack Web Developer",
  location: "Bangladesh 🇧🇩",
  status: "Open to Internship & Junior Full Stack Roles",

  about:
    "Passionate Full Stack Developer focused on building fast, scalable, and user-friendly web applications using modern JavaScript technologies.",

  tech: [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Docker",
    "AWS",
    "Tailwind CSS",
    "REST API",
    "Git & GitHub",
  ],

  socials: {
    portfolio: "https://abusaiyedjoy.vercel.app",
    github: "https://github.com/abusaiyedjoy",
    linkedin: "https://linkedin.com/in/abusaiyedjoy",
  },

  email: "abusaiyedjoy1@email.com",

  quote:
    "Building beautiful products with clean code, performance, and purpose.",
};

// Banner
console.log(
  gradient.instagram.multiline(
    figlet.textSync("ABU SAIYED JOY", {
      horizontalLayout: "default",
    })
  )
);

// Header Card
console.log(
  boxen(
    `${chalk.bold.white(profile.name)}

${chalk.cyan(profile.role)}

📍 ${profile.location}
💼 ${profile.status}

${chalk.gray(profile.about)}`,
    {
      padding: 1,
      borderStyle: "round",
      borderColor: "cyan",
      margin: 1,
    }
  )
);

// Skills
const skillTable = new Table({
  head: [
    chalk.cyan("Technology"),
    chalk.green("Level"),
  ],
});

[
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Tailwind CSS",

].forEach((item) => {
  skillTable.push([item, "★★★★★"]);
});

console.log(chalk.bold.yellow("\n🚀 Tech Stack\n"));
console.log(skillTable.toString());


// Links
console.log(chalk.bold.blue("\n🌐 Connect With Me\n"));

console.log(`🌍 Portfolio : ${chalk.underline.blue(profile.socials.portfolio)}`);
console.log(`🐙 GitHub    : ${chalk.underline.green(profile.socials.github)}`);
console.log(`💼 LinkedIn  : ${chalk.underline.cyan(profile.socials.linkedin)}`);
console.log(`📧 Email     : ${chalk.yellow(profile.email)}`);

// Footer
console.log(
  boxen(chalk.greenBright(`"${profile.quote}"`), {
    padding: 1,
    borderStyle: "double",
    borderColor: "green",
    margin: 1,
  })
);

console.log(
  gradient.pastel.multiline(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     Thanks for visiting my terminal portfolio ❤️
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`)
);