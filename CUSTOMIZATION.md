# Customization Guide - IEEE CS Student Chapter Website

This guide helps you customize the website for your institution.

## 🎯 Step-by-Step Customization

### 1. Basic Information

Open `index.html` and replace the following:

```html
<!-- Change institution name -->
<p class="hero-institution">Your Institution Name</p>

<!-- Update chapter email -->
<p><a href="mailto:ieee.cs.chapter@institution.edu">ieee.cs.chapter@institution.edu</a></p>

<!-- Update faculty advisor -->
<div class="advisor-name">Dr. [Name]</div>
<div class="advisor-designation">Department of [Relevant Department]</div>
<div class="advisor-email"><a href="mailto:advisor@example.com">advisor@example.com</a></div>
```

### 2. Committee Members

Update committee cards by replacing names and roles:

```html
<div class="committee-card">
    <div class="card-image" style="background-color: #f5f5f5;"></div>
    <div class="card-content">
        <h3>[Name]</h3>
        <p class="role">Chairperson</p>
        <div class="card-meta">
            <a href="#" class="social-link" title="LinkedIn">in</a>
        </div>
    </div>
</div>
```

**Links for LinkedIn:**
- Change `href="#"` to actual LinkedIn profile URL
- Example: `href="https://linkedin.com/in/username"`

### 3. Events Management

#### Add Upcoming Event

```html
<div class="event-card">
    <div class="event-header">
        <div class="event-date">
            <span class="date-day">15</span>
            <span class="date-month">Feb</span>
        </div>
        <div class="event-info">
            <h3>Event Title</h3>
            <p class="event-speaker">Speaker: Name/Organization</p>
        </div>
    </div>
    <p class="event-description">Event description here.</p>
    <div class="event-meta">
        <span class="meta-item">📍 Venue</span>
        <span class="meta-item">🕐 Time</span>
    </div>
</div>
```

#### Add Past Event

```html
<div class="event-card past">
    <div class="event-header">
        <div class="event-date completed">
            <span class="date-day">10</span>
            <span class="date-month">Jan</span>
        </div>
        <div class="event-info">
            <h3>Event Title</h3>
            <p class="event-speaker">Speaker: Name</p>
        </div>
    </div>
    <p class="event-description">Description</p>
    <div class="event-outcome">
        <strong>Learning Outcome:</strong> What participants learned.
    </div>
</div>
```

### 4. Gallery Photos

Replace placeholder gallery items with actual images:

```html
<!-- Old -->
<div class="gallery-item" style="background-color: #e8f0f7;">
    <div class="gallery-placeholder">
        <span>Workshop Photo</span>
    </div>
    <p class="gallery-caption">Workshop - January 2026</p>
</div>

<!-- New (with actual image) -->
<div class="gallery-item">
    <img src="path/to/image.jpg" alt="Workshop photo" class="gallery-image">
    <p class="gallery-caption">Workshop - January 2026</p>
</div>
```

Then update CSS in `styles.css`:

```css
.gallery-placeholder {
    display: none;
}

.gallery-image {
    width: 100%;
    height: 220px;
    object-fit: cover;
}
```

### 5. Contact Information

Update footer and contact section:

```html
<!-- Contact Email -->
<p><a href="mailto:ieee.cs.chapter@institution.edu">ieee.cs.chapter@institution.edu</a></p>

<!-- Address -->
<p>Department of Computer Science & Engineering<br>
[Institution Name]<br>
[City, State - PIN Code]</p>

<!-- Faculty Contact -->
<p><a href="mailto:advisor@example.com">advisor@example.com</a><br>
+91 XXXXX XXXXX</p>
```

### 6. Statistics

Update the stats section numbers:

```html
<div class="stat-card">
    <div class="stat-number">150+</div>
    <div class="stat-label">Active Members</div>
</div>
```

Change numbers to reflect your chapter's actual statistics.

### 7. Social Media Links

Update social media URLs in contact section:

```html
<a href="https://linkedin.com/company/your-chapter" class="social-icon" title="LinkedIn">
    <!-- SVG -->
</a>

<a href="https://instagram.com/your.chapter" class="social-icon" title="Instagram">
    <!-- SVG -->
</a>
```

