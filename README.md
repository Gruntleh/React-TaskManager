# React-TaskManager
A dedicated personal web app for tracking tasks that you need to do. Uses React, Express, Mongoose, and MongoDB.
Use the app to add, modify and track tasks.

## SETUP / RUN INSTRUCTIONS ##
Download and extract the app. Open React-TaskManager folder in VS code. 
Set the .env files to your wanted database and port or use the example files with a local mongo DB
Open a terminal for client folder and a seperate terminal for task-api folder.

In both terminals run: 
npm install, 
npm run dev


If using example .env files open your browser to http://localhost:5173 to view the app.

## ROUTES ##
#### / : Home
#### /alltasks : View all tasks
#### /addtasks : Add a task
#### /modtasks : Modify a task by ID

## One difficulty ##

Making an app design that doesn't making modifying tasks redundant or clumsy ex. Should you be able to modify tasks on the view all tasks page?

<img width="600" height="600" alt="image" src="https://github.com/user-attachments/assets/fa170fa1-0339-4360-9ac8-0b07e3d57675" />

<img width="600" height="600" alt="image" src="https://github.com/user-attachments/assets/b3a55ea4-b600-41af-9be0-43a2ae3d689f" />
