import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Feedback } from '../../models/feedback';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  // URL de l'API json-server
  urlBackend = 'http://localhost:3000/feedbacks';

  constructor(private httpClient: HttpClient) { }

  // CREATE
  public createFeedback(feedback: Feedback): Observable<Feedback> {
    return this.httpClient.post<Feedback>(this.urlBackend, feedback);
  }

  // READ (tous les feedbacks d'un event)
  public getFeedbacks(eventId: number): Observable<Feedback[]> {
    return this.httpClient.get<Feedback[]>(
      `${this.urlBackend}?id_event=${eventId}`
    );
  }

  // DELETE
  public deleteFeedback(id: number): Observable<void> {
    return this.httpClient.delete<void>(`${this.urlBackend}/${id}`);
  }

  // UPDATE
  public updateFeedback(feedback: Feedback): Observable<Feedback> {
    return this.httpClient.put<Feedback>(
      `${this.urlBackend}/${feedback.id}`,
      feedback
    );
  }
}
