# Martin Sisk — Personal Bio

A responsive React portfolio that presents my biography, experience, projects, technologies, and contact information. Project and technology records are stored in Firebase Realtime Database, and Firebase Authentication protects the admin management views.

**Live site:** [martinpersonalbio.netlify.app](https://martinpersonalbio.netlify.app)

**Project walkthrough:** [Watch the Loom demo](https://www.loom.com/share/581251e2c4c445dfae26e4bf3c26fbbd)

## Features

- Personal bio and experience sections
- Firebase-backed project portfolio
- Technology and tool showcase
- Individual project and technology detail pages
- Google sign-in with UID-based admin authorization
- Admin forms for adding, editing, and deleting projects and technologies
- Responsive Bootstrap and Reactstrap interface

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | React 18, React Router 5 |
| UI | Bootstrap 4, Reactstrap, Sass |
| Backend | Firebase 8 Authentication and Realtime Database |
| Data | Axios |
| Icons | Font Awesome |

## Screenshots

| Home | About Me |
| --- | --- |
| <img src="./public/Screenshot%20Main_page.jpg" alt="Bio home page" width="420"> | <img src="./public/Screenshot%20About_ME.jpg" alt="Bio about me page" width="420"> |

| Projects | Technologies |
| --- | --- |
| <img src="https://user-images.githubusercontent.com/58958998/120896681-3360d280-c5e8-11eb-850c-d4bed9b834cb.png" alt="Bio projects page" width="420"> | <img src="https://user-images.githubusercontent.com/58958998/120896686-36f45980-c5e8-11eb-99f3-b9a9061ea64b.png" alt="Bio technologies page" width="420"> |

## Getting Started

### Prerequisites

- Node.js 20 (version pinned in `.nvmrc`)
- npm
- A Firebase project with Realtime Database and Google Authentication enabled

### Installation

```bash
git clone https://github.com/fimoefive/react-personal-bio.git
cd react-personal-bio
nvm use
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```dotenv
REACT_APP_API_KEY=
REACT_APP_AUTH_DOMAIN=
REACT_APP_DATABASE_URL=
REACT_APP_PROJECT_ID=
REACT_APP_STORAGE_BUCKET=
REACT_APP_MESSAGING_SENDER_ID=
REACT_APP_APP_ID=
REACT_APP_MEASUREMENT_ID=
REACT_APP_ADMIN_MJ=
```

Set `REACT_APP_ADMIN_MJ` to the Firebase Authentication UID of the Google account that should receive admin access.

### Firebase Data

The sample database files are available in [`sample data/`](./sample%20data):

- `projectsData.json`
- `technologyData.json`

Import either file into the corresponding Firebase Realtime Database node (`projects` or `technologies`) through the Firebase console.

### Run Locally

```bash
npm start
```

The app runs at `http://localhost:3000`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Starts the local development server |
| `npm run build` | Creates an optimized production build |
| `npm run stop` | Stops a process using port 3000 |

The `postinstall` script automatically applies dependency patches with `patch-package`.

## Project Structure

```text
src/
├── App/                 # App shell and global styles
├── components/          # Navigation, bio, contact, and reusable cards
├── forms/               # Project and technology admin forms
├── helpers/             # Firebase configuration, routes, auth, and data access
├── styles/              # Shared Sass variables and styles
└── views/               # Page and detail views
sample data/             # Example Firebase records
```

## Routes

| Route | Access | Description |
| --- | --- | --- |
| `/` | Public | Home |
| `/bio` | Public | About me |
| `/experience` | Public | Experience |
| `/projects/:firebaseKey` | Public | Single project |
| `/technologies/:firebaseKey` | Public | Single technology |
| `/contact` | Public | Contact information |
| `/projects` | Admin | Project management |
| `/technologies` | Admin | Technology management |

## Deployment

The site is deployed on Netlify. Add the Firebase environment variables to the Netlify site settings before building.
