import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import {
  FormsModule,
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  FormBuilder,
} from '@angular/forms';
import { profanityValidator } from '../../utils/bad-words-validator';
import { ApiServicePost } from '../../services/postservice';
import { ApiServiceUser } from '../../services/userservice';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth';
import { forkJoin } from 'rxjs';
import { GlobalService } from '../../services/globalservice';
import { QuillModule } from 'ngx-quill';

@Component({
  selector: 'newcomment',
  imports: [ReactiveFormsModule, FormsModule, QuillModule],
  templateUrl: './newcomment.html',
  styleUrl: './newcomment.css',
})
export class NewComment implements OnInit {
  userList!: any[];
  postguid: string = '';
  userguid: string = '';

  commentForm!: FormGroup;
  showSuccess = false;
  showError = false;
  errorMsg = '';
  // quill
  modules: any;
  maxLimit: number = 5000;
  currentQuillLength: number = 0;

  constructor(
    private fb: FormBuilder,
    private apiServicePost: ApiServicePost,
    private apiServiceUser: ApiServiceUser,
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
    public authService: AuthService,
    private globalService: GlobalService,
  ) {
    this.modules = this.globalService.getQuillModuleToolbar();
  }

  ngOnInit(): void {
    this.userguid = this.authService.getUserGuid() ?? '';
    this.commentForm = this.fb.group({
      userguid: new FormControl({ value: this.userguid, disabled: true }, [Validators.required]),
      comment: new FormControl('', [
        Validators.required,
        Validators.maxLength(5000),
        profanityValidator(),
      ]),
    });

    forkJoin({
      users: this.apiServiceUser.getUserList(),
    }).subscribe({
      next: (response) => {
        this.userList = response.users;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('One of the requests failed!', err),
    });

    // get the query string value
    const postguid = this.route.snapshot.queryParamMap.get('postguid');
    if (!postguid) return;
    this.postguid = postguid;
  }

  checkQuillLength(event: any) {
    this.currentQuillLength = this.globalService.checkQuillLength(5000, event);
  }

  get f() {
    return this.commentForm.controls;
  }

  onSubmit() {
    this.showSuccess = false;
    this.showError = false;

    if (this.commentForm.valid) {
      // Pass the raw form values to your service
      const postData = this.commentForm.getRawValue();
      this.apiServicePost.submitNewCommentForm(this.postguid, postData).subscribe({
        next: (response) => {
          this.commentForm.reset();
          this.showSuccess = true;
          this.cdr.detectChanges();
        },

        error: (error: HttpErrorResponse) => {
          this.showError = true;

          if (error.status === 400) {
            this.errorMsg =
              error.error?.message || 'Invalid data submitted. Please check your form.';
          } else if (error.status === 409) {
            // Duplicate comment
            this.errorMsg = error.error?.message || 'You have already posted this comment.';
          } else if (error.status === 429) {
            // Comment rate limit
            const secondsRemaining = error.error?.secondsRemaining ?? 0;

            this.errorMsg =
              error.error?.message ||
              `Please wait ${secondsRemaining} seconds before creating another comment.`;
          } else {
            this.errorMsg =
              error.error?.message || 'An unexpected error occurred. Please try again.';
          }

          this.cdr.detectChanges();
        },
      });
    } else {
      this.commentForm.markAllAsTouched();
      console.log('Form is invalid');
    }
  }
}
