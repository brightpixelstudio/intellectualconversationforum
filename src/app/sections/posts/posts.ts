import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { ApiServiceUser } from '../../services/userservice';
import { ApiServiceUserSettings } from '../../services/usersettingsservice';
import { ApiServiceUtility } from '../../services/utilityservice';
import { ApiServicePost } from '../../services/postservice';
import { AuthService } from '../../services/auth';
import { ApiServiceAnnouncment } from '../../services/announcmentservice';
import { GetPostsByCategoryUserRating } from '../../models/posts/getpostsbycategoryuserrating';
import { getusersettingscatagories } from '../../models/membersettings/getusersettingscatagories';
import { getusersettingsuser } from '../../models/membersettings/getusersettingsuser';
import { getannouncements } from '../../models/announcement/getannouncments';
import { PostComponent } from './post/post/post';
import { GlobalService } from '../../services/globalservice';
import { UserType } from './../../enums/usertype';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBullhorn } from '@fortawesome/free-solid-svg-icons';
import { SortType } from '../../enums/sorttype';

@Component({
  selector: 'posts',
  imports: [PostComponent, FontAwesomeModule, FormsModule],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts implements OnInit {
  activeTab = 0;
  noPosts: boolean = false;
  loadingPosts: boolean = false;
  errormsg: string = '';
  userguid: string | null = null;
  userguidloggedin: string | null = null;
  usertypeidloggedin: UserType | null = null;
  rating: number = 0;
  catagoryid: number | null = null;
  searchString: string = '';
  userList!: any[];
  catagoryList!: any[];
  announcementList!: getannouncements[];
  postsList: GetPostsByCategoryUserRating[] = [];
  userSettingsCatagories: getusersettingscatagories[] = [];
  userSettingsUser: getusersettingsuser[] = [];
  userSettingsCatagoriesMyFeed: getusersettingscatagories[] = [];
  userSettingsUserMyFeed: getusersettingsuser[] = [];
  getUserSettings: any[] = [];
  SortType = SortType;
  selectedSortType: SortType = SortType.LatestPosts;

  faBullhorn = faBullhorn;

  constructor(
    private apiServiceUser: ApiServiceUser,
    private apiServiceUserSettings: ApiServiceUserSettings,
    private apiServiceUtilities: ApiServiceUtility,
    private apiServicePost: ApiServicePost,
    private apiGlobalService: GlobalService,
    private apiServiceAnnouncment: ApiServiceAnnouncment,

    public authService: AuthService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.userguidloggedin = this.authService.getUserGuid() ?? '';
    this.usertypeidloggedin = this.authService.getUserTypeId();

    const today = new Date();
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(today.getMonth() - 3);

    forkJoin({
      users: this.apiServiceUser.getUserList(),
      catagories: this.apiServiceUtilities.getCatagoryList(),
      userSettings: this.apiServiceUserSettings.getUserSettingsCached(this.userguidloggedin),
      userSettingsMyFeed: this.apiServiceUserSettings.getUserSettingsMyFeedCached(
        this.userguidloggedin,
      ),
      announcements: this.apiServiceAnnouncment.getAnnouncements(
        this.formatDate(threeMonthsAgo),
        this.formatDate(today),
        true,
      ),
    }).subscribe({
      next: (data) => {
        this.userList = data.users;
        this.catagoryList = data.catagories;
        this.announcementList = data.announcements;

        this.getUserSettings = data.userSettings.getUserSettings;
        this.userSettingsCatagories = data.userSettings.getUserSettingsCatagories;
        this.userSettingsUser = data.userSettings.getUserSettingsUser;
        this.userSettingsCatagoriesMyFeed = data.userSettingsMyFeed.getUserSettingsCatagories;
        this.userSettingsUserMyFeed = data.userSettingsMyFeed.getUserSettingsUser;

        this.cdr.detectChanges();

        // Any query strings sent in?
        const urlParams = new URLSearchParams(window.location.search);
        const catagory = urlParams.get('catagoryid');
        const user = urlParams.get('userguid');
        if (catagory) {
          this.catagoryid = +catagory;
        }
        if (user) {
          this.userguid = user;
        }

        // Load posts based on parameters or default to My Feed
        if (catagory || user) {
          this.activeTab = 1;
          this.loadPosts();
        } else {
          this.loadMyFeedPosts();
        }
      },
      error: (err) => console.error('One of the requests failed!', err),
    });
  }

  selectTab(tab: number, event: Event): void {
    event.preventDefault();
    this.activeTab = tab;
    this.clearPosts();
  }

  clearPosts(): void {
    this.noPosts = false;
    this.postsList = [];
  }

  onSortChange(): void {
    if (this.activeTab == 1) {
      this.loadPosts();
    } else {
      this.loadMyFeedPosts();
    }
  }

  loadMyFeedPosts() {
    // If no categories or users are selected, show error message and return
    if (
      this.userSettingsCatagoriesMyFeed.length === 0 ||
      this.userSettingsUserMyFeed.length === 0
    ) {
      this.noPosts = true;
      this.errormsg =
        "Your feed is ready! You haven't selected any categories or members yet. Visit My Settings to customize the posts you'd like to see.";
      this.cdr.detectChanges();
      return;
    }

    // Get posts
    this.loadingPosts = true;
    this.apiServicePost.getPostsMyFeed(this.selectedSortType, this.userguidloggedin).subscribe({
      next: (data: GetPostsByCategoryUserRating[]) => {
        this.postsList = data;

        this.postsList.forEach((post) => {
          post.successrating = false;
          post.postimages ??= [];
        });

        this.noPosts = this.postsList.length === 0;
        this.loadingPosts = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.loadingPosts = false;
        this.noPosts = true;
        this.errormsg = 'There are no posts based on your selections.';
        this.cdr.detectChanges();
      },
    });
  }

  loadPosts() {
    // get posts
    this.loadingPosts = true;
    this.apiServicePost
      .getPosts(
        this.catagoryid,
        this.userguid,
        this.rating,
        this.searchString,
        this.userguidloggedin,
        this.selectedSortType,
      )
      .subscribe({
        next: (data: GetPostsByCategoryUserRating[]) => {
          this.postsList = data;
          this.noPosts = false;
          // Reset post rating success messages
          this.postsList.forEach((post) => {
            post.successrating = false;
          });
          this.loadingPosts = false;
          this.cdr.detectChanges();
        },
        error: (err) => {
          this.loadingPosts = false;
          this.noPosts = true;
          this.errormsg = 'There are no posts based on your selections.';
          this.cdr.detectChanges();
        },
      });
  }

  // Events
  // **************************
  // Main Filters
  onCatagoryChange(catagory: string) {
    this.catagoryid = +catagory;
  }

  onUserChange(user: string) {
    this.userguid = user;
  }

  onPostRatingChange(input: HTMLInputElement) {
    const rating = input.value === '' ? 0 : Number(input.value);
    if (rating !== 0 && (rating < 1 || rating > 10)) {
      input.value = '';
      return;
    }

    this.rating = rating;
  }

  onSearchChange(value: string): void {
    this.searchString = value;
  }

  // helpers
  formatDate(date: Date): string {
    return this.apiGlobalService.formatDate(date);
  }

  // **************************
  // comes from child delte post event
  onPostDeleted(postguid: string): void {
    this.postsList = this.postsList.filter((post) => post.postguid !== postguid);

    this.cdr.detectChanges();
  }
}
