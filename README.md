# Student Management System — PA0301–PA0309

## Run locally
Install Node.js 20 or newer. Open this folder in VS Code, then run `npm install` and `npm start`. Visit http://localhost:3000/students. Stop with Ctrl+C. No database required; records reset on restart.

## Proof of evidence
| PA | File / activity | Screenshot |
|---|---|---|
| PA0301 | controllers/studentController.js | Controller functions |
| PA0302 | middleware/actionFilter.js | Custom wrapper |
| PA0303 | app.js, models, views | Folder structure, MVC setup and working list |
| PA0304 | routes/routingTable.js | Routing table and running table mode |
| PA0305 | controller metadata and routes/studentRoutes.js | Metadata and route registration in default mode |
| PA0306 | routes/studentRoutes.js | actionFilter(action) applied |
| PA0307 | Browser | Add, view, edit and delete a test student; show results |
| PA0308 | Browser | /students, /students/add, /students/details/1, /students/edit/1 with address bar visible |
| PA0309 | middleware/actionFilter.js and terminal | BEFORE ACTION and AFTER ACTION messages |

## PA0304: test routing table mode
Stop the server. In PowerShell run `$env:ROUTING_MODE='table'; npm start`. In Command Prompt run `set ROUTING_MODE=table&& npm start`. In macOS/Linux run `ROUTING_MODE=table npm start`. Open the student list and capture evidence.

## PA0305: test metadata mode
Stop the server. In PowerShell run `Remove-Item Env:ROUTING_MODE -ErrorAction SilentlyContinue; npm start`. In Command Prompt run `set ROUTING_MODE=&& npm start`. In macOS/Linux run `unset ROUTING_MODE; npm start`. Capture evidence. Both routing modes support all actions.

## Testing
Keep the original student (ID 1) for URL tests. Add a second student, view and edit it, then delete it. Capture terminal logs. Label screenshots with PA number and a short description.

Express does not provide native MVC attribute routing or action filters. This project uses custom function metadata and an action wrapper as educational equivalents; confirm assessor acceptance. The wrapper logs after the action function returns, not necessarily after the HTTP response finishes. Local classroom demo only; no authentication or production security.
