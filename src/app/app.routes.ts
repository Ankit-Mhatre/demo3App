import { Routes } from '@angular/router';
import { Demo } from './appComponents/demo/demo';
import { Demo2 } from './appComponents/demo2/demo2';
import { Home } from './appComponents/home/home';
import { Practice } from './appComponents/practice/practice';

export const routes: Routes = [
    {path:'', component:Home, title:'Home'},
    {path:'practice', component:Practice, title:'Practice'},
    {path:'demo', component:Demo},
    {path:'demo2', component:Demo2}
];
