import { startPages } from './start.mjs';
import { tokensPage } from './tokens.mjs';
import { componentsA } from './components-a.mjs';
import { componentsB } from './components-b.mjs';
import { behaviorPages } from './behaviors.mjs';
import { projectPages } from './project.mjs';

export const docPages = (ctx) => [...startPages(ctx), tokensPage(ctx), ...componentsA(ctx), ...componentsB(ctx), ...behaviorPages(ctx), ...projectPages(ctx)];
