const express = require('express');
const querystring = require('node:querystring');
require('dotenv').config();

const app = express();
const port = Number(process.env.PORT || 3000);
const server = app.listen(port);

app.use(express.static('public'));

console.log(`Server is listening on port ${port}`);
console.log(`API key is ${process.env.VISUAL_CROSSING_API_KEY}`);

const weatherApiUrl = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/weatherdata/forecast?";

/* this defines a "route" at /weather that our clients can use
 * as a proxy for making this query to the external weather API provider.
 * this keeps our API key safe because we're able to put it in the
 * .env file and keep it out of GitHub. when you deploy, you'll need
 * to create a .env file on your hosting service (that will also remain
 * private thanks to our .gitignore file). instructions will vary by host.
 */
app.get('/weather', async (request, response) => {

  const queryOptions = {
    aggregateHours: 24,
    locationMode: "single",
    contentType: "json",
    unitGroup: "us",
    key: process.env.VISUAL_CROSSING_API_KEY,
    locations: "San Francisco, CA"
  };

  // querystring takes our arguments and adds &s, ?s, =s, and escape
  // characters as needed for encoding the queryOptions object in the URL.
  const queryUrl = weatherApiUrl + querystring.stringify(queryOptions);
  
  // send the data in the response to the client
  const fetch_response = await fetch(queryUrl);
  const json = await fetch_response.json();
  response.json(json);
});