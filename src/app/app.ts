import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Feedback } from './Interfaces/feedback';
import { Product } from './service/product';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    FormsModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('feedback-Tution');

  feedback: Feedback[] =[];

  constructor(private productservice:Product){}

  // adddata(feedbacks:Feedback){
  //   this.productservice.addfeedback(feedbacks).subscribe((data:Feedback[])=>{
  //     this.feedback = data;
  //   })
  // }
  // app.ts
async adddata(formData: any) {
  const url = 'https://script.google.com/macros/s/AKfycby6SmN1BtFsg9KV9pnYDMfTCqQ1NMGXMGcN16s7WQkmd-j4ssZq-JFAv3olwugjZX0E/exec';

  try {
    await fetch(url, {
      method: 'POST',
      mode: 'no-cors', // Bypasses CORS completely
      headers: {
        'Content-Type': 'text/plain;charset=utf-8' // Prevents OPTIONS preflight
      },
      body: JSON.stringify(formData)
    });

    console.log('Form submitted successfully!');
    // Reset form or show success message here
  } catch (error) {
    console.error('Submission failed:', error);
  }
}

}
