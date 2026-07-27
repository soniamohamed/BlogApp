import { Routes } from '@angular/router';
import { Blog } from './pages/blog/blog';
import { BlogDetailsComponent } from './pages/blog-details/blog-details';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
     {
    path:'',
    redirectTo:'home',
    pathMatch:'full'},
    {
        path:'home',component:Home ,title:'Route | Home Page' 
    
    },
  {
    path: 'blog',
    component: Blog ,title:'Route | Blog Page' 
  },
  {
    path:'blog/:id',
    component: BlogDetailsComponent ,title:'Route | Blog Details Page' 
  },
  {
    path: '**',
     component: NotFound ,title:'Route | Not Found Page' 
  }
];
