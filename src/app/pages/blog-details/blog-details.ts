import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Post } from '../../models/post';
import { posts } from '../../data/posts-data';


@Component({
  selector: 'app-blog-details',
  imports: [RouterLink],
  templateUrl: './blog-details.html',
  styleUrl: './blog-details.css'
})
export class BlogDetailsComponent {

  private activatedRoute = inject(ActivatedRoute);

  posts: Post[]=posts;

  blogId = Number(
    this.activatedRoute.snapshot.paramMap.get('id')
  );

  selectedPost = this.posts.find(
    post => post.id === this.blogId
  );
}