
# Nazmul Islam Sifat – Portfolio (React + Vite)

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in /dist (upload to Netlify, Vercel, GitHub Pages)
```

## Structure
```
src/
├── main.jsx / App.jsx      # entry + layout + page switch
├── data/                   # all content (profile, skills, experience, projects)
├── pages/                  # Home, About, Experience, Projects, Contact
├── components/             # Header, Btn, Pager, FilterChips, ProjectModal, Effects
├── hooks/                  # useHashRoute, useTheme, useTyping, useFilter, useScrollProgress
├── context/ToastContext    # toast messages
└── styles/                 # 01-variables … 06-responsive (same design as the plain version)
public/                     # static files (put photo.jpg here)
```

## Common tasks
- Text / links / email: `src/data/profile.js`
- Add a project: add an object to `src/data/projects.js` (card, popup and filter chip appear automatically)
- Photo: put `photo.jpg` in `public/`, then in `profile.js` set `photo: `${import.meta.env.BASE_URL}photo.jpg``
- Colors: `src/styles/01-variables.css`
- New page: add id + label in `profile.js`, create `src/pages/<Name>.jsx`, register it in `PAGES` in `App.jsx`

# Sifat-bro-portfolio
>>>>>>> f4ab65fffabc8c682bcfe3016305e119f1666f8a
