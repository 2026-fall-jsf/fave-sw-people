import { Routes } from '@angular/router';
import { Home } from './home/home';
import { JebashelFaves } from './jebashel-faves/jebashel-faves';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'jebashel',
        component: JebashelFaves,
    },
];
