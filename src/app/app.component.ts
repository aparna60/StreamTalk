// app.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockPostsService } from './mock-posts.service';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  posts: any[] = [];
  meta: any;
  totalPages: number = 0;
  currentPage: number = 1;
  loading: boolean = false;
  itemsPerPage: number = 5;
  itemsPerPageOptions: number[] = [5, 10, 15];
  showComments: { [key: number]: boolean } = {};

  constructor(private mockPostsService: MockPostsService) {}

  ngOnInit() {
    this.fetchPosts(1);
  }

  fetchPosts(page: number) {
    this.loading = true;
    this.mockPostsService.fetchPosts(page).subscribe((res) => {
      const startIndex = (page - 1) * this.itemsPerPage;
      const endIndex = startIndex + this.itemsPerPage;
      this.posts = res.data.slice(startIndex, endIndex);

      this.meta = {
        ...res.meta,
        perPage: this.itemsPerPage,
        page: page,
        total: res.meta.total,
      };

      this.totalPages = Math.ceil(this.meta.total / this.itemsPerPage);
      this.currentPage = page;
      this.loading = false;
    });
  }

  goToPage(page: number) {
    if (page > 0 && page <= this.totalPages && page !== this.currentPage) {
      this.fetchPosts(page);
    }
  }

  onItemsPerPageChange() {
    this.fetchPosts(1);
  }

  toggleComments(postId: number) {
    this.showComments[postId] = !this.showComments[postId];
  }

  getPageNumbers(maxVisiblePages: number = 3): number[] {
    const pages: number[] = [];
    let startPage = Math.max(
      1,
      this.currentPage - Math.floor(maxVisiblePages / 2)
    );
    let endPage = startPage + maxVisiblePages - 1;

    if (endPage > this.totalPages) {
      endPage = this.totalPages;
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  }

  getSafeAvatarUrl(avatarUrl: string | undefined): string {
    // List of known invalid patterns from your mock data
    const invalidPatterns = ['random1', 'picsum.photos1'];

    // Check if URL is valid
    const isValidUrl =
      avatarUrl &&
      !invalidPatterns.some((pattern) => avatarUrl.includes(pattern));

    // Return valid URL or fallback
    return isValidUrl ? avatarUrl : this.getDefaultAvatar();
  }

  private getDefaultAvatar(): string {
    // Try assets path first
    const assetsPath = 'assets/images/default-avatar.png';

    // Fallback to base64 if still not found
    const base64Avatar = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...'; // shortened

    // Return the most reliable option
    return assetsPath;
    // If still getting 404, use: return base64Avatar;
  }

  handleImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = this.getDefaultAvatar();
    img.onerror = null; // Prevent infinite loop
  }
}

// fetchPosts(page: number) {
//   this.http.get<any>('https://api.example.com/posts?page=' + page).subscribe(res => {
//     this.posts = res.data;
//     this.meta = res.meta;
//     this.totalPages = Math.ceil(this.meta.total / this.meta.perPage);
//   });
// }
