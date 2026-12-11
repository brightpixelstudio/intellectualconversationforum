import { PostImage } from './postimage';

export interface GetPostsByCategoryUserRating {
  postid: number;
  userid: number;
  postguid: string;
  userguid: string;
  username: string;
  name: string;
  profileimagekey: string | null;
  profileimageurl: string | null;
  postcatagoryid: number;
  catagory: string;
  dateadded: Date;
  count: number;
  post: string;
  rating: number;
  ratingcount: number;
  userrating: number | null;
  commentsclosed: number;
  usertypeid: number;
  city: string;
  state: string;
  zipcode: number;
  distanceinmiles: number | null;
  totalsparks: number | null;
  type: string;
  ispinned: boolean;
  postimages: PostImage[];
  successrating: boolean;
}
