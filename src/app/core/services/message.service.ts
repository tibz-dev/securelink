import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Message, CommunityRoom } from '../models/job.model';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private mockMessages: Message[] = [
    { id: 'm1', senderId: 'u2', senderName: 'Shield Security', receiverId: 'u1',
      content: 'We reviewed your profile and would like to discuss the Armed Response role.',
      sentAt: '2024-06-10T10:00:00', isRead: false, isReported: false },
    { id: 'm2', senderId: 'u1', senderName: 'John Dlamini', receiverId: 'u2',
      content: 'Thank you, I am available this week for an interview.',
      sentAt: '2024-06-10T10:30:00', isRead: true, isReported: false }
  ];

  private mockRooms: CommunityRoom[] = [
    { id: 'r1', name: 'General Officers Lounge', description: 'Open discussion for all verified officers.',
      memberCount: 142, isVerifiedOnly: true },
    { id: 'r2', name: 'Grade C & D Officers', description: 'Specific to Grade C and D officers.',
      memberCount: 87, isVerifiedOnly: true },
    { id: 'r3', name: 'Industry News', description: 'Security industry updates and legislation.',
      memberCount: 210, isVerifiedOnly: true }
  ];

  private reportedMessages$ = new BehaviorSubject<Message[]>([]);

  getConversation(userId1: string, userId2: string): Observable<Message[]> {
    const thread = this.mockMessages.filter(m =>
      (m.senderId === userId1 && m.receiverId === userId2) ||
      (m.senderId === userId2 && m.receiverId === userId1)
    );
    return of(thread).pipe(delay(300));
  }

  sendMessage(msg: Partial<Message>): Observable<Message> {
    const newMsg: Message = {
      id: 'm' + Date.now(),
      senderId: msg.senderId || '',
      senderName: msg.senderName || '',
      receiverId: msg.receiverId || '',
      content: msg.content || '',
      sentAt: new Date().toISOString(),
      isRead: false,
      isReported: false
    };
    this.mockMessages.push(newMsg);
    return of(newMsg).pipe(delay(300));
  }

  reportMessage(messageId: string): Observable<void> {
    const msg = this.mockMessages.find(m => m.id === messageId);
    if (msg) {
      msg.isReported = true;
      this.reportedMessages$.next(this.mockMessages.filter(m => m.isReported));
    }
    return of(undefined).pipe(delay(300));
  }

  getReportedMessages(): Observable<Message[]> {
    return this.reportedMessages$.asObservable();
  }

  getCommunityRooms(): Observable<CommunityRoom[]> {
    return of(this.mockRooms).pipe(delay(300));
  }
}