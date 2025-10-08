# ROOMATCH Design Guidelines

## Design Approach
**Reference-Based Approach**: Warm, approachable interior design service aesthetic inspired by home design platforms like Houzz and interior matching services, with a distinctive brick-tone palette that conveys warmth and trust.

## Core Design Principles
- **Warmth & Approachability**: Create a welcoming atmosphere for solo household users seeking interior design help
- **Clarity & Guidance**: Provide clear photography instructions and status updates
- **Trust & Professionalism**: Admin dashboard reflects organized, reliable service delivery

## Color System

### Primary Palette
- **Background**: `28 65% 93%` (warm cream #FAF3E0)
- **Primary Action**: `25 75% 47%` (brick orange #D2691E)
- **Primary Hover**: `25 75% 55%` (lighter brick #E07B39)
- **Headers/Accents**: `25 56% 31%` (dark saddle brown #8B4513)
- **Links/Emphasis**: `25 61% 49%` (terracotta #C96F32)
- **Body Text**: `0 0% 20%` (dark gray #333333)

### Status Indicators
- **접수 (Received)**: `0 0% 60%` (gray)
- **작업중 (In Progress)**: `30 100% 50%` (orange)
- **완료 (Completed)**: `120 60% 40%` (green)

## Typography
- **Primary Font**: System font stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`)
- **Headings**: Bold weight, warm brown (#8B4513) for main headings
- **Body**: Regular weight, dark gray (#333333), comfortable line-height (1.6)
- **Labels**: Medium weight for form labels
- **Code Display**: Monospace for lookup codes with slightly larger size

## Layout System

### Spacing Scale
Use Tailwind spacing units: **2, 3, 4, 6, 8, 12, 16, 20** for consistent rhythm
- Form spacing: `p-4` to `p-6`
- Section padding: `py-8` to `py-12`
- Card padding: `p-6` to `p-8`

### Container Structure
- **Max Width**: `max-w-4xl` for main content areas
- **Card Containers**: Rounded corners `rounded-lg`, soft shadows `shadow-md`
- **Admin Dashboard**: Full-width table with horizontal scroll on mobile

## Component Library

### Buttons
- **Primary**: Brick orange background, white text, `rounded-lg`, `px-6 py-3`
- **Hover State**: Lighten color + `scale-105` transform (3% lift effect)
- **Transition**: Smooth `transition-all duration-200`

### Form Elements
- **Input Fields**: Full-width on mobile, white background, `rounded-md` border
- **Validation**: Red helper text below fields for errors
- **File Upload**: JPG/PNG only, 10MB max, clear size display
- **Labels**: Above inputs with subtle spacing

### Cards
- **Background**: White with `shadow-md`
- **Border Radius**: `rounded-lg`
- **Padding**: `p-6` to `p-8`
- **Hover**: Optional subtle lift on interactive cards

### Tables (Admin Dashboard)
- **Header**: Warm brown background (#8B4513), white text
- **Rows**: Alternating subtle background for readability
- **Status Badges**: Pill-shaped with color-coded backgrounds
- **Action Buttons**: Compact, inline with row data

### Photography Guide Banner
- **Icon**: 📸 emoji at start
- **Background**: Light yellow/cream tint for visibility
- **Border**: Left accent border in brick orange
- **Typography**: Clear, instructional Korean text
- **Content**: "필수 촬영 가이드: 정면 1장, 코너 1장, 창문 측면 1장, 방문 폭(예: 80cm) 사진을 올려주세요."

### Success/Confirmation Elements
- **Icon**: 🎉 emoji with fade-in animation
- **Message**: Large, friendly Korean text
- **Code Display**: Large monospace font in bordered/highlighted box
- **Copy Button**: Icon + text, instant visual feedback on click

### Toast Notifications (Admin)
- **Position**: Top-right corner
- **Success**: Green background with checkmark
- **Auto-dismiss**: 3-second fade-out
- **No Page Reload**: Update inline after admin actions

## Page-Specific Design

### Index (Submission Form)
- Centered card layout on cream background
- Photography guide banner at top
- Form fields stacked vertically with generous spacing
- Large, prominent submit button at bottom

### Thanks Page
- Centered celebration message with 🎉
- Lookup code in large, highlighted box
- Copy-to-clipboard button with instant feedback
- Fade-in animation on page load
- Estimated timeline text (2-3 days)

### Result Lookup Page
- Code input form centered
- Three states:
  1. **Invalid Code**: Red error message below input
  2. **Pending Result**: Friendly waiting message with status
  3. **Complete**: Result image display + update date + inquiry button

### Admin Login
- Simple centered card
- Minimal, professional appearance
- ID/Password fields with standard styling

### Admin Dashboard
- Full-width table with horizontal scroll
- Sticky header row
- Status color coding highly visible
- Inline file upload inputs
- Dropdown for status changes with adjacent date picker
- Instant UI updates without page reload

## Animation & Interaction

### Micro-interactions
- **Button Hover**: `scale-105` + brightness increase
- **Page Load**: Fade-in on thanks page (0.5s duration)
- **Copy Success**: Brief scale pulse + color change
- **Admin Updates**: Toast slide-in from top-right

### Transitions
- All interactive elements: `transition-all duration-200`
- Smooth, not jarring
- Purposeful, not decorative

## Responsive Behavior

### Mobile (<768px)
- Full-width inputs and buttons
- Stack all form elements vertically
- Reduced padding to maximize content area
- Horizontal scroll for admin table
- Touch-friendly button sizes (min 44px height)

### Tablet (768px-1024px)
- Moderate container widths
- Comfortable spacing
- Table remains full-width with scroll

### Desktop (>1024px)
- Max-width containers for optimal reading
- Generous whitespace
- Full table visibility without scroll

## Accessibility
- High contrast text (dark gray on cream)
- Clear focus states on all interactive elements
- Semantic HTML structure
- Korean language attribute on html tag
- Alt text for status icons/badges

## Images
**No hero images required** - This is a functional service application focused on form submission and result delivery. Images are user-generated (room photos) and admin-uploaded (result designs), displayed contextually in relevant sections.