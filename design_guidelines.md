# Admin Dashboard Design Guidelines

## Design Approach
**Design System Approach**: Using a clean, functional design system optimized for productivity and information management. This dashboard prioritizes utility, efficiency, and professional aesthetics over visual flair.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 220 100% 50% (professional blue)
- Background: 0 0% 98% (near white)
- Surface: 0 0% 100% (pure white)
- Text Primary: 220 15% 15% (dark gray)
- Text Secondary: 220 10% 45% (medium gray)
- Border: 220 15% 90% (light gray)

**Dark Mode:**
- Primary: 220 100% 60% (brighter blue for contrast)
- Background: 220 15% 8% (dark charcoal)
- Surface: 220 15% 12% (elevated dark)
- Text Primary: 220 10% 95% (light gray)
- Text Secondary: 220 10% 70% (medium light gray)
- Border: 220 15% 20% (dark border)

### Typography
- **Primary Font**: Inter (Google Fonts)
- **Headers**: 600 weight, sizes from text-lg to text-2xl
- **Body**: 400 weight, text-sm to text-base
- **Navigation**: 500 weight, text-sm

### Layout System
**Spacing Primitives**: Use Tailwind units of 2, 4, 6, and 8 consistently
- Padding: p-4, p-6, p-8
- Margins: m-2, m-4, m-6
- Gaps: gap-4, gap-6

**Grid Structure**:
- Sidebar: Fixed width (w-64 on desktop, full-width overlay on mobile)
- Main content: Flexible remaining space
- Container padding: p-6 for main content areas

### Component Library

**Sidebar Navigation**:
- Clean vertical menu with subtle hover states
- Active state with colored accent border/background
- Icons from Heroicons (outline style)
- Collapsible on mobile with hamburger menu

**Content Areas**:
- Card-based layouts with subtle shadows
- Consistent border radius (rounded-lg)
- Proper visual hierarchy with spacing

**Interactive Elements**:
- Buttons: Primary (filled), secondary (outline)
- Subtle transitions (transition-colors duration-200)
- Focus states for accessibility

### Responsive Behavior
- **Desktop (lg+)**: Fixed sidebar, main content beside
- **Mobile (< lg)**: Overlay sidebar, hamburger toggle
- **Tablet**: Collapsed sidebar with icons only

### Page-Specific Design

**Home Page**:
- Welcome header with user greeting
- Dashboard cards showing key metrics/info
- Grid layout for content blocks

**Profile Page**:
- Form-based layout with labeled input fields
- Avatar placeholder with upload area
- Information grouped in logical sections

**Logout Page**:
- Centered message with confirmation
- Simple card layout with action buttons

### Accessibility Considerations
- High contrast ratios in both modes
- Consistent focus indicators
- Semantic HTML structure
- Screen reader friendly navigation
- Keyboard navigation support

### Images
No hero images required. Optional small avatar placeholders on Profile page (64x64px rounded profile images). Consider simple iconography for empty states or welcome illustrations, but keep minimal and functional.

This design creates a professional, clean admin interface that prioritizes usability and maintains consistency across all pages while being fully responsive and accessible.