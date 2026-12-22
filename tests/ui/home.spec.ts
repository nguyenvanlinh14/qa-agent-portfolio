import { test, expect } from '../fixtures';
import { AVAILABILITY, REPORT_THEME_KEY, SITE_THEME_KEY, BLUEPRINT_STYLE, GITHUB_PROFILE_URL, ISO_LAYERS, LANE_NAMES, LINKEDIN_PROFILE_URL, DEMO_FIXED_FIGURES, DEMO_STAT_LABELS, DEMO_STATS_NOTE, PROJECT_ONLY_DETAILS, WORKFLOW_NAMES, loadContributions } from '../data';

const contributions = loadContributions();

test.describe('Portfolio home', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('@smoke hero title is visible', async ({ homePage }) => {
    await expect(homePage.heroTitle).toBeVisible();
    await expect(homePage.heroTitle).toContainText('Agents write the tests');
  });

  test('@smoke eyebrow names the specialty', async ({ homePage }) => {
    await expect(homePage.eyebrow).toContainText('QA Automation');
  });

  test('@regression eyebrow states the years of experience', async ({ homePage }) => {
    await expect(homePage.eyebrow).toContainText('5+ yrs');
  });

  test('@regression footer links to the LinkedIn profile', async ({ homePage }) => {
    await expect(homePage.footerLinkedIn).toHaveAttribute('href', LINKEDIN_PROFILE_URL);
  });

  test('@smoke report CTA points to the live report', async ({ homePage }) => {
    await expect(homePage.reportCta).toHaveAttribute('href', 'report/');
  });

  test('@smoke demo CTA points to the demo app', async ({ homePage }) => {
    await expect(homePage.demoCta).toHaveAttribute('href', 'demo/');
  });

  test('@smoke repo CTA points to the GitHub repository', async ({ homePage }) => {
    await expect(homePage.repoCta).toHaveAttribute('href', /github\.com\/nguyenvanlinh14\/qa-agent-portfolio/);
  });

  test('@smoke at least 8 lesson cards are listed', async ({ homePage }) => {
    expect(await homePage.lessonCards.count()).toBeGreaterThanOrEqual(8);
  });

  test('@smoke agent workflow section shows the three workflows and links to the case study', async ({ page, homePage }) => {
    await expect(homePage.workflowHeading).toBeVisible();
    await expect(homePage.workflows).toHaveCount(WORKFLOW_NAMES.length);
    for (const name of WORKFLOW_NAMES) await expect(homePage.workflow(name)).toBeVisible();
    await expect(homePage.caseStudyCta).toHaveAttribute('href', 'case-study.html');
    await homePage.caseStudyCta.click();
    await expect(page).toHaveURL(/\/case-study\.html$/);
  });

  test('@regression each workflow has a QC lane and an Agent lane', async ({ homePage }) => {
    for (const name of WORKFLOW_NAMES) {
      const card = homePage.workflow(name);
      await expect(homePage.lane(card, LANE_NAMES.qc)).toHaveCount(1);
      await expect(homePage.lane(card, LANE_NAMES.agent)).toHaveCount(1);
      await expect(card.getByRole('listitem')).not.toHaveCount(0);
    }
  });

  test('@regression workflow stats show the demo figures under their labels', async ({ homePage }) => {
    await expect(homePage.workflowStats).toBeVisible();
    for (const label of [DEMO_STAT_LABELS.total, DEMO_STAT_LABELS.demo, DEMO_STAT_LABELS.api]) {
      await expect(homePage.workflowStat(label).locator('[data-count]')).toHaveAttribute('data-count', /^\d+$/);
    }
    for (const { label, value } of DEMO_FIXED_FIGURES) {
      await expect(homePage.workflowStat(label)).toContainText(value);
    }
  });

  test('@regression workflow stats say they were measured on the demo', async ({ homePage }) => {
    await expect(homePage.workflowStatsNote).toHaveText(DEMO_STATS_NOTE);
  });

  test('@regression workflow smoke and regression counts add up to the total', async ({ homePage }) => {
    // data-count holds the final value (the visible text counts up from 0); used only to build the expected total.
    const [smoke = Number.NaN, regression = Number.NaN] = await homePage.workflowStat(DEMO_STAT_LABELS.tags).locator('[data-count]').evaluateAll((els) => els.map((el) => Number(el.getAttribute('data-count'))));
    await expect(homePage.workflowStat(DEMO_STAT_LABELS.total).locator('[data-count]')).toHaveAttribute('data-count', String(smoke + regression));
  });

  test('@regression workflow section no longer publishes client project figures', async ({ homePage }) => {
    await expect(homePage.workflowSection).toBeVisible();
    for (const detail of PROJECT_ONLY_DETAILS) {
      await expect(homePage.workflowSection).not.toContainText(detail);
    }
  });

  test('@regression nav links to the workflow section', async ({ homePage }) => {
    await expect(homePage.navWorkflowLink).toHaveAttribute('href', '#workflow');
  });

  test('@regression workflows sit side by side on desktop', async ({ homePage }) => {
    await expect(homePage.workflows.first()).toBeVisible();
    expect(new Set(await homePage.workflowTops()).size).toBe(1);
  });

  test('@regression stats block is visible', async ({ homePage }) => {
    await expect(homePage.stats).toBeVisible();
  });

  test('@regression pipeline is visible', async ({ homePage }) => {
    await expect(homePage.pipeline).toBeVisible();
  });

  test('@regression open source block is visible', async ({ homePage }) => {
    await expect(homePage.ossBlock).toBeVisible();
  });

  test('@smoke open-source contributions are listed with their stage', async ({ homePage }) => {
    await expect(homePage.contributionCards.first()).toBeVisible();
    for (const card of await homePage.contributionCards.all()) {
      await expect(homePage.contributionLink(card, 'Issue')).toHaveAttribute(
        'href',
        /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/issues\/\d+$/,
      );
      await expect(homePage.contributionTrackSteps(card)).toHaveCount(4);
    }
  });

  test('@regression a contribution shows its Run link only when it has evidence', async ({ homePage }) => {
    for (const c of contributions) {
      const run = homePage.contributionLink(homePage.contributionCard(c.repo, c.issue), 'Run');
      if (c.links.evidence) await expect(run).toHaveAttribute('href', c.links.evidence);
      else await expect(run).toHaveCount(0);
    }
  });

  test('@smoke services section links to the CV', async ({ page, homePage }) => {
    await expect(homePage.workCta).toHaveAttribute('href', 'cv.html');
    await homePage.workCta.click();
    await expect(page).toHaveURL(/\/cv\.html$/);
  });

  test('@regression services offers four tiles, each with an evidence link into the repo', async ({ homePage }) => {
    await expect(homePage.serviceTiles).toHaveCount(4);
    for (const tile of await homePage.serviceTiles.all()) {
      await expect(tile.getByRole('link').first()).toHaveAttribute(
        'href',
        /^https:\/\/github\.com\/nguyenvanlinh14\/qa-agent-portfolio\/(tree|blob)\/main\//,
      );
    }
  });

  test('@regression services states the part-time availability', async ({ homePage }) => {
    await expect(homePage.availability).toContainText(AVAILABILITY);
  });

  test('@smoke hire button points to the LinkedIn profile', async ({ homePage }) => {
    await expect(homePage.hireCta).toHaveAttribute('href', LINKEDIN_PROFILE_URL);
  });

  test('@regression services GitHub button points to the profile', async ({ homePage }) => {
    await expect(homePage.githubCta).toHaveAttribute('href', GITHUB_PROFILE_URL);
  });

  test('@regression theme toggle flips html[data-theme]', async ({ page, homePage }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await homePage.themeToggle.click();
    await expect(homePage.html).toHaveAttribute('data-theme', 'light');
    await homePage.themeToggle.click();
    await expect(homePage.html).toHaveAttribute('data-theme', 'dark');
  });

  test('@regression theme toggle keeps the Playwright report theme key untouched', async ({ page, homePage }) => {
    await homePage.themeToggle.click();
    await expect.poll(() => page.evaluate((k) => localStorage.getItem(k), SITE_THEME_KEY)).not.toBeNull();
    await expect.poll(() => page.evaluate((k) => localStorage.getItem(k), REPORT_THEME_KEY)).toBeNull();
  });

  test('@regression a legacy dark/light value is moved off the report theme key', async ({ page, homePage }) => {
    await page.evaluate((k) => localStorage.setItem(k, 'dark'), REPORT_THEME_KEY);
    await homePage.goto();
    await expect(homePage.html).toHaveAttribute('data-theme', 'dark');
    await expect.poll(() => page.evaluate((k) => localStorage.getItem(k), REPORT_THEME_KEY)).toBeNull();
  });
});

