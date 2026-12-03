import { Routes } from '@angular/router';
import { Home } from './home/home';
import { MlyFaves } from './mly-faves/mly-faves';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },

    {
        path: 'mly',
        component: MlyFaves,
    },
];
