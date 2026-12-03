import { Routes } from '@angular/router';
import { Home } from './home/home';
import { MlyFaves } from './mly-faves/mly-faves';
import { EleeFaves } from './elee-faves/elee-faves';
import { TsteeleFaves } from './tsteele-faves/tsteele-faves';
import { KdemottFaves } from './tsteele-faves/tsteele-faves';
import { JebashelFaves } from './tsteele-faves/tsteele-faves';
import { EgaritaluisFaves } from './tsteele-faves/tsteele-faves';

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
];
