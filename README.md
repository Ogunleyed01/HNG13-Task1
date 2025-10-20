# HNG13 David Ogunleye Profile Card

A responsive and interactive profile card showcasing personal information, built for HNG13 Stage 0 task.

## 🌟 Features

- **Multi-page Application**: Home, About, and Contact pages with seamless navigation
- **Responsive Design**: Mobile-first approach with smooth transitions between screen sizes
- **Interactive Elements**: Animated profile image with hover effects
- **Real-time Clock**: Displays current time in milliseconds
- **Social Media Links**: GitHub, LinkedIn, Twitter, and Facebook integration
- **Contact Form**: Fully functional contact form with validation and accessibility features
- **Hamburger Menu**: Mobile-responsive navigation with smooth animations
- **Modern UI**: Glass-morphism design with backdrop blur effects
- **Smooth Animations**: CSS transitions and hover effects throughout

## 📱 Responsive Breakpoints

- **Mobile**: ≤767px - Vertical layout with centered content
- **Tablet**: 768px-1023px - Horizontal layout with image on left, content on right
- **Desktop**: 1024px+ - Enhanced horizontal layout with larger spacing

## 🎨 Design Features

### Mobile Layout
- Centered vertical stacking of all elements
- Optimized image sizing (15rem-20rem)
- Clean, readable typography
- Card-style list items with background highlights

### Desktop Layout
- Image positioned on the left side
- Content flows naturally on the right
- Glass-morphism background with blur effect
- Enhanced hover animations

### Animations
- Profile image scaling animation (continuous)
- Smooth transitions between responsive states
- Hover effects on social media links
- Image zoom on hover

## 🛠️ Technologies Used

- **HTML5**: Semantic markup with accessibility attributes
- **CSS3**: Modern styling with Flexbox, Grid, and animations
- **JavaScript**: Real-time clock functionality
- **Boxicons**: Icon library for social media links
- **Google Fonts**: Montserrat, Prompt, and Roboto font families

## 📁 Project Structure

```
Stage 1/
├── index.html         # Home page (main entry point)
├── about.html         # About page with detailed bio and goals
├── contact.html       # Contact page with functional form
├── card.css           # Responsive CSS styles for all pages
├── card.js            # JavaScript functionality for home page
├── contact.js         # Contact form validation and functionality
├── README.md          # Project documentation
└── src/
    └── images/
        ├── 20250920_131246.png
        └── file_00000000694c61f99b6fdec92ff37157.png
```

## 🚀 Getting Started

1. **Clone or download** the project files
2. **Open** `index.html` in a web browser
3. **Navigate** between pages using the navigation menu
4. **Resize** the browser window to see responsive behavior
5. **Test** the contact form functionality
6. **Interact** with the profile image and social links

## 📋 Pages Overview

### Home Page (`index.html`)
- **Profile Image**: Animated avatar with hover effects
- **Personal Information**: Name and real-time clock
- **Bio Section**: Professional background and skills
- **Social Links**: GitHub, LinkedIn, Twitter, Facebook
- **Hobbies**: List of personal interests
- **Dislikes**: Personal preferences
- **Navigation**: Links to About and Contact pages

### About Page (`about.html`)
- **Detailed Bio**: Extended professional background
- **Goals**: Objectives for the HNG program
- **Confidence Areas**: Areas of strength and growth
- **Future Notes**: Motivational messages
- **Extra Thoughts**: Additional insights
- **Navigation**: Links to Home and Contact pages

### Contact Page (`contact.html`)
- **Contact Form**: Fully functional form with validation
- **Form Fields**: Name, Email, Subject, Message
- **Real-time Validation**: Live validation with accessibility features
- **Success Feedback**: User-friendly success messages
- **Anti-spam**: Honeypot field for bot protection
- **Mailto Integration**: Fallback email functionality
- **Navigation**: Links to Home and About pages

## 🎯 CSS Features

### Responsive Design
- Mobile-first CSS approach
- Flexible breakpoints for different screen sizes
- Smooth transitions between layouts

### Visual Effects
- Glass-morphism design with backdrop blur
- Subtle shadows and rounded corners
- Gradient backgrounds and transparency effects
- Custom animations and keyframes

### Typography
- Multiple Google Fonts integration
- Responsive text sizing
- Proper line-height and spacing
- Consistent color scheme

## ⚡ JavaScript Functionality

### Home Page (`card.js`)
- **Real-time Clock**: Updates current time in milliseconds
- **Hamburger Menu**: Mobile navigation toggle functionality
- **DOM Manipulation**: Dynamic content updates
- **Event Handling**: Interactive elements

### Contact Page (`contact.js`)
- **Form Validation**: Real-time validation with accessibility features
- **Email Validation**: Regex-based email format checking
- **Live Feedback**: Immediate error/success message display
- **Focus Management**: Automatic focus on invalid fields
- **Mailto Integration**: Fallback email client integration
- **Anti-spam Protection**: Honeypot field validation

## 🎨 Color Scheme

- **Background**: Light cream (`rgb(245, 241, 236)`)
- **Card Background**: Semi-transparent white with blur
- **Accent Colors**: Blueviolet for underlines
- **Text**: Dark colors for readability

## 📱 Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support (with webkit prefixes)
- **Edge**: Full support

## 🔧 Customization

### Adding New Social Links
1. Add new anchor tag in the social links section
2. Include appropriate Boxicons class
3. Update hover effects if needed

### Modifying Responsive Breakpoints
1. Edit media queries in `card.css`
2. Adjust `min-width` values for different breakpoints
3. Test across different screen sizes

### Changing Colors
1. Update CSS custom properties
2. Modify background colors in body and article
3. Adjust accent colors for highlights

## 📝 Testing

The application includes comprehensive data-testid attributes for automated testing:

### Home Page Testing IDs
- `test-profile-card`: Main container
- `test-user-avatar`: Profile image
- `test-user-name`: Name element
- `test-user-time`: Clock display
- `test-user-bio`: Bio text
- `test-user-social-links`: Social media section
- `test-user-hobbies`: Hobbies section
- `test-user-dislikes`: Dislikes section

### About Page Testing IDs
- `test-about-page`: Main about page container
- `test-about-bio`: Bio section
- `test-about-goals`: Goals section
- `test-about-confidence`: Confidence areas section
- `test-about-future-note`: Future note section
- `test-about-extra`: Extra thoughts section

### Contact Page Testing IDs
- `test-contact-name`: Name input field
- `test-contact-email`: Email input field
- `test-contact-subject`: Subject input field
- `test-contact-message`: Message textarea
- `test-contact-submit`: Submit button
- `test-contact-success`: Success message
- `test-contact-error-name`: Name error message
- `test-contact-error-email`: Email error message
- `test-contact-error-subject`: Subject error message
- `test-contact-error-message`: Message error message

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test across different devices
5. Submit a pull request

## 📄 License

This project is created for HNG13 Stage 1 task and follows the program's guidelines.

## 👨‍💻 Author

**David Ogunleye**
- Front-end Developer
- UI/UX Design enthusiast
- Full-stack development in progress

---

*Built with ❤️ for HNG13 Stage 1*
