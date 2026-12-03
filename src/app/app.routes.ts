import { Routes } from '@angular/router';
import { Home } from './home/home';
import { EleeFaves } from './elee-faves/elee-faves';
import { TsteeleFaves } from './tsteele-faves/tsteele-faves';

export const routes: Routes = [
    {
        path: '',
        component: Home,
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
];
