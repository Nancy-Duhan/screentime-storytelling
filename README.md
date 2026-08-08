# Screen Time Storytelling

A data storytelling and narrative visualization prototype exploring screen-time patterns through interactive story-to-visualization connections.

---

## 1. Project Overview

This is an interactive data storytelling prototype developed as a CMS project that explores screen-time data through narrative visualization. The application presents screen-time patterns through multiple story perspectives, each accompanied by supporting visual evidence from a dataset of 200 participants.

Users explore how device type, age, and time of day influence whether screen time is used for academic/work purposes versus entertainment. The prototype demonstrates interactive connections between narrative text and data visualizations, allowing users to explore evidence by hovering over highlighted statistics in the stories.

---

## 2. Project Goals

- Explore narrative visualization techniques for data storytelling
- Demonstrate interactive linking between narrative text and visual evidence
- Compare different narrative styles (conversational, formal, literary) presenting the same underlying data
- Enable users to discover screen-time patterns through guided exploration
- Investigate hover-based interaction patterns for story-to-visualization connections

---

## 3. Prototype Flow

The user journey consists of three main pages:

### Homepage (`/`)
An animated study scene that introduces the context of screen time and distraction. After 5 seconds, a phone notification interrupts the studying character, and users are presented with a choice: ignore the notification or check the phone. This interaction introduces the theme of screen-time decisions and provides insight into the study's focus before proceeding to the main comparison interface.

### Comparison Page (`/comparison`)
The main interface where users explore three different narrative perspectives (Story A, Story B, Story C) of the same screen-time dataset. Each story presents statistics embedded in the narrative text. When users hover over highlighted numbers, the corresponding data visualizations highlight to show supporting evidence. The page includes:
- Story selection tabs
- Scrollable narrative panel with embedded, hoverable statistics
- Interactive data visualizations (5 charts)
- Summary cards showing key dataset findings

### Revelation Page (`/results`)
The final page that reveals the underlying context of the study, explains the data storytelling approach, and provides completion confirmation. This page wraps up the user experience by explaining what was demonstrated and the purpose behind the different narrative styles.

---

## 4. Main Features

### Interactive Storytelling
- Three distinct narrative perspectives presenting the same underlying data
- Statistics embedded directly within narrative text
- Hover-based highlighting connecting text and visualizations

### Multiple Story Perspectives
- **Story A**: Conversational, first-person narrative style
- **Story B**: Formal, academic reporting style  
- **Story C**: Literary, descriptive narrative style

### Data Visualizations
- 5 interactive charts built with Recharts:
  - Device and Screen Purpose (horizontal stacked bar chart)
  - Academic/Work Use by Age (vertical bar chart)
  - Use Throughout the Day (line chart)
  - Time Period Comparison (horizontal bar chart)
  - All Evidence at a Glance (combined overview chart)
- Real-time highlighting synchronized with story hover interactions
- Responsive chart sizing and layouts

### Interactive Evidence Linking
- Hover over any highlighted statistic in the story to see corresponding visualization highlight
- Context-aware visual feedback showing which data point supports each claim
- Smooth transitions and visual cues for story-to-chart connections

### Animated Homepage
- SVG-based study scene with animated elements
- Timed phone notification sequence
- Interactive choice buttons with modal feedback
- Framer Motion animations for smooth transitions

### Responsive Interface
- Adaptive layouts for desktop and mobile viewports
- Scrollable story and visualization panels
- Touch-friendly interactions

### Real Data Integration
- CSV data loading from `public/data/screen_time_dataset.csv`
- Statistical calculations (percentages, aggregations) computed from actual dataset
- 200-participant screen-time dataset with fields: Device, Age, Occupation, Time Period, App Category, Screen Purpose

---

## 5. Technology Stack

### Core Framework
- **Next.js 16.2.10** - React framework with App Router
- **React 19.2.4** - UI library
- **TypeScript 5** - Type-safe development

### Styling
- **Tailwind CSS 4** - Utility-first CSS framework
- **PostCSS** - CSS processing

### Data & Visualization
- **Recharts 3.9.2** - React charting library
- **PapaParse 5.5.4** - CSV parsing

### Animation & Interaction
- **Framer Motion 12.42.2** - Animation library for React

### Utilities
- **nanoid 5.1.16** - Unique ID generation

### Development Tools
- **ESLint 9** - Code linting
- **TypeScript compiler** - Type checking

---

## 6. Project Structure

