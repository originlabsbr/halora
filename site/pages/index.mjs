import { startPages } from './start.mjs';
import { tokensPage } from './tokens.mjs';
import { componentsA } from './components-a.mjs';
import { componentsB } from './components-b.mjs';
import { behaviorPages } from './behaviors.mjs';
import { projectPages } from './project.mjs';
import { formPages } from './forms.mjs';
import { feedbackPages } from './feedback.mjs';
import { navigationPages } from './navigation.mjs';
import { dataPages } from './data.mjs';
import { mediaLayoutPages } from './media-layout.mjs';
import { marketingPages } from './marketing.mjs';
import { themingPage } from './theming.mjs';
import { upgradePage } from './upgrade.mjs';

export const docPages = (ctx) => [
  ...startPages(ctx),
  ...themingPage(ctx),
  ...upgradePage(ctx),
  tokensPage(ctx),
  ...componentsA(ctx),
  ...componentsB(ctx),
  ...formPages(ctx),
  ...feedbackPages(ctx),
  ...navigationPages(ctx),
  ...dataPages(ctx),
  ...mediaLayoutPages(ctx),
  ...marketingPages(ctx),
  ...behaviorPages(ctx),
  ...projectPages(ctx),
];
