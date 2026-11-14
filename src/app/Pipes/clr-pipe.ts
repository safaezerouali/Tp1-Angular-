import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'clr',
})
export class ClrPipe implements PipeTransform {
  transform(title: string): string {
    return title?.length > 10 ? 'pink' : 'grey';
  }
}