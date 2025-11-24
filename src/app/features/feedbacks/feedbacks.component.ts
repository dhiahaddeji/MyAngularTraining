import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FeedbackService } from '../../shared/data/feedbackservice';
import { Feedback } from '../../models/feedback';

@Component({
  selector: 'app-feedbacks',
  templateUrl: './feedbacks.component.html',
  styleUrls: ['./feedbacks.component.css']
})
export class FeedbacksComponent implements OnInit {

  eventId!: number;
  feedbacks: Feedback[] = [];
  showForm: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private feedbackService: FeedbackService
  ) {}

  ngOnInit(): void {
    this.eventId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadFeedbacks();
  }

  loadFeedbacks() {
    this.feedbackService.getFeedbacks(this.eventId).subscribe(data => {
      this.feedbacks = data;
    });
  }

  onSubmitted() {
    this.showForm = false;
    this.loadFeedbacks();
  }

  onCancelled() {
    this.showForm = false;
  }
}

