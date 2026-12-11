import { Routes } from '@angular/router';
import { Home } from './home/home';
import { MlyFaves } from './mly-faves/mly-faves';
import { EleeFaves } from './elee-faves/elee-faves';
import { TsteeleFaves } from './tsteele-faves/tsteele-faves';
import { KdemottFaves } from './kdemott-faves/kdemott-faves';
import { JebashelFaves } from './jebashel-faves/jebashel-faves';
import { EgaritaluisFaves } from './egaritaluis-faves/egaritaluis-faves';
import { SkandrykinskiFaves } from './skandrykinski-faves/skandrykinski-faves';
import { EgondurFaves } from './egondur-faves/egondur-faves';

export const routes: Routes = [
  
  {
    path: '',
    component: Home,
  },
  {
    path: 'mly',
    component: MlyFaves,
  },
  {
    path: 'elee',
    component: EleeFaves,
  },
  {
    path: 'kdemott',
    component: KdemottFaves,
  },
  {
    path: 'jebashel',
    component: JebashelFaves,
  },
  {
    path: 'tsteele',
    component: TsteeleFaves,
  },
  {
    path: 'egarita',
    component: EgaritaluisFaves,
  },
  {
    path: 'skandrykinski',
    component: SkandrykinskiFaves,
  },
  {
    path: 'egondur',
    component: EgondurFaves,
  }
];
