import { CORE_CURRICULUM_SPACES } from '../romanceopoly/config/curriculum';
import { ROMANCEOPOLY_DEPARTMENTS } from '../romanceopoly/config/department';

export function buildRomanceopolyBoard(romanceopolyState) {
  const { major, minor, spaceData } = romanceopolyState;
  const majorDept = ROMANCEOPOLY_DEPARTMENTS[major] || ROMANCEOPOLY_DEPARTMENTS['Fantasy Theory'];
  const minorDept = ROMANCEOPOLY_DEPARTMENTS[minor] || ROMANCEOPOLY_DEPARTMENTS['Romantic Arts'];

  const remainingDeptKeys = Object.keys(ROMANCEOPOLY_DEPARTMENTS).filter(
    (k) => k !== major && k !== minor
  );

  // Pick 5 elective prompts from the remaining 3 departments
  const electivePool = [];
  remainingDeptKeys.forEach((deptKey, dIdx) => {
    const dept = ROMANCEOPOLY_DEPARTMENTS[deptKey];
    electivePool.push({ dept, prompt: dept.prompts[0], code: `ELEC ${201 + dIdx * 2}` });
    if (electivePool.length < 5) {
      electivePool.push({ dept, prompt: dept.prompts[1], code: `ELEC ${202 + dIdx * 2}` });
    }
  });
  const electives = electivePool.slice(0, 5);

  const spaces = [];

  // 0..4: Core Curriculum
  CORE_CURRICULUM_SPACES.forEach((core, idx) => {
    const saved = spaceData[idx] || {};
    spaces.push({
      index: idx,
      id: `space-${idx}`,
      code: core.code,
      landmark: core.landmark,
      category: 'Core Curriculum',
      department: 'Core Curriculum',
      icon: '🏛️',
      accent: core.accent,
      defaultPrompt: core.defaultPrompt,
      prompt: saved.customPrompt || core.defaultPrompt,
      bookId: saved.bookId || null
    });
  });

  // 5..9: Major Classes
  majorDept.prompts.forEach((p, idx) => {
    const spaceIdx = 5 + idx;
    const saved = spaceData[spaceIdx] || {};
    spaces.push({
      index: spaceIdx,
      id: `space-${spaceIdx}`,
      code: `MAJ ${301 + idx}`,
      landmark: `${majorDept.name} I${'V'.repeat(idx === 3 ? 1 : 0)}${idx === 4 ? 'V' : idx < 3 ? 'I'.repeat(idx) : ''}`.replace('IIV', 'IV'),
      category: 'Major Classes',
      department: majorDept.name,
      icon: majorDept.icon,
      accent: majorDept.color,
      defaultPrompt: p,
      prompt: saved.customPrompt || p,
      bookId: saved.bookId || null
    });
  });

  // 10..14: Minor Classes
  minorDept.prompts.forEach((p, idx) => {
    const spaceIdx = 10 + idx;
    const saved = spaceData[spaceIdx] || {};
    const numerals = ['I', 'II', 'III', 'IV', 'V'];
    spaces.push({
      index: spaceIdx,
      id: `space-${spaceIdx}`,
      code: `MIN ${201 + idx}`,
      landmark: `${minorDept.name} ${numerals[idx]}`,
      category: 'Minor Classes',
      department: minorDept.name,
      icon: minorDept.icon,
      accent: minorDept.color,
      defaultPrompt: p,
      prompt: saved.customPrompt || p,
      bookId: saved.bookId || null
    });
  });

  // 15..19: Electives
  electives.forEach((el, idx) => {
    const spaceIdx = 15 + idx;
    const saved = spaceData[spaceIdx] || {};
    spaces.push({
      index: spaceIdx,
      id: `space-${spaceIdx}`,
      code: el.code,
      landmark: `${el.dept.name} Seminar`,
      category: 'Electives',
      department: el.dept.name,
      icon: el.dept.icon,
      accent: el.dept.color,
      defaultPrompt: el.prompt,
      prompt: saved.customPrompt || el.prompt,
      bookId: saved.bookId || null
    });
  });

  return spaces;
}