test.describe('Portfolio home on a phone', () => {
  test('@regression workflows stack vertically at 375px', async ({ page, homePage }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await homePage.goto();
    await expect(homePage.workflows.first()).toBeVisible();
    expect(new Set(await homePage.workflowTops()).size).toBe(WORKFLOW_NAMES.length);
    expect(await homePage.hasHorizontalOverflow()).toBe(false);
  });

  test('@regression has no horizontal overflow at 375px', async ({ page, homePage }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await homePage.goto();
    await expect(homePage.heroTitle).toBeVisible();
    expect(await homePage.hasHorizontalOverflow()).toBe(false);
  });
});

test.describe('Portfolio home: hero particles', () => {
  test('@regression particles canvas is decorative and ignores the pointer', async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.particles).toHaveAttribute('aria-hidden', 'true');
    await expect(homePage.particles).toHaveCSS('pointer-events', 'none');
  });

  test('@regression particles canvas is sized to the hero', async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.hero).toBeVisible();
    await expect.poll(() => homePage.particlesFitHero()).toBe(true);
  });

  test('@regression particles animate while motion is allowed', async ({ homePage }) => {
    await homePage.goto();
    await expect.poll(async () => (await homePage.particlesState())?.frames ?? 0).toBeGreaterThan(3);
    expect(await homePage.particlesState()).toMatchObject({ running: true, mode: 'live' });
  });

  test('@regression with reduced motion particles draw one static frame and run no loop', async ({ page, homePage }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await homePage.goto();
    await expect.poll(() => homePage.particlesState()).toMatchObject({ running: false, mode: 'static', frames: 0 });
  });

  test('@regression the static particle frame has painted pixels', async ({ page, homePage }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await homePage.goto();
    await expect.poll(() => homePage.particlesPaintedPixels()).toBeGreaterThan(0);
  });

  test('@regression the static particle frame is identical on every load', async ({ page, homePage }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await homePage.goto();
    await expect.poll(() => homePage.particlesPaintedPixels()).toBeGreaterThan(0);
    const first = await homePage.particlesBitmap();
    await page.reload();
    await expect.poll(() => homePage.particlesPaintedPixels()).toBeGreaterThan(0);
    expect(await homePage.particlesBitmap() === first, 'canvas bitmaps differ between loads').toBe(true);
  });
});

