import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';
import { RegistrationPage } from './pages/registration/registrationpage';
import { MembersPage } from './pages/members/members';
import { EditProfilePage } from './pages/editprofile/editprofilepage';
import { MemberStatisticsPage } from './pages/memberstatistics/memberstatistics';
import { StatisticsPage } from './pages/statistics/statisticspage';
import { PostsPage } from './pages/posts/postspage';
import { NewPostPage } from './pages/newpost/newpostpage';
import { NewCommentPage } from './pages/newcomment/newcommentpage';
import { EditPostPage } from './pages/editpost/editpostpage';
import { EditCommentPage } from './pages/editcomment/editcommentpage';
import { PostFullPage } from './pages/postfull/postfullpage';
import { ViewProfilePage } from './pages/viewprofile/viewprofilepage';
import { LoginPage } from './pages/login/login';
import { MemberSettingsPage } from './pages/membersettings/membersettingspage';
import { AdminPage } from './pages/admin/adminpage';
import { adminGuard } from './auth-guard-admin';
import { IdeaPage } from './pages/ideapage/ideapage';
import { SparksPage } from './pages/discover/sparks/sparkspage';
import { GuidelinesPage } from './pages/discover/guidelines/guidelinespage';
import { FaqPage } from './pages/discover/faq/faqpage';
import { AboutPage } from './pages/discover/about/aboutpage';

export const routes: Routes = [
  // Public routes
  {
    path: '',
    component: LoginPage,
    title: 'Login',
    pathMatch: 'full',
  },
  {
    path: 'registration',
    component: RegistrationPage,
    title: 'Registration',
  },

  // Protected routes
  {
    path: 'members',
    component: MembersPage,
    title: 'Members',
    canActivate: [authGuard],
  },
  {
    path: 'editprofile',
    component: EditProfilePage,
    title: 'Edit Profile',
    canActivate: [authGuard],
  },
  {
    path: 'memberstatistics',
    component: MemberStatisticsPage,
    title: 'View Member Statistics',
    canActivate: [authGuard],
  },
  {
    path: 'statistics',
    component: StatisticsPage,
    title: 'View Statistics',
    canActivate: [authGuard],
  },
  {
    path: 'posts',
    component: PostsPage,
    title: 'Posts',
    canActivate: [authGuard],
  },
  {
    path: 'newpost',
    component: NewPostPage,
    title: 'New Post',
    canActivate: [authGuard],
  },
  {
    path: 'newcomment',
    component: NewCommentPage,
    title: 'New Comment',
    canActivate: [authGuard],
  },
  {
    path: 'editpost',
    component: EditPostPage,
    title: 'Edit Post',
    canActivate: [authGuard],
  },
  {
    path: 'editcomment',
    component: EditCommentPage,
    title: 'Edit Comment',
    canActivate: [authGuard],
  },
  {
    path: 'post',
    component: PostFullPage,
    title: 'View Full Post',
    canActivate: [authGuard],
  },
  {
    path: 'viewprofile',
    component: ViewProfilePage,
    title: 'View Profile',
    canActivate: [authGuard],
  },
  {
    path: 'membersettings',
    component: MemberSettingsPage,
    title: 'Member Settings',
    canActivate: [authGuard],
  },
  {
    path: 'admin',
    component: AdminPage,
    title: 'Administration',
    canActivate: [authGuard, adminGuard],
  },
  {
    path: 'ideas',
    component: IdeaPage,
    title: 'View Ideas',
    canActivate: [authGuard],
  },
  {
    path: 'discovery/sparks',
    component: SparksPage,
    title: 'Understanding Sparks',
    canActivate: [authGuard],
  },
  {
    path: 'discovery/about',
    component: AboutPage,
    title: 'About Intellectual Conversation',
    canActivate: [authGuard],
  },
  {
    path: 'discovery/guidelines',
    component: GuidelinesPage,
    title: 'Guidelines for Intellectual Conversation',
    canActivate: [authGuard],
  },
  {
    path: 'discovery/faq',
    component: FaqPage,
    title: 'Frequently Asked Questions',
    canActivate: [authGuard],
  },
];
