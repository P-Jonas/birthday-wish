# A Birthday Surprise 💗

A little five-part birthday gift built with React, Vite, Tailwind CSS, and Motion for React. It runs as a static site.

## Make it yours

1. Open `src/config.js` and edit the text between the backticks around `personalLetter`. Keep the backticks in place so apostrophes and paragraphs work. Paste your letter immediately after the opening backtick and put the closing backtick right after your last character. Newlines, spaces, punctuation, and emojis render as written. If your letter contains a backslash, a backtick, or the sequence `${`, escape them as `\\`, `\``, or `\${` in the backtick string.

   ```js
   personalLetter: `Happy birthday, my love! 🎀

   Your next paragraph goes here. 💗`,
   ```

   Start each line at the left margin in `src/config.js` unless you want leading spaces in the displayed letter.
2. Set `girlfriendName` and `senderName`. You can also edit `birthdayDate`, `greetingMessage`, and `endingMessage` in the same file.
3. Pinkie Pie waves before the other ponies arrive in the garden. The last screen has a replayable group hug with flying kisses. To use your own still image in place of Pinkie Pie's wave, save a transparent PNG as `src/assets/pinkie-pie.png` and restart the dev server if it's running. The website picks it up on the next build.

## Preview on your computer or phone

Use Node.js 22.12 or newer and run these from the project folder. In Windows PowerShell, use `npm.cmd` in place of `npm` if script execution is disabled.

```sh
npm install
npm run dev
```

Open the Local URL Vite prints. To preview on a phone on the same Wi-Fi, run `npm run dev -- --host 0.0.0.0` and open the printed Network URL on the phone.

To verify and preview the production build:

```sh
npm run build
npm run preview
```

## Deploy one public link on Vercel

1. Finish personalizing `src/config.js`, then run `npm run build` again.
2. In the project folder, run `npx vercel login` and sign in to your Vercel Hobby account. Approve the prompt to install the CLI if it appears.
3. Run `npx vercel --prod`. When linking the folder for the first time, choose your personal scope, create a new project, and select the current folder (`./`). Keep the Vite settings. The project is configured to run `npm run build` and publish `dist`. [Vercel CLI deployment guide](https://vercel.com/docs/projects/deploy-from-cli)
4. Wait for the production deployment to finish. In your Vercel project’s **Domains** section, copy the assigned HTTPS production address (for example, `https://your-project.vercel.app`). Share that stable address.
5. Open the address in a private browser tab while signed out of Vercel. If you see a login prompt, confirm that you copied the production domain and check **Deployment Protection** in the project dashboard. **Standard Protection** leaves the production domain public. Once the surprise opens in the private tab, send her that one HTTPS link. [Vercel Deployment Protection](https://vercel.com/docs/deployment-protection)

To publish later edits, run `npx vercel --prod` again from the same folder. Anyone with the public URL can read the letter.