```
screentime-storytelling/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Homepage route (/)
│   ├── comparison/               # Main comparison interface
│   │   └── page.tsx              # Comparison route (/comparison)
│   ├── results/                  # Revelation page
│   │   └── page.tsx              # Results route (/results)
│   ├── layout.tsx                # Root layout component
│   └── globals.css               # Global styles
│
├── components/                   # React components
│   ├── charts/                   # Data visualization components
│   │   ├── device-productivity-chart.tsx
│   │   ├── age-productivity-chart.tsx
│   │   ├── time-productivity-chart.tsx
│   │   ├── time-horizontal-chart.tsx
│   │   └── overview-productivity-chart.tsx
│   ├── comparison/               # Comparison page components
│   │   ├── dashboard/            # Evidence panel and chart cards
│   │   ├── layout/               # Layout, tabs, action bar
│   │   └── story/                # Story panel and sentence rendering
│   ├── homepage/                 # Homepage components
│   │   ├── StudyScene.tsx        # Animated SVG scene
│   │   └── ui/                   # Choice buttons and modal
│   └── results-new/              # Results page components
│       ├── ResultsLayout.tsx
│       ├── CompletionSection.tsx
│       ├── StoryRevealSection.tsx
│       ├── StudyExplanationSection.tsx
│       └── CompletionMessage.tsx
│
├── lib/                          # Utility functions and data processing
│   ├── comparison/               # Story data and hover context
│   │   ├── placeholder-data.ts   # Three story perspectives
│   │   └── hover-context.tsx     # Hover state management
│   ├── data/                     # CSV loading and statistics
│   │   ├── csv-loader.ts         # Load screen_time_dataset.csv
│   │   ├── chart-data.ts         # Prepare chart data structures
│   │   └── statistics.ts         # Calculate aggregations
│   └── study/                    # Study-related utilities
│
├── types/                        # TypeScript type definitions
│   ├── comparison.ts             # Story, sentence, chart types
│   └── dataset.ts                # Screen time record types
│
├── public/                       # Static assets
│   └── data/                     # Data files
│       └── screen_time_dataset.csv  # 200-participant dataset
│
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── next.config.ts                # Next.js configuration
├── tailwind.config.ts            # Tailwind CSS configuration
└── README.md                     # This file
```

---

## 7. Requirements

- **Node.js**: Version 20 or higher recommended
- **npm**: Comes with Node.js (version 9+ recommended)
- **Operating System**: Windows, macOS, or Linux
- **Browser**: Modern browser with JavaScript enabled (Chrome, Firefox, Safari, Edge)

---

## 8. Installation

Clone the repository and install dependencies:

```bash
# Clone the repository
git clone <repository-url>
cd screentime-storytelling

# Install dependencies
npm install
```

---

## 9. Configuration

### Network Access (Optional)

If you need to access the dev server from another device on your local network (e.g., testing on mobile), the IP address is already configured in `next.config.ts`:

```typescript
allowedDevOrigins: ['192.168.0.143']
```

Update this IP address if your machine's local IP changes, or remove it if not needed.

### Environment Variables

The project includes a `.env.local` file with Supabase credentials, but these are **not currently used** by the application. The prototype runs entirely with local CSV data and does not require any environment variable configuration.

---

## 10. Running the Application

### Development Mode

Start the development server:

```bash
npm run dev
```

The application will be available at:
- Local: `http://localhost:3000`
- Network: `http://<your-local-ip>:3000`

The development server includes:
- Hot module replacement (HMR)
- Fast refresh for instant feedback
- Error overlays for debugging

### Production Build

Build and run the optimized production version:

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

The production build is available at `http://localhost:3000`

### Type Checking

Run TypeScript type checking without building:

