// All sample content for the demo lives here. Simulated, nothing is real.

export const features = [
  { id: 'modes', num: '01', name: 'Social & Grow Mode',
    blurb: 'One account, two contexts. Social Mode is for friends, entertainment and everyday sharing. Grow Mode is for learning, opportunities and networking.',
    hint: 'Flip the toggle at the top of the phone, then like, save and filter.' },
  { id: 'lockin', num: '02', name: 'Lock In',
    blurb: 'Turn your own notes into short educational Reels with quizzes, learning modes and revision tools.',
    hint: 'Pick sample notes and generate a Reel with a quiz.' },
  { id: 'growth', num: '03', name: 'Professional Growth',
    blurb: 'A space for opportunities, collaborations and skill development, with a more approachable professional profile.',
    hint: 'Browse a profile, opportunities and collaboration requests.' },
  { id: 'circles', num: '04', name: 'Social Circles',
    blurb: 'Optional, user-defined follower categories for finer control over who sees each Story. It builds on audience lists like Close Friends.',
    hint: 'Create a circle and preview who sees a Story.' },
  { id: 'explore', num: '05', name: 'Tap & Explore',
    blurb: 'Contextual tags in Reels that reveal relevant products, locations and useful information.',
    hint: 'Tap the tags on the Reel.' },
  { id: 'series', num: '06', name: 'Continue Watching',
    blurb: 'A dedicated way to organise multi-part Reels into series, follow them and find the next episode.',
    hint: 'Follow a series and jump to your next episode.' },
  { id: 'feed', num: '07', name: 'Feed Control',
    blurb: 'More meaningful, granular control over recommendations and feed preferences.',
    hint: 'Move the controls and watch the feed change.' },
  { id: 'games', num: '08', name: 'Games',
    blurb: 'Casual multiplayer games, private rooms with friends and optional matchmaking, with privacy and safety built in.',
    hint: 'Open a private room and try the safe, preset chat.' },
  { id: 'beyond', num: '09', name: 'Beyond the Grid',
    blurb: 'Optional profile sections that show personality and interests beyond posted photos.',
    hint: 'Switch sections on and off and edit what they say.' },
]

export const modeInfo = {
  social: 'Friends, fun and everyday moments.',
  grow: 'Learn, connect and find what is next.',
}

export const socialStories = [
  { name: 'Your story', scene: 'bloom' },
  { name: 'maya', scene: 'hills' },
  { name: 'kabir', scene: 'orbit' },
  { name: 'zoya', scene: 'wave' },
  { name: 'dev', scene: 'sun' },
]

export const socialPosts = [
  { id: 1, user: 'maya.makes', scene: 'hills', likes: 128, caption: 'Golden hour from the terrace. No filter, no pose.' },
  { id: 2, user: 'kabir', scene: 'orbit', likes: 84, caption: 'Started drawing planets again. Bad at it, loving it.' },
  { id: 3, user: 'zoya.z', scene: 'cup', likes: 203, caption: 'Sunday reset. Tea, a playlist, nothing else.' },
]

export const growFilters = ['All', 'Learning', 'Opportunities', 'Network']

export const growItems = [
  { id: 1, kind: 'Learning', title: 'Design systems in 10 minutes', org: 'Short course · 6 Reels', scene: 'laptop' },
  { id: 2, kind: 'Opportunities', title: 'Open call: junior illustrator', org: 'Studio Parallel · Remote', scene: 'bloom' },
  { id: 3, kind: 'Network', title: 'Co-founder wanted for a study app', org: 'Aarav · Product design', scene: 'orbit' },
  { id: 4, kind: 'Learning', title: 'Revise biology: cell division', org: 'Lock In · 5 min quiz', scene: 'stack' },
  { id: 5, kind: 'Opportunities', title: 'Summer internship: social media', org: 'Brightside Co. · Hybrid', scene: 'sun' },
  { id: 6, kind: 'Network', title: 'Women in Data study group', org: '42 members · Weekly', scene: 'wave' },
]