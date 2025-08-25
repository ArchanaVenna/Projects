import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  title = 'Hello_world';

 message:string="Archana"

 isDisabled:boolean=false

username:string=""


count:number=0;

increment(){
 this. count++

}
decrement(){
  this.count--
}
//for comment
xyz:boolean=true

isHighLighted:boolean=false;

typedName='';

showname(value: string) {
  this.typedName=value;
}


}
