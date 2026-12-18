import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable, shareReplay } from 'rxjs';

import { Project } from '../models/project';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProjectsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl.replace(/\/+$/, '');
  private projects$?: Observable<Project[]>;

  private get authHeaders(): HttpHeaders {
    return new HttpHeaders({
      'x-admin-password': environment.adminPassword,
    });
  }

  getProjects(): Observable<Project[]> {
    if (!this.projects$) {
      this.projects$ = this.http
        .get<Project[]>(`${this.apiUrl}/projects`, {
          headers: this.authHeaders,
        })
        .pipe(
          map((projects) => [...projects].reverse()),
          shareReplay(1),
        );
    }
    return this.projects$;
  }

  getProjectById(id: string): Observable<Project> {
    return this.http.get<Project>(`${this.apiUrl}/projects/${id}`, {
      headers: this.authHeaders,
    });
  }
}
