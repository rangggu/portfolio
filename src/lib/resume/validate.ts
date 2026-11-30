import {
  SKILL_CATEGORIES,
  TODO,
  type Period,
  type Resume,
  type ResumeLink,
  type TimelineItem,
} from './types';

/**
 * 타입으로 표현할 수 없는 규칙을 검사한다. 틀린 곳을 모두 모아 한 번에 에러로 던진다.
 * TODO 값은 형식 검사를 건너뛰고 todos 목록으로 돌려준다.
 */
export interface ResumeValidation {
  resume: Resume;
  /** 아직 채우지 않은 값의 위치 (예: "timeline[0].role") */
  todos: string[];
}

const YEAR_MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const URL = /^https?:\/\/\S+$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isTodo(value: unknown): value is typeof TODO {
  return value === TODO;
}

class Checker {
  readonly errors: string[] = [];
  readonly todos: string[] = [];

  text(value: string, at: string) {
    if (isTodo(value)) this.todos.push(at);
    else if (value.trim() === '') this.errors.push(`${at}: 비어 있습니다`);
  }

  pattern(value: string, at: string, pattern: RegExp, label: string) {
    if (isTodo(value)) this.todos.push(at);
    else if (!pattern.test(value)) {
      this.errors.push(`${at}: ${label} 형식이 아닙니다 (받은 값: ${value})`);
    }
  }

  period({ start, end }: Period, at: string) {
    this.pattern(start, `${at}.start`, YEAR_MONTH, 'YYYY-MM');
    if (end === undefined) return;
    this.pattern(end, `${at}.end`, YEAR_MONTH, 'YYYY-MM');
    if (!isTodo(start) && !isTodo(end) && end < start) {
      this.errors.push(`${at}: end가 start보다 앞섭니다`);
    }
  }

  /** 비어 있지 않은 문자열 목록 (빈 목록도 에러) */
  texts(values: readonly string[], at: string) {
    if (values.length === 0) this.errors.push(`${at}: 비어 있습니다`);
    values.forEach((value, index) => this.text(value, `${at}[${index}]`));
  }

  /** inner가 outer 안에 있는지. outer가 진행 중이면 끝은 열려 있다 */
  within(inner: Period, outer: Period, at: string) {
    const values = [inner.start, inner.end, outer.start, outer.end];
    if (values.some((value) => value !== undefined && isTodo(value))) return;
    const startsBefore = inner.start < outer.start;
    const endsAfter =
      outer.end !== undefined &&
      (inner.end === undefined || inner.end > outer.end);
    if (startsBefore || endsAfter) {
      this.errors.push(`${at}: 회사 기간 밖입니다`);
    }
  }

  links(links: readonly ResumeLink[], at: string) {
    links.forEach((link, index) => {
      this.text(link.label, `${at}[${index}].label`);
      this.pattern(link.url, `${at}[${index}].url`, URL, 'http(s) URL');
    });
  }
}