```bash
npx tsc --noEmit
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

---

## 11. Usage Guide

### Navigating the Prototype

1. **Start at the Homepage** (`/`)
   - Watch the animated study scene
   - Wait for the phone notification (appears after 5 seconds)
   - Choose to "Ignore" or "Check" the notification
   - Read the insight modal, then click "Continue to Stories →"

2. **Explore Stories** (`/comparison`)
   - Select a story using the tabs at the top (Story A, B, or C)
   - Read the narrative in the left panel
   - Hover over any **highlighted number** to see supporting evidence in the charts
   - Scroll through the entire story to see all statistics
   - Compare how different narrative styles present the same data
   - Click "Continue to Reveal →" when ready

3. **View Results** (`/results`)
   - Read the study explanation and context
   - Understand the narrative visualization approach
   - See completion confirmation

### Interacting with Evidence

- **Hover over highlighted statistics** in the story text to highlight corresponding data in the charts
- **Charts update in real-time** as you move your cursor over different statistics
- **Smooth transitions** help you track which evidence supports each claim
- Multiple statistics may reference the same chart (e.g., device statistics all connect to the Device chart)

---

## 12. Data Source

The prototype uses a screen-time dataset located at `public/data/screen_time_dataset.csv`.

### Dataset Details
- **Participants**: 200
- **Fields**: Device, Age Group, Occupation, Screen Time Period, App Category, Screen Purpose
- **Purpose**: Demonstrates screen-time patterns across different demographics and contexts

The dataset is loaded server-side and processed to generate:
- Summary statistics (most common device, occupation, peak time, top app category)
- Productivity percentages by device, age, and time period
- Chart-ready data structures

**Note**: This is sample data used for demonstration purposes in an academic prototype.

---

## 13. Key Implementation Details

### Story-to-Visualization Linking

The hover interaction system uses React Context (`lib/comparison/hover-context.tsx`) to synchronize state between story sentences and charts:

1. Each statistic in the story has an `evidenceId` (e.g., `device_laptop_pc_productivity`)
2. Charts receive the same `evidenceId` for corresponding data points
3. Hovering over a statistic sets the active `evidenceId` in context
4. Charts listen to context changes and highlight matching data points
5. Visual feedback includes opacity changes and smooth transitions

### Multiple Story Perspectives

Three story versions are defined in `lib/comparison/placeholder-data.ts`:
- **Story A**: Conversational, uses first-person observations ("one thing became obvious pretty quickly")
- **Story B**: Formal academic style, uses passive voice and precise language
- **Story C**: Literary narrative, uses metaphor and descriptive language ("The blue light of a smartphone often signals the start of leisure")

All three stories present identical statistics derived from the same dataset, demonstrating how narrative style affects data communication.

### CSV Data Processing

The data pipeline:
1. `csv-loader.ts` reads and parses `screen_time_dataset.csv` using PapaParse
2. `statistics.ts` calculates aggregations (counts, percentages, most common values)
3. `chart-data.ts` transforms raw data into Recharts-compatible structures
4. Server component (`app/comparison/page.tsx`) processes data at build/request time
5. Client components receive processed data as props

### Animation System

Homepage animations use Framer Motion:
- Phone vibration: X-axis translation with rotation
- Boy's head turn: Rotation transform
- Screen light-up: Fill color and brightness changes
- Fairy lights: Opacity and scale pulsing with staggered delays
- Timed sequence: useEffect with setTimeout for 5-second delay

---

## 14. Browser Compatibility

Tested and working on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires:
- JavaScript enabled
- CSS Grid support
- Modern ES6+ features

---

## 15. Known Limitations

- The prototype is designed for desktop and tablet viewports; mobile layouts are functional but not fully optimized
- Dataset is fixed and embedded in the application; no dynamic data loading or filtering
- Three story perspectives are hard-coded; no story editing interface
- No user accounts, authentication, or data persistence
- Network access requires updating IP in `next.config.ts` if your local network address changes

---

## 16. Development Notes

### Adding New Charts

1. Create chart component in `components/charts/`
2. Use `useHover()` context for evidence linking
3. Accept `evidenceId` in data structure
4. Add Cell components with opacity based on `hoveredEvidenceId`
5. Import and render in `components/comparison/dashboard/evidence-panel.tsx`
6. Prepare data in `app/comparison/page.tsx` and pass as prop

### Modifying Stories

Edit `lib/comparison/placeholder-data.ts`:
- Stories are arrays of sentences
- Each sentence contains segments (text + optional evidenceId)
- `evidenceId` must match chart data points for hover linking
- Tags in metadata are used for filtering (currently not implemented in UI)

### Styling

The project uses Tailwind CSS with custom configuration:
- Colors: Tailwind default palette
- Fonts: Next.js Geist font family
- Responsive breakpoints: `sm`, `md`, `lg`, `xl`, `2xl`
- Custom gradients: `bg-gradient-to-br from-rose-50 via-pink-50 to-orange-50`

---

## 17. Team Information

This is a CMS project developed by a team of four members focusing on data storytelling and narrative visualization techniques.

---

## 18. Troubleshooting

### Development server won't start
- Ensure port 3000 is not in use
- Check Node.js version (should be 20+)
- Delete `.next` folder and `node_modules`, then run `npm install` again

### Charts not rendering
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors
- Verify Recharts is installed: `npm list recharts`

### Hover interactions not working
- Ensure JavaScript is enabled
- Check that you're hovering over highlighted (colored) numbers in the story
- Try a different story tab to reset state

### TypeScript errors
- Run `npm install` to ensure all type definitions are installed
- Delete `tsconfig.tsbuildinfo` and run `npx tsc --noEmit` again

### Build fails
- Clear `.next` folder: `rm -rf .next` (or `Remove-Item -Recurse -Force .next` on Windows)
- Verify all dependencies: `npm install`
- Check for TypeScript errors: `npx tsc --noEmit`

---

## 19. Future Enhancements

Potential areas for expansion:
- Additional story perspectives or narrative styles
- User-generated stories or annotations
- More chart types and visualization techniques
- Dynamic data filtering and exploration
- Mobile-optimized layouts
- Accessibility improvements (screen reader support, keyboard navigation)
- Export functionality for insights or visualizations
- A/B testing different narrative styles with users

---

## 20. License

This project is private and intended for academic purposes as part of a CMS course project.

---

## 21. Contact

For questions about this prototype, please contact the project team members.
