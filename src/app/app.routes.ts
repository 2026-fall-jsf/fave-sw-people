import { Routes } from '@angular/router';
import { Home } from './home/home';
import { TsteeleFaves } from './tsteele-faves/tsteele-faves';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'tsteele',
        component: TsteeleFaves,
    },
    // {
    //     path: 'jbashel',
    //     component: 0,
    // },
    // {
    //     path: 'kdemott',
    //     component: 0,
    // },
    // {
    //     path: 'egaritaluis',
    //     component: 0,
    // },
    // {
    //     path: 'egondur',
    //     component: 0,
    // },
    // {
    //     path: 'skandrykinski',
    //     component: 0,
    // },
    // {
    //     path: 'elee',
    //     component: 0,
    // },
    // {
    //     path: 'mly',
    //     component: 0,
    // },
    // {
    //     path: 'tsteele',
    //     component: 0,
    // },
];
