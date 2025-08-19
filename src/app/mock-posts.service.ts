// mock-posts.service.ts
import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MockPostsService {
  private mockResponse = {
    data: [
      {
        id: 1,
        title: 'RxJS Basics',
        active: true,
        author: {
          id: 10,
          name: 'Alice',
          avatarUrl:
            'https://fastly.picsum.photos/id/16/2500/1667.jpg?hmac=uAkZwYc5phCRNFTrV_prJ_0rP0EdwJaZ4ctje2bY7aE',
        },
        createdAt: '2025-08-15T10:20:00Z',
        updatedAt: '2025-08-16T14:05:00Z',
        comments: [
          {
            id: 101,
            postId: 1,
            user: { id: 21, name: 'John Doe' },
            text: 'Great explanation!',
            likes: 3,
            createdAt: '2025-08-15T11:00:00Z',
          },
          {
            id: 102,
            postId: 1,
            user: { id: 22, name: 'Jane Smith' },
            text: 'Could use more examples',
            likes: 0,
            createdAt: '2025-08-15T11:05:00Z',
          },
        ],
      },
      {
        id: 2,
        title: 'Understanding Observables',
        active: true,
        author: {
          id: 11,
          name: 'Bob',
          avatarUrl:
            'https://fastly.picsum.photos/id/29/4000/2670.jpg?hmac=rCbRAl24FzrSzwlR5tL-Aqzyu5tX_PA95VJtnUXegGU',
        },
        createdAt: '2025-08-12T09:45:00Z',
        updatedAt: '2025-08-15T08:10:00Z',
        comments: [
          {
            id: 201,
            postId: 2,
            user: { id: 23, name: 'Charlie' },
            text: 'Crystal clear!',
            likes: 6,
            createdAt: '2025-08-12T10:00:00Z',
          },
        ],
      },
      {
        id: 3,
        title: 'Subjects and Multicasting',
        active: false,
        author: {
          id: 12,
          name: 'Charlie',
          avatarUrl:
            'https://fastly.picsum.photos/id/12/2500/1667.jpg?hmac=Pe3284luVre9ZqNzv1jMFpLihFI6lwq7TPgMSsNXw2w',
        },
        createdAt: '2025-08-10T14:30:00Z',
        updatedAt: '2025-08-11T09:00:00Z',
        comments: [
          {
            id: 301,
            postId: 3,
            user: { id: 24, name: 'Emily' },
            text: 'Subjects always confuse me 😅',
            likes: 5,
            createdAt: '2025-08-10T15:00:00Z',
          },
          {
            id: 302,
            postId: 3,
            user: { id: 25, name: 'Liam' },
            text: 'Thanks for breaking it down!',
            likes: 7,
            createdAt: '2025-08-10T15:30:00Z',
          },
        ],
      },
      {
        id: 4,
        title: 'RxJS Operators Deep Dive',
        active: true,
        author: {
          id: 13,
          name: 'Dana',
          avatarUrl:
            'https://fastly.picsum.photos/id/15/2500/1667.jpg?hmac=Lv03D1Y3AsZ9L2tMMC1KQZekBVaQSDc1waqJ54IHvo4',
        },
        createdAt: '2025-08-08T13:10:00Z',
        updatedAt: '2025-08-09T17:20:00Z',
        comments: [
          {
            id: 401,
            postId: 4,
            user: { id: 26, name: 'Sophia' },
            text: 'map vs switchMap finally makes sense!',
            likes: 9,
            createdAt: '2025-08-08T13:30:00Z',
          },
        ],
      },
      {
        id: 5,
        title: 'Error Handling in RxJS',
        active: true,
        author: {
          id: 14,
          name: 'Eve',
          avatarUrl:
            'https://fastly.picsum.photos/id/20/3670/2462.jpg?hmac=CmQ0ln-k5ZqkdtLvVO23LjVAEabZQx2wOaT4pyeG10I',
        },
        createdAt: '2025-08-07T16:40:00Z',
        updatedAt: '2025-08-08T08:10:00Z',
        comments: [
          {
            id: 501,
            postId: 5,
            user: { id: 27, name: 'Olivia' },
            text: 'catchError is powerful!',
            likes: 7,
            createdAt: '2025-08-07T17:00:00Z',
          },
        ],
      },
      {
        id: 6,
        title: 'RxJS in Angular',
        active: false,
        author: {
          id: 15,
          name: 'Frank',
          avatarUrl:
            'https://fastly.picsum.photos/id/19/2500/1667.jpg?hmac=7epGozH4QjToGaBf_xb2HbFTXoV5o8n_cYzB7I4lt6g',
        },
        createdAt: '2025-08-06T12:00:00Z',
        updatedAt: '2025-08-06T18:20:00Z',
        comments: [
          {
            id: 601,
            postId: 6,
            user: { id: 28, name: 'Noah' },
            text: 'Async pipe is a lifesaver!',
            likes: 8,
            createdAt: '2025-08-06T12:20:00Z',
          },
        ],
      },
      {
        id: 7,
        title: 'State Management with RxJS',
        active: true,
        author: {
          id: 16,
          name: 'Grace',
          avatarUrl:
            'https://fastly.picsum.photos/id/24/4855/1803.jpg?hmac=ICVhP1pUXDLXaTkgwDJinSUS59UWalMxf4SOIWb9Ui4',
        },
        createdAt: '2025-08-05T09:15:00Z',
        updatedAt: '2025-08-05T14:25:00Z',
        comments: [
          {
            id: 701,
            postId: 7,
            user: { id: 29, name: 'Mason' },
            text: 'Very helpful for NgRx!',
            likes: 4,
            createdAt: '2025-08-05T09:30:00Z',
          },
        ],
      },
      {
        id: 8,
        title: 'Hot vs Cold Observables',
        active: true,
        author: {
          id: 17,
          name: 'Henry',
          avatarUrl:
            'https://fastly.picsum.photos/id/26/4209/2769.jpg?hmac=vcInmowFvPCyKGtV7Vfh7zWcA_Z0kStrPDW3ppP0iGI',
        },
        createdAt: '2025-08-04T15:50:00Z',
        updatedAt: '2025-08-04T16:40:00Z',
        comments: [
          {
            id: 801,
            postId: 8,
            user: { id: 30, name: 'Lucas' },
            text: 'Great breakdown!',
            likes: 3,
            createdAt: '2025-08-04T16:00:00Z',
          },
        ],
      },
      {
        id: 9,
        title: 'Schedulers in RxJS',
        active: false,
        author: {
          id: 18,
          name: 'Ivy',
          avatarUrl:
            'https://fastly.picsum.photos/id/25/5000/3333.jpg?hmac=yCz9LeSs-i72Ru0YvvpsoECnCTxZjzGde805gWrAHkM',
        },
        createdAt: '2025-08-03T07:20:00Z',
        updatedAt: '2025-08-03T10:00:00Z',
        comments: [
          {
            id: 901,
            postId: 9,
            user: { id: 31, name: 'Ella' },
            text: 'Schedulers are tricky but useful.',
            likes: 5,
            createdAt: '2025-08-03T07:45:00Z',
          },
        ],
      },
      {
        id: 10,
        title: 'Marble Diagrams Explained',
        active: true,
        author: {
          id: 19,
          name: 'Jack',
          avatarUrl:
            'https://fastly.picsum.photos/id/27/3264/1836.jpg?hmac=p3BVIgKKQpHhfGRRCbsi2MCAzw8mWBCayBsKxxtWO8g',
        },
        createdAt: '2025-08-02T18:30:00Z',
        updatedAt: '2025-08-03T09:00:00Z',
        comments: [
          {
            id: 1001,
            postId: 10,
            user: { id: 32, name: 'Amelia' },
            text: 'Loved the visuals!',
            likes: 7,
            createdAt: '2025-08-02T18:45:00Z',
          },
        ],
      },
      {
        id: 11,
        title: 'Custom Operators in RxJS',
        active: true,
        author: {
          id: 20,
          name: 'Karen',
          avatarUrl:
            'https://fastly.picsum.photos/id/29/4000/2670.jpg?hmac=rCbRAl24FzrSzwlR5tL-Aqzyu5tX_PA95VJtnUXegGU',
        },
        createdAt: '2025-08-01T20:00:00Z',
        updatedAt: '2025-08-02T11:10:00Z',
        comments: [
          {
            id: 1101,
            postId: 11,
            user: { id: 33, name: 'James' },
            text: 'Creating custom operators is powerful!',
            likes: 9,
            createdAt: '2025-08-01T20:20:00Z',
          },
        ],
      },
      {
        id: 12,
        title: 'Testing RxJS Code',
        active: false,
        author: {
          id: 21,
          name: 'Leo',
          avatarUrl:
            'https://fastly.picsum.photos/id/30/1280/901.jpg?hmac=A_hpFyEavMBB7Dsmmp53kPXKmatwM05MUDatlWSgATE',
        },
        createdAt: '2025-07-31T11:45:00Z',
        updatedAt: '2025-08-01T07:50:00Z',
        comments: [
          {
            id: 1201,
            postId: 12,
            user: { id: 34, name: 'Isabella' },
            text: 'Tests make debugging so much easier.',
            likes: 6,
            createdAt: '2025-07-31T12:00:00Z',
          },
        ],
      },
    ],
    meta: {
      page: 1,
      perPage: 10,
      total: 25,
    },
  };

  fetchPosts(page: number): Observable<any> {
    // You could enhance this later to slice data according to `page`
    return of(this.mockResponse);
  }
}
