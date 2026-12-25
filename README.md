# DevCollab — Frontend

The web app (the part you see in the browser) for **DevCollab**, a simple team
workspace where a team can keep its projects, tasks and members in one place.

This folder is only the frontend. It has no database of its own — it asks the
[backend](https://github.com/abdul-rehman-sami/DevCollab-Project-backend) for
everything and shows the results on screen.

---

## Project overview

DevCollab is built around three simple ideas:

| Idea | What it means |
| --- | --- |
| **Workspace** | A project, e.g. "Company Website". It has a title, description, priority, status, due date and a list of members. |
| **Task** | A job inside a workspace, e.g. "Design the navbar". It can be given to one member and moves through *To Do → In Progress → Done*. |
| **Member** | A person with an account. Every member is either an **owner** or a **member**. |

There are two kinds of users, and the app changes depending on which one you are:

- **Owner** — can create, edit and delete workspaces, and can add, edit and
  remove members.
- **Member** — can see the workspaces they were added to, and can create tasks.
  When editing a task, a member can only change its **status**, nothing else.

There is no sign-up page. The first owner account is created from the backend
with a command, and after that the owner adds everyone else from the
**Members** page.

---

## Frontend features

**Login**
- Email and password sign in, with a show/hide password button.
- Checks the fields before sending, and shows the backend's error message if
  the login fails.
- Stays logged in between visits, because the backend keeps the login token in
  a cookie.

**Protected pages**
- Every page except Login is locked. When you open one, the app asks the
  backend who is logged in. If nobody is, it sends you back to Login.

**Home (dashboard)**
- Today's date and a welcome banner.
- Four counters: Workspaces, To Do, In Progress, Done.
- A **Due soon** list: the five unfinished tasks with the nearest deadline.
  Click one to jump straight to its workspace.

**Workspace page**
- All your workspaces shown as cards, with status, priority, due date and the
  first few member initials.
- View the full details, edit, or delete (delete asks you to confirm first).
- Owners get a **New Workspace** button; members don't see it.

**Tasks page**
- Opens when you click a workspace card. Shows that workspace's tasks.
- Create, view, edit and delete tasks.
- A search and filter bar: search the title and description, and filter by
  status, priority or the person a task is given to. It also shows how many
  tasks are on screen out of the total, and a **Clear filters** button.
- An info button that shows the workspace's details without leaving the page.

**Members page**
- All accounts shown as cards, with name, role, position and email.
- Owners can add, edit and remove members. Members can only look.

**Shared across the app**
- A sidebar (Home, Workspace, Chat, Members) that slides in and out on phones.
- A profile menu in the top corner with your name, email, join date and a
  **Log out** button.
- Works on phones, tablets and desktops.
- Friendly empty states ("No tasks yet") and loading messages everywhere.

**Chat** is a placeholder page. The menu link works, but the feature is not
built yet.

---

## Technologies used

| Tool | Version | What it does |
| --- | --- | --- |
| [React](https://react.dev) | 19 | Builds the user interface out of components. |
| [Vite](https://vite.dev) | 8 | Runs the dev server and builds the app for release. Very fast. |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Styling, written as small classes directly in the HTML. |
| [React Router](https://reactrouter.com) | 7 | Moves between pages without reloading the browser. |
| [lucide-react](https://lucide.dev) | 1 | The icon set. |
| [ESLint](https://eslint.org) | 10 | Points out mistakes in the code. |



### Theme

Two brand colours and one font are set in [src/index.css](src/index.css):

| Name | Colour | Use it as |
| --- | --- | --- |
| `darkblue` | `#274245` | `bg-darkblue`, `text-darkblue` |
| `sapling` | `#dfd6ae` | `bg-sapling`, `text-sapling` |

The font is **Poppins**, loaded from Google Fonts.

---

## Installation

**Before you start, you need:**
- [Node.js](https://nodejs.org) version 20 or newer (`node -v` to check)
- The backend running — see
  [Backend API configuration](#backend-api-configuration) below

**Steps:**

```bash
# 1. Get the code
git clone https://github.com/abdul-rehman-sami/DevCollab-Project-frontend.git

# 2. Go into the folder
cd DevCollab-Project-frontend

# 3. Install the packages
npm install
```


---

## How to run the frontend

```bash
npm run dev
```

Then open the address it prints, usually **http://localhost:5173**.

The page reloads by itself every time you save a file.

### All commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server at http://localhost:5173. Use this while building. |
| `npm run build` | Builds the finished app into the `dist/` folder, ready to put online. |
| `npm run preview` | Shows you the built `dist/` folder, to check it before going live. |
| `npm run lint` | Checks the code for mistakes. |

### Logging in the first time

The frontend has no sign-up page, so you need an account before you can get in.
In the **backend** folder, run this once:

```bash
npm run create-owner -- "Your Name" you@mail.com yourpassword
```

Then log in with that email and password. From the **Members** page you can add
everyone else.

---

## Frontend folder structure

```
DevCollab-Project-frontend/
├── public/                  Files copied as-is (favicon, icons)
├── index.html               The one HTML page the whole app lives in
├── vite.config.js           Vite settings — this is where the /api proxy is set
├── eslint.config.js         Code-checking rules
├── package.json             Packages and commands
└── src/
    ├── main.jsx             Starting point: puts <App /> on the page
    ├── App.jsx              Wraps the app in the router
    ├── index.css            Tailwind, the brand colours and the font
    │
    ├── routes/
    │   ├── Routes.jsx           The list of pages and their addresses
    │   └── Protectedroutes.jsx   Locks pages behind a login check
    │
    ├── layout/
    │   └── DashboardLayout.jsx   Sidebar + header, shared by all logged-in pages
    │
    ├── pages/                One file per page
    │   ├── Login.jsx             Sign in
    │   ├── Register.jsx          Sign up — built, but switched off
    │   ├── Home.jsx              Dashboard: counters and "Due soon"
    │   ├── Workspace.jsx         The list of workspaces
    │   ├── Members.jsx           The list of members
    │   ├── Chat.jsx              Placeholder, not built yet
    │   └── workspace/
    │       └── Tasks.jsx         The tasks of one workspace
    │
    ├── components/           Reusable pieces used by the pages
    │   ├── Slidebar.jsx          The menu on the left
    │   ├── ProfileMenu.jsx       Profile button and log out
    │   ├── AuthLayout.jsx        The card and picture on the Login page
    │   ├── SocialButtons.jsx     Google / GitHub buttons (not wired up)
    │   ├── Badges.jsx            The small status and priority labels
    │   ├── Workspacecard.jsx     One workspace as a card
    │   ├── WorkspaceForm.jsx     Pop-up form to create or edit a workspace
    │   ├── WorkspaceDetails.jsx  Pop-up showing a workspace's full details
    │   ├── Taskcard.jsx          One task as a card
    │   ├── TaskForm.jsx          Pop-up form to create or edit a task
    │   ├── TaskDetails.jsx       Pop-up showing a task's full details
    │   ├── TaskFilters.jsx       The search and filter bar
    │   ├── Membercard.jsx        One member as a card
    │   └── MemberForm.jsx        Pop-up form to add or edit a member
    │
    ├── utils/
    │   └── workspaceHelpers.js   Date formatting and the task-filter logic
    │
    └── assets/               Images used inside the code
```


### Page addresses

| Address | Page | Needs login? |
| --- | --- | --- |
| `/` | Login | No |
| `/home` | Dashboard | Yes |
| `/workspace` | Workspaces | Yes |
| `/workspace/:workspaceId/tasks` | Tasks of one workspace | Yes |
| `/members` | Members | Yes |
| `/chat` | Chat (placeholder) | Yes |

---





