import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CvPage extends BasePage {
  readonly path = '/cv.html';

  readonly cv: Locator;
  readonly summary: Locator;
  readonly availability: Locator;
  readonly profile: Locator;
  readonly experience: Locator;
  readonly roles: Locator;
  readonly engagements: Locator;
  readonly skills: Locator;
  readonly education: Locator;
  readonly certifications: Locator;
  readonly openSource: Locator;
  readonly contact: Locator;
  readonly printButton: Locator;
  readonly caseStudyLink: Locator;
  /** mailto: / tel: links have no role-based locator; the href prefix is the only way to find them. */
  readonly emailOrPhoneLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.cv = page.getByTestId('cv');
    this.summary = page.getByTestId('cv-summary');
    this.availability = page.getByTestId('cv-availability');
    this.profile = page.getByTestId('cv-profile');
    this.experience = page.getByTestId('cv-experience');
    this.roles = page.getByTestId('cv-role');
    this.engagements = page.getByTestId('cv-engagement');
    this.skills = page.getByTestId('cv-skills');
    this.education = page.getByTestId('cv-education');
    this.certifications = page.getByTestId('cv-certifications');
    this.openSource = page.getByTestId('cv-oss');
    this.contact = page.getByTestId('cv-contact');
    this.caseStudyLink = this.experience.getByRole('link', { name: /case study/i });
    this.printButton = page.getByRole('button', { name: 'Download PDF' });
    this.emailOrPhoneLinks = page.locator('a[href^="mailto:" i], a[href^="tel:" i]');
  }

  /** Renders the page the way the print dialog / "Save as PDF" does, with the screen in the dark theme. */
  async emulatePrint(): Promise<void> {
    await this.page.emulateMedia({ media: 'print', colorScheme: 'dark' });
  }

  /** A link in the CV header by its accessible name (the LinkedIn / GitHub profile links). */
  profileLink(name: string | RegExp): Locator {
    return this.profile.getByRole('link', { name });
  }

  /** The role block whose text mentions every given name, e.g. both companies of the merged role. */
  roleMentioning(...names: string[]): Locator {
    return names.reduce((roles, name) => roles.filter({ hasText: name }), this.roles);
  }

  /** A freelance engagement by its client name, e.g. "Workout Tracking". */
  engagement(name: string): Locator {
    return this.engagements.filter({ hasText: name });
  }

  skill(name: string): Locator {
    return this.skills.getByRole('listitem').filter({ hasText: name });
  }
}
