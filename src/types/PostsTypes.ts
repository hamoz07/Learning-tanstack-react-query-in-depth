export type poststypes = {
  id: number;
  title:string;
  topRate:boolean;
  body:string;
  status: "published" | "block" |"draft";
}

export type post_statustypes = 'published' | 'block' | 'draft' | 'all';

export interface PostComment {
  postId: number;
  body: string;
}

export interface AddCommentData extends PostComment {
    id: number;
}

export interface updateRate {
  postId: number;
  topRate: boolean;
  pageNumber: number;
}