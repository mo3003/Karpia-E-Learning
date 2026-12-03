import { Routes } from '@angular/router';
import { Login } from './modules/admin/login/login';

export const routes: Routes = [
    { 
        path: 'admin/login',
        component: Login
    },
    {
        path: '**',
        redirectTo: 'admin/login'
    }
];
