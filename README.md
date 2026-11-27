
## About the Project

This project is part of the WabiSkills 9th Round Fullstack Web Development program.

In this project, I learned how to create a simple web server using Node.js and Express.js. I started by creating a project folder, initializing a Node.js project, and installing Express.js.

After setting up the project, I created an Express server that runs on port 3000. I also practiced handling GET and POST requests.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- git bash
## How I Created the Project

First, I created a new folder  and  file  using cli.in addition I have added my project folder to Git tracking  using git init.

Then, I initialized the Node.js project using npm init -y
Next, I installed Express.js using npm install express


After installing Express, I created a `server.js` file using touch server.js cli  where I wrote the code to build and run my web server.

To start the server, I used:
node server.js .in addition I installed Nodemon and configured it to automatically  run the "server.js"  using nodemon server.js
The server runs  under port number 3000

### GET /
Response body: `Welcome to WabiSkills 9th Round!`

### POST /register
The endpoint takes student data in the body (JSON):

{
  "fullName": "Ebrahim Muhye Seid",
  "email": "ebrahimmuhye 23@example.com",
  "course": "Fullstack Web app Development"
}

The data will be read from `req.body` and the response will be sent back.

## How This Works
- `express()` initializes an app object.
- `app.use(express.json())` allows `req.body` to be read.
- `app.get()` handles requests for something from the server.
- `app.post()` handles requests where something is being sent to the server.
- `app.listen(3000)` runs the server and prints to the console.

## Why POST Cannot Be Tested in the Browser
Typing in an URL will always result in GET requests and cannot include
a request body. So testing POST end points is done using another tool
like Thunder Client or Postman.

## Testing
Testing "/" routes using chrome Browser and "/register" using Thunder Client in Visual Studio Code.
Images are saved in `screenshots` folder:
- `GET.png`
- `post.png`  
- `nodemon.png`