## 🎨 Style Customization

### Change Primary Color

In `styles.css`, update the root variable:

```css
:root {
    --ieee-blue: #00629B;  /* Change this to your color */
}
```

### Adjust Spacing

Change section padding:

```css
:root {
    --section-padding: 5rem 0;  /* Increase for more space */
}
```

### Modify Typography

Update font sizes:

```css
h1 {
    font-size: 2.5rem;  /* Adjust as needed */
}

h2 {
    font-size: 2rem;
}
```

### Change Responsive Breakpoints

Modify media query widths in `styles.css`:

```css
@media (max-width: 768px) {
    /* Tablet styles */
}

@media (max-width: 480px) {
    /* Mobile styles */
}
```

## 🖼️ Adding Images

### Committee Member Photos

Replace placeholder colors with actual images:

```html
<div class="committee-card">
    <img src="path/to/photo.jpg" alt="Member name" class="card-image">
    <!-- Rest of card -->
</div>
```

Update CSS:

```css
.card-image {
    width: 100%;
    height: 150px;
    object-fit: cover;
}
```

### Event Photos

Add to gallery:

```html
<div class="gallery-item">
    <img src="path/to/event-photo.jpg" alt="Event description" class="gallery-image">
    <p class="gallery-caption">Event Name - Date</p>
</div>
```

## 🔗 Important URLs to Update

Create a checklist for all URLs:

- [ ] IEEE CS Official: `https://www.computer.org/`
- [ ] Student Membership: `https://www.computer.org/students/`
- [ ] Publications Link: `https://www.computer.org/publications/`
- [ ] Faculty LinkedIn: Update profile URLs
- [ ] Chapter Social Media: LinkedIn, Instagram
- [ ] Contact Email: Chapter official email
- [ ] Institution Website: Link in footer

## 🚀 Deployment Checklist

Before going live:

- [ ] Update all placeholder names and emails
- [ ] Add committee member information
- [ ] Add actual event details
- [ ] Replace placeholder images
- [ ] Update contact information
- [ ] Verify all social media links
- [ ] Test on mobile devices
- [ ] Check all internal links
- [ ] Test form submissions (if added)
- [ ] Verify email links work
- [ ] Check color contrast for accessibility
- [ ] Test keyboard navigation
- [ ] Validate HTML with W3C validator

## 📋 Common Issues & Solutions

### Links Not Working
- Ensure href starts with `https://`
- For internal links, use `#section-id`
- Check spelling of section IDs

### Images Not Showing
- Verify image path is correct
- Use relative paths: `path/to/image.jpg`
- Check file extension (.jpg, .png, etc.)
- Ensure image dimensions are appropriate

### Mobile Layout Issues
- Check viewport meta tag in HTML head
- Test with browser DevTools
- Verify responsive CSS is applied
- Clear browser cache (Ctrl+Shift+Delete)

### Smooth Scrolling Not Working
- Ensure script.js is loaded
- Check browser supports Lenis.js
- Verify JavaScript console for errors

## 📝 Content Guidelines

### Writing Professional Descriptions

**Event Description Template:**
```
[Event Title] is a comprehensive [session/workshop] covering [key topics]. 
Participants will learn about [learning outcomes] and [practical applications].
```

**About Section Template:**
```
[Chapter Name] is part of IEEE Computer Society, advancing [mission]. 
We organize [types of events] to bridge [academic-industry gap] and 
build a community of [type of professionals].
```

## ✅ Best Practices

1. **Keep It Professional**: Avoid casual language
2. **Be Specific**: Use exact event times, venues, topics
3. **Update Regularly**: Keep events and news current
4. **Use Consistent Formatting**: Follow the template structure
5. **Proofread**: Check for typos and grammar
6. **Test Links**: Verify all links work before publishing
7. **Mobile First**: Always test on mobile devices
8. **Accessibility**: Provide alt text for images

## 🆘 Need Help?

- Check the main README.md file
- Review HTML comments in index.html
- Validate HTML with [W3C Validator](https://validator.w3.org/)
- Test CSS with [CSS Validator](https://jigsaw.w3.org/css-validator/)
- Check browser console for JavaScript errors

---

**Last Updated**: February 2026
