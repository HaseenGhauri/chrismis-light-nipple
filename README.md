# 🎄 Christmas Lights Display

Hey there! 👋 Welcome to my Christmas Lights project!

## What is this?

So basically, I built this cool Christmas lights animation that runs in your browser. It's like those twinkly lights you see during the holidays, but on your screen! I thought it would be fun to make something festive and also practice my JavaScript skills.

## Demo

![alt text](demo.gif)

## What does it do?

- You get 7 colorful circles that light up one by one (like a wave effect!)
- The background changes colors based on which light is active - looks really cool
- There are celebration bubbles that pop up from the corners with holiday messages 🎉
- You can customize EVERYTHING - colors, speed, size, etc.
- Click on any light circle to change its color instantly

## Features

### Core Features (the assignment requirements)

✅ Start/Stop button to control the animation
✅ Speed slider to make it go faster or slower
✅ Seven circles in a row that light up in sequence

### Bonus Features (I got a bit carried away 😅)

✅ Color pickers for each light
 ✅ Adjustable brightness (normal and bright modes)
✅ Change the size of the circles
✅ Add multiple rows (up to 7!)
✅ Dynamic background colors
✅ Floating celebration bubbles with messages
✅ Click directly on circles to change colors

## How to Run

It's super simple! Just:

1. Download all three files:
   - `index.html`
   - `main.css`
   - `app.js`

2. Put them all in the same folder

3. Double-click the `christmas-lights.html` file

4. That's it! It should open in your browser 🎊

> **Note:** Make sure all three files are in the same directory or it won't work!

## How to Use

1. Click the **"Start Display"** button to begin the animation
2. Use the **Animation Speed** slider to control how fast the lights change
3. Scroll down to see all the customization options
4. Click on any light circle to change its color
5. Or use the color pickers in the settings
6. Play around with the intensity, size, and rows!

## Technologies Used

- HTML5
- CSS3 (with cool animations!)
- Vanilla JavaScript (no frameworks!)

I decided to use plain JavaScript instead of React because I wanted to practice DOM manipulation and also make it easier for anyone to run without needing to install stuff.

## What I Learned

This project taught me a lot! Here's what I figured out:

- **Timers in JavaScript** - Using `setInterval()` and `clearInterval()` properly (I had a few memory leaks at first oops)
- **CSS Animations** - Creating keyframe animations for the bubbles was tricky but fun
- **Dynamic Styling** - Changing CSS properties with JavaScript to create the background gradient effect
- **Event Listeners** - Handling clicks, sliders, and color inputs
- **DOM Manipulation** - Creating and removing elements dynamically (for the bubbles)
- **Color Conversion** - Converting hex colors to RGB (thanks Stack Overflow lol)

## Known Issues

Just being honest here - there are a few things that could be better:

- [ ] The bubbles can overlap sometimes (not sure how to fix that yet)
- [ ] On really small screens, the controls might look a bit cramped
- [ ] If you change the speed while it's running, there's a tiny delay
- [ ] Performance might get slower with like 7 rows running (my laptop fan goes brrr)

If anyone knows how to fix these, feel free to let me know! I'm still learning.

## Future Ideas

Things I want to add eventually:

- [ ] Save your color settings to localStorage
- [ ] Different animation patterns (not just left to right)
- [ ] Sound effects (jingle bells??)
- [ ] More festive messages
- [ ] Maybe make it work for other holidays too?
- [ ] Add a "random" button that picks random colors

## File Structure

christmas-lights/
├── christmas-lights.html    (Main HTML file)
├── christmas-lights.css     (All the styles and animations)
├── christmas-lights.js      (JavaScript functionality)
└── README.md               (You are here!)

## Browser Support

I tested this on:
✅ Chrome (works great!)
✅ Firefox (works!)
✅ Edge (works!)
 ❓ Safari (I don't have a Mac so idk)
❌ Internet Explorer (please don't use IE lol)

## Credits

- This was a project from the "Tier 1 - Beginner" challenges
- Inspired by those awesome Christmas light displays I see in my neighborhood every year
- Color picker idea came from playing with DevTools way too much
- Shoutout to MDN docs for saving me like 100 times

## Contributing

I'm pretty new to this whole open source thing, but if you want to improve something or fix my bugs, that would be awesome! Just:

1. Fork the repo
2. Make your changes
3. Submit a pull request

Please be nice in your feedback - I'm still learning! 😊

## License

MIT License - basically do whatever you want with it! If you make something cool, I'd love to see it though.

## Contact

If you have questions or just want to say hi:
 Open an issue on GitHub
Or tweet at me (okay I don't have Twitter but maybe someday)

---

Thanks for checking out my project! Hope you like it! 🎅🎄✨
