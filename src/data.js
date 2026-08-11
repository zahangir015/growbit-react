const today = new Date()
const date = (offset) => {
  const value = new Date(today)
  value.setDate(value.getDate() + offset)
  return value.toISOString().slice(0, 10)
}

export const initialGoals = [
  { id: 'g1', title: 'Learn conversational Spanish', description: 'Reach B1 conversational fluency ahead of the trip to Oaxaca. Focus on speaking practice over grammar drills.', priority: 'high', startDate: date(-40), endDate: date(50), targetMinutes: 1200 },
  { id: 'g2', title: 'Run a sub-4:30 marathon', description: 'Follow the 16-week build to race day, prioritizing long runs and tempo work over speed.', priority: 'high', startDate: date(-60), endDate: date(20), targetMinutes: 2400 },
  { id: 'g3', title: 'Read 24 books this year', description: 'A mix of fiction and craft books — roughly two per month, tracked lightly rather than rigidly.', priority: 'medium', startDate: date(-190), endDate: date(175), targetMinutes: 4800 },
  { id: 'g4', title: 'Ship Growbit side project v1', description: 'Design, build, and launch the first public version to a small waitlist.', priority: 'high', startDate: date(-25), endDate: date(10), targetMinutes: 1800 },
  { id: 'g5', title: 'Build a steady morning routine', description: 'Wake, move, and plan the day before opening a laptop. Consistency over intensity.', priority: 'low', startDate: date(-14), endDate: date(45), targetMinutes: 600 },
  { id: 'g6', title: 'Redesign the home office', description: 'Low-priority, low-urgency project picked up on weekends when energy allows.', priority: 'low', startDate: date(-70), endDate: date(-5), targetMinutes: 900 },
]

