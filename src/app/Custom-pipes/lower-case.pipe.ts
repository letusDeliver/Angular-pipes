import { Pipe, PipeTransform } from "@angular/core";

@Pipe({
  name: 'lowercase2'
})

export class LowerCase2Pipe implements PipeTransform{
  transform(value: any, ...args: any[]) {
      return (String(value)).toLowerCase();
  }
}