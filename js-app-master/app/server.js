let express = require('express');
let path = require('path');
let fs = require('fs');
let MongoClient = require('mongodb').MongoClient;
let bodyParser = require('body-parser');
let app = express();

app.use(bodyParser.urlencoded({
  extended: true
}));
app.use(bodyParser.json());

app.get('/', function (req, res) {
    res.sendFile(path.join(__dirname, "index.html"));
  });

app.get('/profile-picture', function (req, res) {
  let img = fs.readFileSync(path.join(__dirname, "images/profile-1.jpg"));
  res.writeHead(200, {'Content-Type': 'image/jpg' });
  res.end(img, 'binary');
});

let mongoUrlLocal =
  "mongodb://admin:password@localhost:27018/?authSource=admin";
let databaseName = "user-account";
let collectionName = "users";

app.get('/get-profile', async function (req, res) {
  let response = {};
  let client = await MongoClient.connect(mongoUrlLocal);
  let db = client.db(databaseName);
  let myquery = { userid: 1 };
  response = await db.collection(collectionName).findOne(myquery);
  await client.close();

  // Send response
  res.send(response ? response : {});
});

app.post('/update-profile', async function (req, res) {
  let userObj = req.body;
  userObj['userid'] = 1;
  let client = await MongoClient.connect(mongoUrlLocal);
  let db = client.db(databaseName);
  let myquery = { userid: 1 };
  let newvalues = { $set: userObj };
  await db.collection(collectionName).updateOne(myquery, newvalues, {upsert: true});
  await client.close();

  // Send response
  res.send(userObj);
});

app.listen(3000, function () {
  console.log("app listening on port 3000!");
});