export const initialTasks = [
  { id: 't1', goalId: 'g1', title: 'Finish unit 6 verb conjugation drills', description: 'Preterite vs imperfect practice set.', status: 'DONE', priority: 'medium', progressPercentage: 100, estimatedMinutes: 45, actualMinutes: 50, dueDate: date(-4), completedAt: date(-4), updatedAt: date(-4) },
  { id: 't2', goalId: 'g1', title: '30-minute conversation with tutor', description: 'Book review discussion, weekly session.', status: 'IN_PROGRESS', priority: 'high', progressPercentage: 60, estimatedMinutes: 30, actualMinutes: 18, dueDate: date(0), updatedAt: date(-1) },
  { id: 't3', goalId: 'g1', title: 'Shadow-read a short story aloud', description: 'Pick something from Cuentos breves and record playback.', status: 'OPEN', priority: 'low', progressPercentage: 0, estimatedMinutes: 20, actualMinutes: 0, dueDate: date(2), updatedAt: date(-1) },
  { id: 't4', goalId: 'g1', title: 'Review 50 flashcards', description: 'Spaced repetition deck, focus on food and travel vocabulary.', status: 'IN_PROGRESS', priority: 'medium', progressPercentage: 40, estimatedMinutes: 15, actualMinutes: 6, dueDate: date(-1), updatedAt: date(-1) },
  { id: 't5', goalId: 'g2', title: '18-mile long run', description: 'Easy pace, negative split last 3 miles.', status: 'DONE', priority: 'high', progressPercentage: 100, estimatedMinutes: 150, actualMinutes: 162, dueDate: date(-3), completedAt: date(-3), updatedAt: date(-3) },
  { id: 't6', goalId: 'g2', title: 'Tempo run — 6 miles @ threshold', description: 'Warm up 1mi, 6mi tempo, cool down 1mi.', status: 'IN_PROGRESS', priority: 'high', progressPercentage: 25, estimatedMinutes: 55, actualMinutes: 14, dueDate: date(0), updatedAt: date(0) },
  { id: 't7', goalId: 'g2', title: 'Strength session — legs & core', description: 'Squats, single-leg deadlifts, planks.', status: 'OPEN', priority: 'medium', progressPercentage: 0, estimatedMinutes: 40, actualMinutes: 0, dueDate: date(1), updatedAt: date(-2) },
  { id: 't8', goalId: 'g2', title: 'Recovery jog + mobility', description: 'Easy 3 miles, then hip and ankle mobility.', status: 'OPEN', priority: 'low', progressPercentage: 0, estimatedMinutes: 35, actualMinutes: 0, dueDate: date(3), updatedAt: date(-2) },
  { id: 't9', goalId: 'g2', title: 'Book physio check-in for right knee', description: 'Follow-up on IT band tightness before taper.', status: 'SKIPPED', priority: 'medium', progressPercentage: 0, estimatedMinutes: 30, actualMinutes: 0, dueDate: date(-6), updatedAt: date(-6) },
  { id: 't10', goalId: 'g3', title: 'Finish “The Overstory”', description: 'About 120 pages remaining.', status: 'IN_PROGRESS', priority: 'medium', progressPercentage: 75, estimatedMinutes: 400, actualMinutes: 300, dueDate: date(4), updatedAt: date(0) },
  { id: 't11', goalId: 'g3', title: 'Start “Several Short Sentences About Writing”', description: 'Craft book, read in short daily sessions.', status: 'OPEN', priority: 'low', progressPercentage: 0, estimatedMinutes: 240, actualMinutes: 0, dueDate: date(25), updatedAt: date(-1) },
  { id: 't12', goalId: 'g4', title: 'Finalize dashboard visual design', description: 'Lock the monochrome system before building remaining screens.', status: 'DONE', priority: 'high', progressPercentage: 100, estimatedMinutes: 300, actualMinutes: 340, dueDate: date(-7), completedAt: date(-7), updatedAt: date(-7) },
  { id: 't13', goalId: 'g4', title: 'Build task progress → goal sync logic', description: 'Weighted rollup from linked tasks to parent goal.', status: 'IN_PROGRESS', priority: 'high', progressPercentage: 55, estimatedMinutes: 240, actualMinutes: 140, dueDate: date(1), updatedAt: date(0) },
  { id: 't14', goalId: 'g4', title: 'Write onboarding copy', description: 'First-run empty states and setup checklist.', status: 'OPEN', priority: 'medium', progressPercentage: 0, estimatedMinutes: 90, actualMinutes: 0, dueDate: date(4), updatedAt: date(-2) },
  { id: 't15', goalId: 'g4', title: 'Recruit 15 waitlist testers', description: 'Reach out in two communities and one newsletter.', status: 'IN_PROGRESS', priority: 'medium', progressPercentage: 10, estimatedMinutes: 60, actualMinutes: 5, dueDate: date(-1), updatedAt: date(0) },
  { id: 't16', goalId: 'g4', title: 'Fix drawer animation jank on mobile Safari', description: 'Transform timing feels off on older iPhones.', status: 'IN_PROGRESS', priority: 'low', progressPercentage: 20, estimatedMinutes: 45, actualMinutes: 10, dueDate: date(6), updatedAt: date(-1) },
  { id: 't17', goalId: 'g5', title: '5:45am wake + 10 min stretch', description: 'No phone for the first 20 minutes.', status: 'DONE', priority: 'medium', progressPercentage: 100, estimatedMinutes: 15, actualMinutes: 15, dueDate: date(0), completedAt: date(0), updatedAt: date(0) },
  { id: 't18', goalId: 'g5', title: 'Write 3 lines in the daily journal', description: 'One line each: grateful for, focused on, letting go of.', status: 'OPEN', priority: 'low', progressPercentage: 0, estimatedMinutes: 10, actualMinutes: 0, dueDate: date(0), updatedAt: date(0) },
  { id: 't19', goalId: null, title: 'Renew passport before trip', description: 'Current one expires in 5 months.', status: 'OPEN', priority: 'high', progressPercentage: 0, estimatedMinutes: 60, actualMinutes: 0, dueDate: date(2), updatedAt: date(-1) },
  { id: 't20', goalId: null, title: 'Reply to landlord about lease renewal', description: '', status: 'OPEN', priority: 'medium', progressPercentage: 0, estimatedMinutes: 15, actualMinutes: 0, dueDate: date(1), updatedAt: date(0) },
]
