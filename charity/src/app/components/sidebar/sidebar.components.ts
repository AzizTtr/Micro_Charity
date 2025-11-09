import { Component, OnInit } from '@angular/core';
import {RouterOutlet} from '@angular/router';
import { NotificationBadgeComponent } from '../notification-badge/notification-badge';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';
@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.components.html',
  imports: [
    RouterOutlet, NotificationBadgeComponent , CommonModule
  ],
  styleUrls: ['./sidebar.components.css']
})
export class SidebarComponent implements OnInit {
  unreadCount: number = 0; // Initialize the property

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.loadUnreadCount();
  }

  loadUnreadCount(): void {
    const userId = 123; // Replace with actual user ID from your auth service

    this.notificationService.getNotificationCount(userId).subscribe({
      next: (count) => {
        this.unreadCount = count;
        console.log('Unread notifications:', count);
      },
      error: (error) => {
        console.error('Error loading notification count:', error);
        // Set to 0 if there's an error
        this.unreadCount = 0;
      }
    });
  }
}
