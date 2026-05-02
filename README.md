# cutecalc 🌸
> cute aesthetic calculator · built by bethatgirlllll

---

## 📁 Folder Structure

```
cute-calculator/
│
├── index.html        ← the whole layout (copy-paste ready)
├── style.css         ← all the cute styles (copy-paste ready)
├── script.js         ← all the logic (copy-paste ready)
├── README.md         ← you're reading this!
│
└── assets/
    ├── cute-image.png     ← 🖼️  PUT YOUR PHOTO HERE
    ├── click.mp3          ← 🔊  PUT YOUR CLICK SOUND HERE
    └── equal.mp3          ← 🔊  PUT YOUR SUCCESS SOUND HERE
```

---

## 🖼️ How to add YOUR photo

1. Take any image you like (JPG or PNG)
2. Rename it to exactly: `cute-image.png`
3. Put it inside the `assets/` folder
4. Refresh your browser — done! 🌸

Your photo shows up in the left panel of the calculator.

---

## 🔊 How to add sounds

1. Find any soft click sound (MP3 format)
2. Rename it to: `click.mp3`
3. Find a chime or success sound (MP3 format)
4. Rename it to: `equal.mp3`
5. Put both inside the `assets/` folder

> 💡 If no audio files found, the app uses a built-in soft chime automatically — so it always works!

Free sounds you can use:
- https://mixkit.co/free-sound-effects/click/
- https://freesound.org

---

## 🖥️ How to run in VS Code

### Step 1 — Open the folder
1. Open **VS Code**
2. Go to **File → Open Folder**
3. Select your `cute-calculator` folder

### Step 2 — Install Live Server (one time only)
1. Click the **Extensions** icon in VS Code (left sidebar, looks like 4 squares)
2. Search: **Live Server**
3. Install the one by **Ritwick Dey**

### Step 3 — Run
1. Right-click `index.html` in the file explorer
2. Click **"Open with Live Server"**
3. Chrome opens at `http://127.0.0.1:5500` 🎉

---

## 🌐 How to deploy on GitHub Pages

### Step 1 — Create GitHub account
Go to https://github.com and sign up (free!)

### Step 2 — New repository
1. Click **+** → **New repository**
2. Name: `cute-calculator`
3. Set to **Public**
4. Click **Create repository**

### Step 3 — Upload files
On your new repo page:
1. Click **"uploading an existing file"**
2. Drag your entire `cute-calculator` folder contents
3. Make sure `index.html`, `style.css`, `script.js`, and `assets/` are all uploaded
4. Click **Commit changes**

### Step 4 — Enable GitHub Pages
1. Go to **Settings** tab in your repo
2. Click **Pages** in the left sidebar
3. Under Branch: select `main` → `/(root)`
4. Click **Save**
5. Wait 1–2 minutes
6. Your link: `https://YOUR-USERNAME.github.io/cute-calculator` ✨

### Step 5 — Share!
Post that link in your Instagram bio 💕

---

## 🎨 Features

- ✅ Full calculator (+ − × ÷ % ± decimal)
- ✅ Backspace button
- ✅ Keyboard support
- ✅ 6 cute topic modes (basic, finance, shopping, study, bills, savings)
- ✅ Finance mode with income/expense tracker
- ✅ Sticky notes panel (editable)
- ✅ Your photo in the UI
- ✅ Soft audio (click + equals chime)
- ✅ Floating hearts & sparkles animation
- ✅ Pastel theme changes per topic
- ✅ Tips + keyboard shortcuts panel
- ✅ Cute quote panel
- ✅ Error handling (divide by zero = "no 😭")

---

## 🎥 Instagram Reel Tips

1. Open the app in Chrome (full screen)
2. Press **F11** or **Cmd+Shift+F** for full screen
3. Screen record
4. Show yourself switching between the 6 topic modes
5. Type some calculations in the notes panel
6. Press = and show the cute animation

Caption idea:
*"I was using a normal boring calculator... so I built my own 🌸 day 2 of building cute ai apps"*

---

## 🎨 Customise Colours

Open `style.css` and find `:root { }` at the top.
Change the hex codes to your favourite colours!

```css
:root {
  --pink:      #f2b8cb;   ← main pink
  --pink-deep: #d4708e;   ← dark pink (buttons, text)
  --bg:        #fdf6f0;   ← page background
}
```

---

*made with hearts and sparkles 💕 — bethatgirlllll*
