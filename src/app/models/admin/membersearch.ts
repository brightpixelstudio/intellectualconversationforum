export interface MemberSearch {
  userguid: string;
  userid: number;
  usertypeid: number;
  type: string;
  accountstatusid: number;
  accountstatus: string;
  name: string;
  username: string;
  email: string;
  zipcode: number;
  city: string;
  state: string;
  distanceinmiles: number | null;
  totalsparks: number | null;
  postcount: number;
  profile: string;
  datelastpost: Date;
  datelastlogin: Date;
  dateadded: Date;
  profileimagekey: string;
  profileimageurl: string;
}
