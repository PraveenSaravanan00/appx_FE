import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stringSlicePipe'
})
export class StringSlicePipePipe implements PipeTransform {

  transform(value: string): string {
    let temp = value.slice(-12)
    let newTemp = temp.slice(0, 7)
    return newTemp;
  }

}
