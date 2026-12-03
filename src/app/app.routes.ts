import { Routes } from '@angular/router';
import { Home } from './home/home';
import { KdemottFaves } from './kdemott-faves/kdemott-faves';

export const routes: Routes = [
    {
        path: '',
        component: Home,
    },
    {
        path: 'kdemott',
        component: KdemottFaves,
    },
];