test.describe('Portfolio home: framework isometric stack', () => {
  test('@regression framework shows an isometric stack with four layers', async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.isoStack).toBeVisible();
    await expect(homePage.isoLayers).toHaveCount(ISO_LAYERS.length);
    for (const name of ISO_LAYERS) await expect(homePage.isoLayer(name)).toHaveCount(1);
  });

  test('@regression the stack separates into its exploded view on scroll-in', async ({ homePage }) => {
    await homePage.goto();
    await homePage.isoStack.scrollIntoViewIfNeeded();
    await expect(homePage.isoStack).toHaveClass(/\bin\b/);
  });

  test('@regression with reduced motion the stack is a static exploded view', async ({ page, homePage }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await homePage.goto();
    await homePage.isoStack.scrollIntoViewIfNeeded();
    await expect(homePage.isoStack).not.toHaveClass(/iso-pre/);
    await expect(homePage.isoPackets.first()).toHaveCSS('animation-name', 'none');
  });
});

test.describe('Portfolio home: blueprint workflow', () => {
  test('@regression workflow section has the blueprint style', async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.workflowSection).toHaveAttribute('data-style', BLUEPRINT_STYLE);
    await expect(homePage.blueprintPanel).toBeVisible();
  });

  test('@regression blueprint strokes are drawn in once the swimlane scrolls into view', async ({ homePage }) => {
    await homePage.goto();
    await homePage.blueprintPanel.scrollIntoViewIfNeeded();
    await expect(homePage.blueprintStrokes.first()).toHaveCSS('stroke-dashoffset', '0px');
  });

  test('@regression with reduced motion the blueprint is fully drawn from the start', async ({ page, homePage }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await homePage.goto();
    await expect(homePage.blueprintPanel).not.toHaveClass(/bp-pre/);
    await expect(homePage.blueprintStrokes.first()).toHaveCSS('animation-name', 'none');
  });

  test('@regression watch-it-run section links to the live run, k6 dashboards and bug evidence', async ({ homePage }) => {
    await homePage.goto();
    await expect(homePage.observeSection.getByRole('heading', { name: 'Watch it run' })).toBeVisible();
    for (const href of ['live/', 'perf/', 'evidence/']) await expect(homePage.observeLink(href)).toBeVisible();
  });
});
