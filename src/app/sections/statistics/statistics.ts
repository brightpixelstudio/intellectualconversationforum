import { Component, OnInit, ChangeDetectorRef, Inject } from '@angular/core';
import { ApiServiceStatistics } from '../../services/statisticservice';
import { DecimalPipe, DatePipe, JsonPipe } from '@angular/common';

@Component({
  selector: 'statistics',
  imports: [DecimalPipe, DatePipe, JsonPipe],
  templateUrl: './statistics.html',
  styleUrl: './statistics.css',
})
export class Statistics implements OnInit {
  getStatisticsInformation: any = '';
  sparksByActivity: any[] = [];

  constructor(
    @Inject(ApiServiceStatistics) private apiService: ApiServiceStatistics,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  private loadStatistics(): void {
    this.apiService.getStatistics().subscribe({
      next: (data) => {
        this.getStatisticsInformation = data;

        this.sparksByActivity = Object.values(
          data.getSparksTopByActivityCode.reduce((groups: any, item: any) => {
            if (!groups[item.sparksActivityId]) {
              groups[item.sparksActivityId] = {
                sparksActivityId: item.sparksActivityId,
                activityName: item.activityName,
                members: [],
              };
            }

            groups[item.sparksActivityId].members.push(item);

            return groups;
          }, {}),
        );

        console.log(
          'Statistics data loaded:',
          this.getStatisticsInformation.getSparksTopContributors,
        );
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.cdr.detectChanges();
        console.error('One or more requests failed:', err);
      },
    });
  }
}
