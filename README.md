# Node & p5.js app with a secret API key

_Created for Gray Area's [Creative Code Intensive](https://grayarea.org/creative-code-intensive). Last updated for fall 2025._

Building on our [simple node.js example](https://github.com/kjhollen/cci-node-express), this project fetches data from an API ([Visual Crossing's Weather API](https://www.visualcrossing.com/)) using an API key.
The data is fetched on the server side using node.js, so that we can keep the API key in an environment file that is not committed to the repository.

[Node.js](https://nodejs.org/en/about/) is a popular runtime that lets you run server-side JavaScript.
This project uses the [Express](https://expressjs.com/) framework.

## Why does an API key need to be private?

In previous classes, we loaded public data using `fetch()` in JavaScript, but only used data that didn't require an API key.
Some APIs require you to use a key to gain access to their data, to prevent spamming and abuse or to charge you money for use of their service.
If you commit an API key to a public repository on GitHub, it's no longer private and can be used by anyone who finds your code.
This could mean that:

* someone uses your allowance of API calls, limiting your own use
* your account gets blocked for spam if someone abuses the API
* someone can access your personal data (if this is what the API grants access to)
* you incidentally grant others read/write access to private user data on your site (yikes!)

### How do I prevent my API key from being committed to GitHub?

You can create a `.gitignore` file for your project, which tells git/GitHub not to care about changes to any files listed there. The format for a `.gitignore` file is to list one file (or, regular expression) per line. 

If you clone this project, it already has a `.gitignore` file set up for you.
If you scroll through the file, you'll see this part:

```
# dotenv environment variable files
.env
.env.development.local
.env.test.local
.env.production.local
.env.local
```

## Project Structure

You'll get best use out of this project if you're familiar with basic JavaScript.
If you've written JavaScript for client-side web pages this is a little different because it uses server-side JS, but the syntax is the same!

Working on your local machine, you will need to create a file called `.env` to put in the top level of the directory.
In that file, you'll define:

```
VISUAL_CROSSING_API_KEY=XXXX
````

Replacing XXXX with your own API key from Visual Crossing (you'll need to create an account on their site to get one).

When you deploy your project, your hosting service will likely have a way to add your API key to their environment without you needing to commit it on GitHub.

← `README.md`: That’s this file, where you can tell people what your cool website does and how you built it.

← `public/style.css`: The styling rules for the pages in your site.

← `public/client.js`: The JavaScript for the site's front-end. This contains our p5.js code, which uses the loadJSON() function to ask our server for weather data.

← `public/index.html`: This is the main index for the site.

← `server.js`: The **Node.js** server script for your new site. This site uses express to serve static files from the public folder. We also set up a GET request endpoint, `/weather` which provides a response after it fetches weather data from Visual Crossing.

← `package.json`: The NPM packages for your project's dependencies.

## Originally built on Glitch

[Glitch](https://glitch.com) was a friendly community where people shared and hosted creative websites. Glitch shut down in summer 2025.
Some of the text in this file is adapted from their node start project README.
