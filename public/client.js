let dateFormatOptions = { weekday: 'long', month: 'long', day: 'numeric' };
let jsonData;

async function setup() {
  createCanvas(600, 600);
  jsonData = await loadJSON("/weather");
  print(jsonData);
}

function draw() {
  background(220);
  
  let x = 100;
  let y = 100;
  
  let numDays = jsonData.location.values.length;
  
  for (let i = 0; i < jsonData.location.values.length; i++) {
    let entry = jsonData.location.values[i];
    let date = new Date(entry.datetime);

    let dateLabel = date.toLocaleString('en-US', dateFormatOptions);
    textStyle(NORMAL);
    text(dateLabel, x, y);
    
    textStyle(BOLD);
    text(round(entry.maxt), x + 150, y);
    y += 30;
  }
}