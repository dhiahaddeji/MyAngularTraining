import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Feedback } from '../../../models/feedback';
import { FeedbackService } from '../../../shared/data/feedbackservice';


@Component({
  selector: 'app-feedback-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {

  @Input() eventId!: number;
  @Output() submitted = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  feedback: Feedback = {
    id_event: 0,
    id_user: '',
    comment: '',
    rating: 5
  };

  constructor(private feedbackService: FeedbackService) {}

  submitFeedback() {
    this.feedback.id_event = this.eventId;

    this.feedbackService.createFeedback(this.feedback).subscribe(() => {
      this.submitted.emit();
      this.resetForm();
    });
  }

  cancel() {
    this.cancelled.emit();
  }

  private resetForm() {
    this.feedback = {
      id_event: this.eventId,
      id_user: '',
      comment: '',
      rating: 5
    };
  }
}
