# PhD Academic Portfolio Website

A modern, modular, and responsive academic website for PhD students in Computer Science. This website showcases research, publications, and academic achievements in a professional and accessible manner.

## 📁 Project Structure

```
academic-website/
├── index.html              # Home page
├── about.html              # About page
├── publications.html       # Publications page
├── projects.html          # Projects page
├── talks.html             # Talks & academic service page
├── education.html         # Education & training page
├── contact.html           # Contact information page
├── css/
│   └── style.css          # Main stylesheet
├── js/
│   └── main.js            # JavaScript functions
├── files/
│   └── Jhon_Lopez_CV.pdf  # CV (generated via scripts/generate-cv.js)
└── README.md              # This file
```

## ✨ Features

- **Modular Design**: Each section is a separate HTML file for easy maintenance
- **Responsive Layout**: Works perfectly on mobile, tablet, and desktop
- **Modern UI**: Clean, professional design with smooth animations
- **SEO Optimized**: Proper meta tags and semantic HTML structure
- **Fast Loading**: Minimal dependencies, only Font Awesome for icons
- **Accessible**: Follows web accessibility best practices
- **Easy Customization**: Well-organized CSS with custom properties

## 🚀 Quick Start

### 1. Download the Files

Create the following folder structure and save each file:

```bash
mkdir academic-website
cd academic-website
mkdir css js files
```

### 2. Customize Your Information

#### Update Personal Details

Replace the following in **ALL HTML files**:
- `Your Name` → Your actual name
- `Your Full Name` → Your complete name
- `your.email@uis.edu.co` → Your email
- `yourusername` → Your GitHub/social media username
- `YOUR_ID` → Your Google Scholar ID
- University and department information
- Research interests and descriptions

#### Replace Profile Photo

In `index.html`, line 41:
```html
<img src="https://via.placeholder.com/180" alt="Profile Photo" class="hero-image">
```
Change to:
```html
<img src="images/profile.jpg" alt="Your Name Profile Photo" class="hero-image">
```

Create an `images` folder and add your professional photo.

#### Add Your CV

Place your CV PDF in the `files` folder:
```bash
files/cv.pdf
```

### 3. Customize Colors (Optional)

Edit `css/style.css` lines 4-14 to change the color scheme:

```css
:root {
    --primary-color: #2563eb;      /* Main brand color */
    --secondary-color: #1e40af;    /* Darker shade */
    --text-dark: #1f2937;          /* Main text */
    --text-light: #6b7280;         /* Secondary text */
    --bg-light: #f9fafb;           /* Light background */
    --accent-color: #10b981;       /* Accent/highlight */
}
```

### 4. Update Content

#### Publications (publications.html)
Replace the sample publications with your actual papers:
- Update authors, titles, venues, and years
- Add proper PDF, arXiv, code, and project page links
- Keep the `first-author` class for your first-author papers

#### Projects (projects.html)
- Update project descriptions with your actual research
- Modify key contributions and achievements
- Update project tags to match your work
- For a project with its own dedicated page, add it under `projects/<slug>/` and link it from its card here (see `projects/sga/` for an example)

#### Talks & Service (talks.html)
- Add your invited talks, seminars, and academic service
- Update upcoming events, locations, and submission status
- Conference *papers* belong in Publications, not here

#### Education (education.html)
- Update degree information, dates, and GPAs
- Add relevant coursework
- Update teaching experience
- Add awards and honors

#### Contact (contact.html)
- Update all contact information
- Add your office address
- Update research group information
- Set office hours

## 🌐 Deployment

### Option 1: GitHub Pages (Recommended)

1. **Create a GitHub repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Academic website"
   ```

2. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   git branch -M main
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/ (root)`
   - Save

4. **Access your site**: `https://yourusername.github.io`

### Option 2: Custom Domain with GitHub Pages

1. After setting up GitHub Pages, add a custom domain:
   - Settings → Pages → Custom domain
   - Enter your domain (e.g., `www.yourname.com`)
   - Create a `CNAME` file in your repository with your domain

2. Update DNS settings with your domain provider:
   ```
   A Record: 185.199.108.153
   A Record: 185.199.109.153
   A Record: 185.199.110.153
   A Record: 185.199.111.153
   ```

### Option 3: Netlify

1. **Deploy to Netlify**:
   - Create account at netlify.com
   - Drag and drop your folder
   - Or connect your GitHub repository

2. **Custom domain**: Add in Netlify settings

### Option 4: Traditional Web Hosting

Upload all files via FTP to your web hosting provider:
- Maintain the folder structure
- Ensure all paths are correct
- Upload to public_html or www directory

## 📝 Maintenance

### Adding New Publications

1. Open `publications.html`
2. Copy an existing publication block
3. Update with new information
4. Add `first-author` class if applicable

### Adding New Projects

1. Open `projects.html`
2. Copy a project card
3. Update content and tags
4. Add links to project pages

### Updating News

1. Open `index.html`
2. Add new items to the news section
3. Keep the most recent 4-5 items

## 🎨 Customization Tips

### Changing Fonts

Add Google Fonts to the `<head>` section:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Update in CSS:
```css
body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}
```

### Adding Analytics

Add Google Analytics before `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Adding a Blog Section

Create `blog.html` and add to navigation:
```html
<li><a href="blog.html">Blog</a></li>
```

## 🔧 Troubleshooting

### Links Not Working
- Check that all file paths are correct
- Ensure files are in the right folders
- Verify file names match exactly (case-sensitive)

### Images Not Displaying
- Confirm image files exist in the correct location
- Check file extensions (.jpg, .png, etc.)
- Verify image paths in HTML

### Styling Issues
- Clear browser cache (Ctrl+Shift+R)
- Check that style.css is loading
- Verify CSS file path is correct

### Mobile Menu Not Working
- Ensure main.js is loading correctly
- Check browser console for JavaScript errors
- Verify Font Awesome is loading

## 📱 Browser Compatibility

Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🆘 Support

For issues or questions:
1. Check this README thoroughly
2. Verify all file paths and names
3. Check browser console for errors
4. Ensure all files are uploaded correctly

## 📄 License

This template is free to use for academic purposes. Feel free to modify and customize it for your needs.

## ✅ Pre-Launch Checklist

Before going live, verify:
- [ ] All personal information updated
- [ ] Profile photo added
- [ ] CV PDF uploaded
- [ ] All publications updated with correct information
- [ ] Research projects reflect your actual work
- [ ] Contact information is correct
- [ ] All external links work
- [ ] Tested on mobile devices
- [ ] Tested on different browsers
- [ ] SEO meta tags updated
- [ ] Google Analytics added (optional)
- [ ] Spell-checked all content

## 🎯 Tips for Success

1. **Keep it updated**: Regularly add new publications and achievements
2. **Professional photo**: Use a high-quality, professional headshot
3. **Clear writing**: Make your research accessible to broader audiences
4. **Active links**: Ensure all paper links, code repos work
5. **Mobile-friendly**: Most visitors will view on mobile
6. **Fast loading**: Optimize images for web
7. **Proofread**: Have someone review for typos and clarity

---

**Last Updated**: November 2024

For questions or suggestions, please open an issue on the GitHub repository.