export function validateResume(resume: Resume): ResumeValidation {
  const check = new Checker();
  const { profile, intro, timeline, skills, education, certifications } =
    resume;

  check.text(profile.name, 'profile.name');
  check.text(profile.nickname, 'profile.nickname');
  check.text(profile.jobTitle, 'profile.jobTitle');
  check.text(profile.tagline, 'profile.tagline');
  check.text(profile.subline, 'profile.subline');
  check.text(profile.contactMessage, 'profile.contactMessage');
  check.pattern(profile.email, 'profile.email', EMAIL, '이메일');
  check.links(profile.links, 'profile.links');

  intro.forEach((paragraph, index) => {
    const at = `intro[${index}]`;
    if (typeof paragraph === 'string') {
      check.text(paragraph, at);
      return;
    }
    if (paragraph.length === 0) check.errors.push(`${at}: 비어 있습니다`);
    paragraph.forEach((segment, segmentIndex) => {
      const segmentAt = `${at}[${segmentIndex}]`;
      if (typeof segment === 'string') {
        check.text(segment, segmentAt);
        return;
      }
      check.text(segment.text, `${segmentAt}.text`);
      check.text(segment.note, `${segmentAt}.note`);
    });
  });

  const timelineIds = new Set<string>();
  timeline.forEach((item, index) => {
    const at = `timeline[${index}]`;
    if (timelineIds.has(item.id))
      check.errors.push(`${at}: id "${item.id}"가 중복됩니다`);
    timelineIds.add(item.id);

    check.text(item.name, `${at}.name`);
    check.text(item.role, `${at}.role`);
    check.period(item.period, `${at}.period`);
    check.text(item.summary, `${at}.summary`);
    check.links(item.links, `${at}.links`);
    if (item.lane === 'company') {
      item.achievements.forEach((achievement, i) =>
        check.text(achievement, `${at}.achievements[${i}]`),
      );
      check.text(item.official.company, `${at}.official.company`);
      check.text(item.official.department, `${at}.official.department`);
      check.text(item.official.title, `${at}.official.title`);
      item.projects.forEach((project, i) => {
        const projectAt = `${at}.projects[${i}]`;
        check.text(project.name, `${projectAt}.name`);
        check.period(project.period, `${projectAt}.period`);
        check.within(project.period, item.period, `${projectAt}.period`);
        check.text(project.summary, `${projectAt}.summary`);
        check.texts(project.details, `${projectAt}.details`);
        check.texts(project.tags, `${projectAt}.tags`);
        check.text(project.slug, `${projectAt}.slug`);
      });
    } else {
      // 타입은 막지만, 타입 검사를 우회한 데이터도 실행 시점에 잡는다
      for (const key of ['achievements', 'official', 'projects'] as const) {
        if (key in item) {
          check.errors.push(`${at}.${key}: 회사 레인에만 씁니다`);
        }
      }
    }
  });

  skills.forEach((skill, index) => {
    const at = `skills[${index}]`;
    check.text(skill.name, `${at}.name`);
    if (!SKILL_CATEGORIES.includes(skill.category)) {
      check.errors.push(`${at}.category: 알 수 없는 분류 "${skill.category}"`);
    }
  });

  education.forEach((item, index) => {
    const at = `education[${index}]`;
    check.text(item.school, `${at}.school`);
    check.text(item.major, `${at}.major`);
    check.text(item.degree, `${at}.degree`);
    check.period(item.period, `${at}.period`);
  });

  certifications.forEach((item, index) => {
    const at = `certifications[${index}]`;
    check.text(item.name, `${at}.name`);
    check.text(item.issuer, `${at}.issuer`);
    check.pattern(item.date, `${at}.date`, YEAR_MONTH, 'YYYY-MM');
  });

  if (check.errors.length > 0) {
    throw new Error(
      `[content/resume] 이력서 데이터 형식 오류 ${check.errors.length}건\n- ${check.errors.join('\n- ')}`,
    );
  }

  return { resume, todos: check.todos };
}

/** 프로젝트 글의 timelineId가 타임라인에 있는지 (초안 포함 모든 글) */
export function validateProjectTimelineIds(
  projects: readonly { slug: string; timelineId: string }[],
  timelineIds: ReadonlySet<string>,
) {
  const missing = projects.filter(
    (project) => !timelineIds.has(project.timelineId),
  );
  if (missing.length > 0) {
    throw new Error(
      `[content/projects] 타임라인에 없는 timelineId: ${missing
        .map((project) => `${project.slug}.mdx → "${project.timelineId}"`)
        .join(', ')}`,
    );
  }
}

/**
 * 회사 프로젝트와 글이 하나씩 짝인지: slug가 있는 글이고 그 글이 같은 회사를 timelineId로 가리키는지,
 * 회사를 가리키는 글은 모두 그 회사의 프로젝트가 slug로 가리키는지.
 * 초안을 뺀 목록으로 검사하면 초안 글을 가리키는 slug가 없는 글로 잡히므로, 초안 포함 모든 글을 넘긴다
 */
export function validateCareerProjectSlugs(
  timeline: readonly TimelineItem[],
  projects: readonly { slug: string; timelineId: string }[],
) {
  const bySlug = new Map(projects.map((project) => [project.slug, project]));
  const errors: string[] = [];
  const linked = new Set<string>();
  timeline.forEach((item) => {
    if (item.lane !== 'company') return;
    item.projects.forEach((project) => {
      linked.add(project.slug);
      const article = bySlug.get(project.slug);
      if (!article) {
        errors.push(`${item.id} → "${project.slug}": 없는 글`);
      } else if (article.timelineId !== item.id) {
        errors.push(
          `${item.id} → "${project.slug}": 글의 timelineId가 "${article.timelineId}"`,
        );
      }
    });
  });
  const companyIds = new Set(
    timeline.filter((item) => item.lane === 'company').map((item) => item.id),
  );
  projects.forEach((article) => {
    if (companyIds.has(article.timelineId) && !linked.has(article.slug)) {
      errors.push(
        `"${article.slug}" → ${article.timelineId}: 회사 프로젝트가 가리키지 않는 글`,
      );
    }
  });
  if (errors.length > 0) {
    throw new Error(
      `[content/resume] 회사 프로젝트의 글 연결 오류\n- ${errors.join('\n- ')}`,
    );
  }
}
