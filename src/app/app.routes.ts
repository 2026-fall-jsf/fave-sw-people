import { Routes } from '@angular/router';
import { Home } from './home/home';
import { KdemottFaves } from './kdemott-faves/kdemott-faves';
import { JebashelFaves } from './jebashel-faves/jebashel-faves';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'kdemott',
        component: KdemottFaves,
    },
    {
        path: 'jebashel',
        component: JebashelFaves,
    },
];
