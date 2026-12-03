import { Routes } from '@angular/router';
import { Home } from './home/home';
import { EleeFaves } from './elee-faves/elee-faves';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'elee',
        component: EleeFaves,
    },
];
