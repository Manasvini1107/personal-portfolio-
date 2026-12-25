# personal-portfolio-
Manasvini — Full-stack Personal Portfolio
A responsive portfolio website for Manasvini, B.Tech 3rd Year, AIML. Built with HTML, CSS, JavaScript, Node.js, Express and MongoDB.
Included features
Responsive Home, About, Skills, Projects and Contact sections.
Express backend with project-list and contact-message APIs.
MongoDB models for projects and contact messages.
Contact form validation and basic rate limiting.
Fallback sample project cards if the database has no project records yet.
Ready for a single-service deployment on Render or another Node.js host.
Project structure
manasvini-thiranex-portfolio/
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
Important before submitting
Replace sample project descriptions with projects you have actually completed.
Add your real professional email or GitHub/LinkedIn links if you want them shown.
Test the contact form after connecting MongoDB.
Do not claim a deployment or database integration is complete until you have tested the live website.
Database setup (MongoDB Atlas)
Create a free MongoDB Atlas account: https://www.mongodb.com/atlas
Create a free cluster and a database user.
In Network Access, allow access from your deployment host. For a temporary learning test you may use 0.0.0.0/0, but use a strong database password and do not share the URI.
Select Connect → Drivers and copy the Node.js connection string.
Replace the username, password and cluster placeholder in the connection string.
Keep the URI private. Never put it in public/app.js, GitHub, screenshots or your portfolio.
Run locally (if you later get access to a computer)
Requires Node.js 18 or newer.
npm install
cp .env.example .env
# Edit .env and add your MONGODB_URI
npm run dev
Open http://localhost:3000
Deploy (single Node.js service)
This project serves the frontend and API from the same Express server, so it can be deployed as one Node.js web service.
Push this folder to a GitHub repository.
Create a Web Service at https://render.com/ and connect the repository.
Build command: npm install
Start command: npm start
In the host's Environment settings, add:
MONGODB_URI = your private MongoDB Atlas connection string
NODE_ENV = production
Deploy. Open the live URL and check that the homepage loads.
Visit /api/health on the live URL. It should report status: "ok" and database: "connected".
Submit the live URL and source-code repository link only after testing them.
API endpoints
GET /api/health — server and database status.
GET /api/projects — list projects from MongoDB.
POST /api/projects — add a project. JSON body: { "title": "...", "description": "...", "tech": ["HTML", "CSS"], "link": "https://example.com", "featured": true }.
POST /api/contact — save a contact message. JSON body: { "name": "...", "email": "...", "message": "..." }.
There is intentionally no public endpoint to read contact messages or delete projects. Add authentication before creating any admin dashboard or exposing project-management actions publicly.
Phone-only workflow
You can keep this ZIP on your phone and use a browser-based coding/deployment service, but initial setup of GitHub, Atlas and the hosting service may be awkward on a small screen. The ZIP itself is the source project; it is not a deployed website. You still need to configure the database connection and deploy it to obtain a live URL.
live link 
https://manasvini1107.github.io/personal-portfolio-/