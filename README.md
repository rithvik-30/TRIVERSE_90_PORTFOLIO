# Modern React Developer Portfolio

A premium, responsive developer portfolio website designed for computer science students and frontend developers. This project was built using **React**, **Vite**, **JavaScript**, and **Plain CSS** (no TypeScript, no Tailwind CSS). It features a dark/light mode toggle, a WebGL retro CRT terminal component (`FaultyTerminal`), interactive projects filtering, a live GitHub API integration, and a working contact form.

## 🚀 Tech Stack

- **Core**: React 18, Vite, JavaScript (ES6+), HTML5, Plain CSS
- **Icons**: Lucide React
- **Shaders/WebGL**: OGL (Tiny WebGL library for rendering the CRT terminal grid)

---

## ✨ Features

1. **Retro CRT WebGL Terminal**: Superimposed command typist in the Hero section reacting dynamically to mouse positions and clicks.
2. **Light / Dark Mode**: Theme toggle saved in browser `localStorage`. Dark mode uses rich slates, while Light mode offers crisp high-contrast cards.
3. **Dynamic Filtering**: Click category pills to instantly transition matching projects.
4. **Live GitHub Stats**: Automatically fetches public repositories and statistics (stars, language tags) from the public GitHub API. Contains error-resilient fallbacks.
5. **Interactive Details Modals**: Click "Details & Key Features" on any project card to open a modal layout.
6. **Form Validation & API Submissions**: Check input rules before posting messages to Web3Forms/Formspree APIs.
7. **Timeline Education Section**: Displays university credentials in a vertical graph.
8. **Responsive layouts**: Seamless display from widescreen desktops down to mobile screens.

---

## 🛠️ How to Customize

All content is managed from one central file. You do **not** need to touch React components to edit your personal details.

### 1. Central Profile Data
Open [src/data/portfolioData.js](src/data/portfolioData.js) and replace the placeholder text (like `[YOUR_NAME]`) with your own information:
- Name and Professional Headlines.
- Categorized Skills (Programming Languages, Web Development, Databases, Tools).
- Academic history, majors, and courses.
- Project details, technology lists, and links.
- Social profiles and email.

### 2. Add Your Resume
To activate the "Download Resume" button:
1. Save your resume as a PDF file.
2. Rename it to `resume.pdf`.
3. Paste it into the `public/` directory (overwriting the existing `public/resume.pdf` placeholder).

### 3. Configure the Contact Form
By default, the contact form operates in **demo mode**, mock-submitting and validating input. To receive actual emails:
1. **Choose a Provider**: Get an account/key from [Web3Forms](https://web3forms.com/) (free API keys sent via email) or [Formspree](https://formspree.io/).
2. **Configure Data**: Open `src/data/portfolioData.js`. Under `contactForm`:
   - Change `provider` to `'web3forms'` or `'formspree'`.
   - Change `endpoint` to your actual Web3Forms Access Key or Formspree Form ID.

---

## 💻 Running Locally

To run the application locally on your computer:

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Launch dev server**:
   ```bash
   npm run dev
   ```
3. Open your browser to the local URL (usually `http://localhost:5173`).

---

## 📦 Building and Deploying

To bundle the application for production hosting (such as GitHub Pages, Vercel, Netlify, or Cloudflare Pages):

1. **Compile the build**:
   ```bash
   npm run build
   ```
2. The output bundle will be generated inside the `dist/` directory.
3. You can upload this `dist/` folder directly to static hosting platforms like Vercel or Netlify, or link your GitHub repo for auto-builds.
