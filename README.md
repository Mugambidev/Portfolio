# Portfolio

Source for [Ian Mugambi's portfolio](https://portfolio-snackoverflows-projects.vercel.app/): plain HTML, CSS and JavaScript, with one Vercel function for the contact form.

- `index.html`, `style.css`, `script.js`: the page
- `assets/`: images, project demos and the hero map
- `api/send-email.js`: sends contact form messages through Gmail

To run it locally, copy `.env.example` to `.env`, fill in a Gmail app password, then:

```bash
npm install
npx vercel dev
```

The live site needs `GMAIL_APP_PASSWORD` set in the Vercel project settings.
