import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RepositoryService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type':  'application/json'
    })
  };

  constructor(private http: HttpClient) {}

  public getJsonObjects(serviceHost: string): Observable<any> {
    console.log('Get objects: ' + serviceHost);

    return this.http.get(serviceHost, this.httpOptions);

  }

  public getJsonObjectsParams(serviceHost: string, restrictionCode: string, zipcode: number): Observable<any> {
    console.log('Get objects: ' + serviceHost);

    const options  = {
    headers: new HttpHeaders({
      'Content-Type':  'application/json'
    }),
    params: new HttpParams()
      .set('restrictionCode', restrictionCode)
      .set('zipCode', zipcode.toString())
  };

    return this.http.get(serviceHost, options);
  }

  public postJsonObject(serviceHost: string, content: string): Observable<any> {
    console.log('Post object: ' + serviceHost + ' ; ' + content);
    return this.http.post(serviceHost, content, this.httpOptions);
  }

  public deleteById(serviceHost: string): Observable<any> {
        console.log('Delete object by id: ' + serviceHost);

    return this.http.delete(serviceHost, this.httpOptions);
  }

  public deleteByParam(serviceHost: string, restrictionCode: string, lowzipcode: number, highzipcode: number): Observable<any> {
        console.log('Delete object by range: ' + serviceHost + ' ; ' + restrictionCode + ' ; ' + lowzipcode  + ' ; ' + highzipcode);

    const options  = {
    headers: new HttpHeaders({
      'Content-Type':  'application/json'
    }),
    params: new HttpParams()
      .set('restrictionCode', restrictionCode)
      .set('lowzipcode', lowzipcode.toString())
      .set('highzipcode', highzipcode.toString())
  };

    return this.http.delete(serviceHost, options);
  }

}