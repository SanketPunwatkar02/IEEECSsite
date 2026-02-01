# Quick Start Guide - IEEE CS Student Chapter Website

Get your website up and running in 5 minutes!

## ⚡ Quick Setup (5 Minutes)

### 1. **Customize Your Chapter Name**

Open `index.html` and find these lines:

```html
<h1 class="hero-title">IEEE Computer Society Student Chapter</h1>
<p class="hero-institution">Your Institution Name</p>
```

Replace with your actual information:
```html
<h1 class="hero-title">IEEE Computer Society Student Chapter</h1>
<p class="hero-institution">ABC University</p>
```

### 2. **Update Contact Email**

Find and replace:
```html
<a href="mailto:ieee.cs.chapter@institution.edu">ieee.cs.chapter@institution.edu</a>
```

With your email:
```html
<a href="mailto:ieeecs@abcuniversity.edu">ieeecs@abcuniversity.edu</a>
```

### 3. **Add Faculty Advisor**

Find the Faculty Advisor section and update:
```html
<div class="advisor-name">Dr. John Smith</div>
<div class="advisor-designation">Department of Computer Science</div>
<div class="advisor-email"><a href="mailto:advisor@abcuniversity.edu">advisor@abcuniversity.edu</a></div>
```

### 4. **Add Committee Members**

Find committee cards and update names/roles. Find this:
```html
<h3>[Name]</h3>
<p class="role">Chairperson</p>
```

Replace with:
```html
<h3>Sanket Punwatkar</h3>
<p class="role">Chairperson</p>
```

### 5. **Test Locally**

- Double-click `index.html`
- Open in web browser
- Check if it looks good
- Test on mobile (right-click → Inspect → Toggle device toolbar)

## 🎨 Minimal Customization

### Change Color (Optional)

In `styles.css`, find:
```css
--ieee-blue: #00629B;
```

Change to your institution color:
```css
--ieee-blue: #1f4788;  /* Your color hex code */
```

## 🚀 Deploy in 2 Steps

### Option A: GitHub Pages (Recommended)

1. **Upload to GitHub**
   - Create GitHub repository named `IEEECSsite`
   - Upload all files
   - Go to Settings → Pages → Select "main" branch → Save

2. **Access**
   - Website: `https://yourusername.github.io/IEEECSsite`

### Option B: Netlify (Easiest)

1. **Drag & Drop**
   - Go to https://netlify.com
   - Drag the `IEEECSsite` folder into Netlify
   - Done!

2. **Access**
   - Website: `https://[random-name].netlify.app`

## 📝 What to Change Immediately

| Item | Location | Status |
|------|----------|--------|
| Institution Name | Line 42 in `index.html` | 🔴 Must Change |
| Chapter Email | Line 348 in `index.html` | 🔴 Must Change |
| Faculty Advisor | Lines 211-216 in `index.html` | 🔴 Must Change |
| Committee Names | Lines 237-320 in `index.html` | 🔴 Must Change |
| Events | Lines 361-437 in `index.html` | 🟡 Recommended |
| Contact Address | Line 356-358 in `index.html` | 🟡 Recommended |
| Colors | Line 3 in `styles.css` | 🟢 Optional |

## 🎯 File Overview

| File | Purpose | Edit? |
|------|---------|-------|
| `index.html` | Main website content | ✏️ Yes |
| `styles.css` | Design & layout | ✏️ Optional |
| `script.js` | Interactive features | ❌ Leave as is |
| `README.md` | Documentation | ❌ Reference only |
| `CUSTOMIZATION.md` | Detailed guide | ❌ Reference only |
| `DEPLOYMENT.md` | Deploy guide | ❌ Reference only |

## ✅ Verification Checklist

After changes:

- [ ] Open in browser - Does it display?
- [ ] Check mobile view - Is it responsive?
- [ ] Click navigation - Do links work?
- [ ] Check contact section - Is email correct?
- [ ] Scroll page - Does smooth scroll work?
- [ ] Check colors - Does branding look good?

## 🆘 Troubleshooting

### Website Won't Open
- Ensure you're opening `index.html`
- Try different browser
- Check file is in correct folder

### Text Not Showing
- Check HTML is valid
- Verify you saved the file
- Refresh browser (Ctrl+F5)

### Mobile View Broken
- Use browser DevTools (F12)
- Toggle device toolbar
- Check CSS media queries

### Links Don't Work
- Verify href starts with `#` for internal links
- Check section IDs match
- Use `https://` for external links

## 📱 Browser Compatibility

Works on:
- ✅ Chrome/Edge (all versions)
- ✅ Firefox (all versions)
- ✅ Safari (iOS & Mac)
- ✅ Mobile browsers
- ✅ Internet Explorer 11 (limited)

## 🎓 Next Steps

After initial setup:

1. **Add Events** - Update upcoming events section
2. **Add Gallery** - Replace placeholder images
3. **Get Feedback** - Show to faculty advisor
4. **Deploy** - Choose hosting platform
5. **Share** - Send link to chapter members

## 📚 Detailed Guides

Need more help?

- **Customization**: See `CUSTOMIZATION.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Full Documentation**: See `README.md`

## 🎉 You're Ready!

Your IEEE CS Student Chapter website is ready to use!

### Share This With Your Chapter:

```
Our new IEEE CS Student Chapter website is live!
Check it out: [your-website-url]

Follow us to stay updated on:
- 📢 Latest technical events
- 👥 Meet our leadership team
- 📚 Resources and workshops
- 🔗 Connect with our community
```

## 💡 Pro Tips

1. **Update Events Monthly** - Keep content fresh
2. **Add Real Photos** - Replace placeholder images
3. **Collect Feedback** - Improve based on user feedback
4. **Share on Social Media** - Link on LinkedIn/Instagram
5. **Monitor Analytics** - Understand your audience

## 📞 Support

- **Docs**: Check README.md
- **Issues**: Look at CUSTOMIZATION.md
- **Deploy**: Follow DEPLOYMENT.md

---

**Ready?** Open `index.html` and start customizing now!

**Questions?** Review the documentation files.

**Have fun building your chapter's online presence!** 🎓
