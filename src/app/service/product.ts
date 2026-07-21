import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Feedback } from '../Interfaces/feedback';

@Injectable({
  providedIn: 'root'
})
export class Product {

  url="https://script.google.com/macros/s/AKfycby6SmN1BtFsg9KV9pnYDMfTCqQ1NMGXMGcN16s7WQkmd-j4ssZq-JFAv3olwugjZX0E/exec";

  constructor(private http: HttpClient){}

  addfeedback(feedback:Feedback):Observable<any>{
    return this.http.post(this.url,feedback);
  }

}