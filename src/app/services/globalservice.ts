import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root', // Makes it accessible globally
})
export class GlobalService {
  private maxPostLengthAbbreviated = 200;
  private maxProfileFileMaxLength = 250 * 1024; // 250k;
  private allowedImageTypes: string[] = ['image/jpeg', 'image/jfif', 'image/png', 'image/webp'];
  private maxPostImages = 3;
  private maxPostFileMaxLength = 1024 * 1024;

  getSparksColor(totalSparks: number): string {
    if (totalSparks >= 250000) return '#E87924';
    if (totalSparks >= 100000) return '#E5A000';
    if (totalSparks >= 50000) return '#A855F7';
    if (totalSparks >= 25000) return '#3B82F6';
    if (totalSparks >= 10000) return '#22A06B';

    return '#9CA3AF';
  }

  formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  invalidDateRange(startDate: string, endDate: string): boolean {
    if (!startDate || !endDate) {
      return true;
    }

    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);

    // Start date cannot be after end date
    if (start > end) {
      return true;
    }

    // Maximum date range is one year
    const oneYearLater = new Date(start);
    oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);

    return end > oneYearLater;
  }

  getTimePassed(postDate: Date): string {
    const currentDate: Date = new Date();
    const newPostDate: Date = new Date(postDate);

    const diffInSeconds = Math.abs(newPostDate.getTime() - currentDate.getTime()) / 1000;

    const days = Math.floor(diffInSeconds / (60 * 60 * 24));
    const hours = Math.floor((diffInSeconds / (60 * 60)) % 24);
    const minutes = Math.floor((diffInSeconds / 60) % 60);

    let posted: string = `Posted `;
    if (days > 0) {
      posted += `${days} days, ${hours} hours, ${minutes} minutes ago`;
    } else if (hours > 0) {
      posted += `${hours} hours, ${minutes} minutes ago`;
    } else {
      posted += `${minutes} minutes ago`;
    }
    return posted;
  }

  getTimeAgo(date: string | Date): string {
    const now = new Date().getTime();
    const created = new Date(date).getTime();

    const seconds = Math.floor((now - created) / 1000);

    if (seconds < 60) return 'Now';

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m`;

    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;

    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d`;

    const weeks = Math.floor(days / 7);
    if (weeks < 5) return `${weeks}w`;

    const months = Math.floor(days / 30);
    if (months < 12) return `${months}mo`;

    const years = Math.floor(days / 365);
    return `${years}y`;
  }

  checkQuillLength(maxLength: number, event: any): number {
    const quill = event.editor;
    let currentQuillLength: number = quill.getLength() - 1;

    if (currentQuillLength > maxLength) {
      // Revert/delete the characters that exceed the limit
      quill.deleteText(maxLength, quill.getLength());
      currentQuillLength = maxLength;
    }

    return currentQuillLength;
  }

  getQuillModuleToolbar(): any {
    return {
      toolbar: [
        ['bold', 'italic', 'underline', 'strike'], // toggled buttons
        ['blockquote'],
        [{ header: 1 }, { header: 2 }], // custom button values
        [{ list: 'ordered' }, { list: 'bullet' }],
        [{ indent: '-1' }, { indent: '+1' }],
        ['clean'], // remove formatting button
      ],
    };
  }

  getPostMaxLengthAbbreviated(): number {
    return this.maxPostLengthAbbreviated;
  }

  getProfileFileMaxLength(): number {
    return this.maxProfileFileMaxLength;
  }

  getAllowedImageTypes(): string[] {
    return this.allowedImageTypes;
  }

  getMaxPostImages(): number {
    return this.maxPostImages;
  }

  getMaxPostFileMaxLength(): number {
    return this.maxPostFileMaxLength;
  }

  stripHtml(html: string): string {
    return html
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
  }
}
