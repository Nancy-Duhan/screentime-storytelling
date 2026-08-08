import { Story, SummaryCardData, ChartCardData } from '@/types/comparison';

// Placeholder stories
export const placeholderStories: Story[] = [
  {
    id: 'story-a',
    title: 'Story A',
    sentences: [
      {
        id: 's1',
        segments: [
          { text: 'Looking through the responses from all 200 people in this study, one thing became obvious pretty quickly: what device someone is holding tells you a lot about what they\'re actually doing with their time.', tag: null, evidenceId: null },
        ],
        metadata: { tags: [] },
      },
      {
        id: 's2',
        segments: [
          { text: 'Take the laptop and PC users first. Out of 72 of them (n=72), a clear majority, ', tag: null, evidenceId: null },
          { text: '81.9%', tag: 'device_laptop_pc', evidenceId: 'device_laptop_pc_productivity' },
          { text: ', said they were using their screen time for academic or work purposes. Compare that to smartphone users: only ', tag: null, evidenceId: null },
          { text: '23.0%', tag: 'device_smartphone', evidenceId: 'device_smartphone_productivity' },
          { text: ' of the 126 people in that group (n=126) said the same thing. That\'s a huge gap. It\'s not that phones can\'t be used for work, but in this dataset, smartphones were associated with entertainment use far more often than laptops or PCs.', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['device_laptop_pc', 'device_smartphone'] },
      },
      {
        id: 's3',
        segments: [
          { text: 'Age matters too, and honestly the trend here surprised me a bit with how consistent it was. Among the 34 participants under 18 (n=34), just ', tag: null, evidenceId: null },
          { text: '11.8%', tag: 'age_below_18', evidenceId: 'age_below_18_productivity' },
          { text: ' used their screens for academic or work reasons, mostly entertainment, as you\'d probably expect from that age group. But it climbs steadily from there: ', tag: null, evidenceId: null },
          { text: '41.3%', tag: 'age_18_24', evidenceId: 'age_18_24_productivity' },
          { text: ' for 18–24-year-olds (n=126), ', tag: null, evidenceId: null },
          { text: '75.0%', tag: 'age_25_34', evidenceId: 'age_25_34_productivity' },
          { text: ' for 25–34-year-olds (n=24), and ', tag: null, evidenceId: null },
          { text: '80.0%', tag: 'age_35_44', evidenceId: 'age_35_44_productivity' },
          { text: ' for the 35–44 group (n=10). By the time you get to the 45-and-above group (n=6), all of them ', tag: null, evidenceId: null },
          { text: '100%', tag: 'age_45_and_above', evidenceId: 'age_45_plus_productivity' },
          { text: ' reported using their devices for work or academic purposes. Not a single exception in that group.', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['age_below_18', 'age_18_24', 'age_25_34', 'age_35_44', 'age_45_and_above'] },
      },
      {
        id: 's4',
        segments: [
          { text: 'Timing follows a similar logic. People were far more likely to report academic or work-focused screen use earlier in the day: ', tag: null, evidenceId: null },
          { text: '83.3%', tag: 'time_morning', evidenceId: 'time_morning_productivity' },
          { text: ' during the morning hours (6 AM–12 PM, n=12) and ', tag: null, evidenceId: null },
          { text: '70.0%', tag: 'time_afternoon', evidenceId: 'time_afternoon_productivity' },
          { text: ' in the afternoon (12 PM–6 PM, n=50). But once evening hits, that number drops to ', tag: null, evidenceId: null },
          { text: '31.6%', tag: 'time_evening', evidenceId: 'time_evening_productivity' },
          { text: ' (n=95), and it barely changes overnight, sitting at ', tag: null, evidenceId: null },
          { text: '30.2%', tag: 'time_late_night', evidenceId: 'time_late_night_productivity' },
          { text: ' during late-night hours (n=43).', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['time_morning', 'time_afternoon', 'time_evening', 'time_late_night'] },
      },
      {
        id: 's5',
        segments: [
          { text: 'Put together, these numbers tell a pretty intuitive story: work happens on bigger screens, earlier in the day, and more often among older users, while phones, evenings, and younger age groups skew toward entertainment.', tag: null, evidenceId: null },
        ],
        metadata: { tags: [] },
      },
    ],
  },
  {
    id: 'story-b',
    title: 'Story B',
    sentences: [
      {
        id: 's1',
        segments: [
          { text: 'A study of 200 participants reveals how device choice, age, and timing shape whether screen time is dedicated to academic or work-focused activity versus entertainment.', tag: null, evidenceId: null },
        ],
        metadata: { tags: [] },
      },
      {
        id: 's2',
        segments: [
          { text: 'The type of hardware used shows a stark divide in purpose. Among 72 participants using a Laptop/PC, ', tag: null, evidenceId: null },
          { text: '81.9%', tag: 'device_laptop_pc', evidenceId: 'device_laptop_pc_productivity' },
          { text: ' used the device for academic or work purposes. In contrast, only ', tag: null, evidenceId: null },
          { text: '23.0%', tag: 'device_smartphone', evidenceId: 'device_smartphone_productivity' },
          { text: ' of the 126 smartphone users reported the same.', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['device_laptop_pc', 'device_smartphone'] },
      },
      {
        id: 's3',
        segments: [
          { text: 'Academic and work-focused use increases consistently with age. For those below 18 (n=34), only ', tag: null, evidenceId: null },
          { text: '11.8%', tag: 'age_below_18', evidenceId: 'age_below_18_productivity' },
          { text: ' used devices for these purposes. This rises to ', tag: null, evidenceId: null },
          { text: '41.3%', tag: 'age_18_24', evidenceId: 'age_18_24_productivity' },
          { text: ' for the 18–24 group (n=126), ', tag: null, evidenceId: null },
          { text: '75.0%', tag: 'age_25_34', evidenceId: 'age_25_34_productivity' },
          { text: ' for the 25–34 group (n=24), and ', tag: null, evidenceId: null },
          { text: '80.0%', tag: 'age_35_44', evidenceId: 'age_35_44_productivity' },
          { text: ' for the 35–44 group (n=10). The highest rate was found among those 45 and above (n=6), where ', tag: null, evidenceId: null },
          { text: '100.0%', tag: 'age_45_and_above', evidenceId: 'age_45_plus_productivity' },
          { text: ' reported academic or work use.', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['age_below_18', 'age_18_24', 'age_25_34', 'age_35_44', 'age_45_and_above'] },
      },
      {
        id: 's4',
        segments: [
          { text: 'The time of day also influences activity. The highest percentage of academic or work use occurred in the morning (6 AM–12 PM) at ', tag: null, evidenceId: null },
          { text: '83.3%', tag: 'time_morning', evidenceId: 'time_morning_productivity' },
          { text: ' (n=12), followed by the afternoon (12 PM–6 PM) at ', tag: null, evidenceId: null },
          { text: '70.0%', tag: 'time_afternoon', evidenceId: 'time_afternoon_productivity' },
          { text: ' (n=50). Usage dropped significantly in the evening (6 PM–10 PM) to ', tag: null, evidenceId: null },
          { text: '31.6%', tag: 'time_evening', evidenceId: 'time_evening_productivity' },
          { text: ' (n=95) and late night (10 PM–6 AM) to ', tag: null, evidenceId: null },
          { text: '30.2%', tag: 'time_late_night', evidenceId: 'time_late_night_productivity' },
          { text: ' (n=43).', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['time_morning', 'time_afternoon', 'time_evening', 'time_late_night'] },
      },
      {
        id: 's5',
        segments: [
          { text: 'Overall, the data indicates that professional and academic screen time is most prevalent among older users, those utilising computers, and during daylight hours.', tag: null, evidenceId: null },
        ],
        metadata: { tags: [] },
      },
    ],
  },
  {
    id: 'story-c',
    title: 'Story C',
    sentences: [
      {
        id: 's1',
        segments: [
          { text: 'The blue light of a smartphone often signals the start of leisure, while the glow of a laptop suggests a deadline. This distinction is reflected in a study of 200 participants, where hardware choice is strongly associated with intent. Among 72 participants using a Laptop/PC, ', tag: null, evidenceId: null },
          { text: '81.9%', tag: 'device_laptop_pc', evidenceId: 'device_laptop_pc_productivity' },
          { text: ' used the device for academic or work purposes, whereas only ', tag: null, evidenceId: null },
          { text: '23.0%', tag: 'device_smartphone', evidenceId: 'device_smartphone_productivity' },
          { text: ' of the 126 smartphone users did the same.', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['device_laptop_pc', 'device_smartphone'] },
      },
      {
        id: 's2',
        segments: [
          { text: 'This work-focused pattern becomes even clearer when age and time of day enter the picture. Morning hours (6 AM–12 PM) see the highest rate of academic or work-focused use at ', tag: null, evidenceId: null },
          { text: '83.3%', tag: 'time_morning', evidenceId: 'time_morning_productivity' },
          { text: ' (n=12), which remains high through the afternoon (12 PM–6 PM) at ', tag: null, evidenceId: null },
          { text: '70.0%', tag: 'time_afternoon', evidenceId: 'time_afternoon_productivity' },
          { text: ' (n=50). This daylight productivity aligns with an age-based climb: only ', tag: null, evidenceId: null },
          { text: '11.8%', tag: 'age_below_18', evidenceId: 'age_below_18_productivity' },
          { text: ' of those below 18 (n=34) use screens for work or study, but this jumps to ', tag: null, evidenceId: null },
          { text: '41.3%', tag: 'age_18_24', evidenceId: 'age_18_24_productivity' },
          { text: ' for the 18–24 group (n=126) and ', tag: null, evidenceId: null },
          { text: '75.0%', tag: 'age_25_34', evidenceId: 'age_25_34_productivity' },
          { text: ' for the 25–34 group (n=24).', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['time_morning', 'time_afternoon', 'age_below_18', 'age_18_24', 'age_25_34'] },
      },
      {
        id: 's3',
        segments: [
          { text: 'By the time users reach the 35–44 bracket (n=10), the rate hits ', tag: null, evidenceId: null },
          { text: '80.0%', tag: 'age_35_44', evidenceId: 'age_35_44_productivity' },
          { text: '. As the day ends, the purpose of the screen shifts; usage for work or academics drops to ', tag: null, evidenceId: null },
          { text: '31.6%', tag: 'time_evening', evidenceId: 'time_evening_productivity' },
          { text: ' in the evening (6 PM–10 PM, n=95) and ', tag: null, evidenceId: null },
          { text: '30.2%', tag: 'time_late_night', evidenceId: 'time_late_night_productivity' },
          { text: ' late at night (10 PM–6 AM, n=43).', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['age_35_44', 'time_evening', 'time_late_night'] },
      },
      {
        id: 's4',
        segments: [
          { text: 'The total absorption of screens into professional life peaks in the oldest demographic, as ', tag: null, evidenceId: null },
          { text: '100.0%', tag: 'age_45_and_above', evidenceId: 'age_45_plus_productivity' },
          { text: ' of those 45 and above (n=6) use their devices for academic or work purposes.', tag: null, evidenceId: null },
        ],
        metadata: { tags: ['age_45_and_above'] },
      },
    ],
  },
];

// Summary cards placeholder data
export const placeholderSummaryCards: SummaryCardData[] = [
  {
    id: 'device',
    label: 'Most Common Device',
    value: 'Smartphone',
    icon: '📱',
  },
  {
    id: 'occupation',
    label: 'Most Common Occupation',
    value: 'Student',
    icon: '🎓',
  },
  {
    id: 'time',
    label: 'Peak Usage Time',
    value: 'Evening',
    icon: '🌆',
  },
  {
    id: 'app',
    label: 'Top App Category',
    value: 'Social Media',
    icon: '💬',
  },
];

// Chart cards placeholder data
export const placeholderCharts: ChartCardData[] = [
  {
    id: 'occupation_screen_time',
    title: 'Occupation vs Screen Time',
    size: 'large',
  },
  {
    id: 'age_screen_time',
    title: 'Age Group vs Screen Time',
    size: 'medium',
  },
  {
    id: 'device_distribution',
    title: 'Device Distribution',
    size: 'small',
  },
  {
    id: 'app_category',
    title: 'App Category Distribution',
    size: 'medium',
  },
  {
    id: 'screen_time_period',
    title: 'Screen Time by Period',
    size: 'medium',
  },
  {
    id: 'age_app_heatmap',
    title: 'Age × App Category Heatmap',
    size: 'large',
  },
];
