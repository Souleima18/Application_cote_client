import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { ConferenceList } from './features/conference/conference-list/conference-list';
import { NotFound } from './core/not-found/not-found';
export const routes: Routes = [
    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'home',component:Home},
   // {path:'conferences',component:ConferenceList},
   {path:'conferences',loadChildren:() => import('./features/conference/conference.routes').then(m => m.confRoutes)},
   
   {loadComponent:() => import('./core/not-found/not-found').then(m => m.NotFound),path:'not-found'},
    {path:'**',component:Home},
];
