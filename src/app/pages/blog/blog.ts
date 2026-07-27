import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { posts } from '../../data/posts-data';
import { categories } from '../../data/categories-data';
import { Post } from '../../models/post';
import { Category } from '../../models/category';

@Component({
  selector: 'app-blog',
  imports: [
    FormsModule,
    RouterLink
  ],
  templateUrl: './blog.html',
  styleUrl: './blog.css'
})
export class Blog {

  // كل التدوينات
  posts: Post[] = posts;

  // كل التصنيفات
  categories: Category[] = categories;

  // النص المكتوب داخل البحث
  searchText: string = '';

  // التصنيف المختار
  selectedCategory: string = 'الكل';

  // الصفحة الحالية
  currentPage: number = 1;

  // عدد التدوينات في كل صفحة
  postsPerPage: number = 6;

  // طريقة العرض
  viewMode: 'grid' | 'list' = 'grid';


  // البحث والفلترة
  get filteredPosts(): Post[] {

    return this.posts.filter((post: Post) => {

      const searchValue = this.searchText
        .trim()
        .toLowerCase();

      const matchesSearch =
        post.title.toLowerCase().includes(searchValue) ||
        post.excerpt.toLowerCase().includes(searchValue) ||
        post.category.toLowerCase().includes(searchValue);

      const matchesCategory =
        this.selectedCategory === 'الكل' ||
        post.category === this.selectedCategory;

      return matchesSearch && matchesCategory;

    });

  }


  // التدوينات التي تظهر في الصفحة الحالية
  get paginatedPosts(): Post[] {

    const startIndex =
      (this.currentPage - 1) * this.postsPerPage;

    const endIndex =
      startIndex + this.postsPerPage;

    return this.filteredPosts.slice(
      startIndex,
      endIndex
    );

  }


  // عدد الصفحات
  get totalPages(): number {

    return Math.ceil(
      this.filteredPosts.length / this.postsPerPage
    );

  }


  // أرقام الصفحات
  get pageNumbers(): number[] {

    return Array.from(
      { length: this.totalPages },
      (_, index) => index + 1
    );

  }


  // اختيار التصنيف
  selectCategory(categoryName: string): void {

    this.selectedCategory = categoryName;

    this.currentPage = 1;

  }


  // عند الكتابة في البحث
  onSearchChange(): void {

    this.currentPage = 1;

  }


  // الانتقال لصفحة محددة
  changePage(pageNumber: number): void {

    this.currentPage = pageNumber;

  }


  // الصفحة السابقة
  previousPage(): void {

    if (this.currentPage > 1) {

      this.currentPage--;

    }

  }


  // الصفحة التالية
  nextPage(): void {

    if (this.currentPage < this.totalPages) {

      this.currentPage++;

    }

  }


  // تغيير طريقة العرض
  changeView(mode: 'grid' | 'list'): void {

    this.viewMode = mode;

  }

}