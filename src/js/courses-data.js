// Coursework at UW–Madison in two lists: computer science, then math and
// statistics (gen eds are left out). Add a course to a group and the Courses
// page picks it up; `note` marks a course that is in progress.
export const courses = [
  {
    title: 'Computer Science',
    items: [
      { code: 'COMP SCI 200', name: 'Programming I' },
      { code: 'COMP SCI 240', name: 'Introduction to Discrete Mathematics' },
      { code: 'COMP SCI 252', name: 'Introduction to Computer Engineering' },
      { code: 'COMP SCI 300', name: 'Programming II' },
      { code: 'COMP SCI 320', name: 'Data Science Programming II' },
      { code: 'COMP SCI 354', name: 'Machine Organization and Programming' },
      { code: 'COMP SCI 368', name: 'Learn a Programming Language: Python for Java Programmers' },
      { code: 'COMP SCI 400', name: 'Programming III' },
      { code: 'COMP SCI 571', name: 'Building User Interfaces' },
      { code: 'COMP SCI 577', name: 'Introduction to Algorithms', note: 'Spring 2027' },
      { code: 'COMP SCI 638', name: 'Tech Entrepreneurship Seminar', note: 'Spring 2027' },
      { code: 'COMP SCI 639', name: 'AI-Assisted Software Development', note: 'Spring 2027' },
    ],
  },
  {
    title: 'Math & Statistics',
    items: [
      { code: 'MATH 340', name: 'Elementary Matrix and Linear Algebra' },
      { code: 'STAT 436', name: 'Statistical Data Visualization', note: 'Spring 2027' },
    ],
  },
];

export function renderCourses(container) {
  if (!container) return;

  const groups = courses.filter((group) => group.items.length);
  if (!groups.length) {
    container.innerHTML = '<p class="course-empty">Course list coming soon.</p>';
    return;
  }

  container.innerHTML = groups.map(({ title, items }) => `
    <section class="card course-group">
      <h3 class="card__title">${title}</h3>
      <ul class="course-list">
        ${items.map(({ code, name, note }) => `
          <li>
            <span class="course-list__code">${code || '&mdash;'}</span>
            <span class="course-list__name">${name}${note ? ` <span class="course-list__note">${note}</span>` : ''}</span>
          </li>`).join('')}
      </ul>
    </section>`).join('');
}
